(() => {
  const gate = document.querySelector('#capri-studio');
  if (!gate || window.Shopify?.theme?.role === 'main') return;

  // The studio policy blocks injected scripts and inline configuration.
  window.routes ??= { predictive_search_url: gate.dataset.search };
  document.querySelectorAll('link[media="print"][onload*="media"]').forEach(link => link.media = "all");

  const pieces = {
    long: 'black-long-sleeve', tee: 'white-tee', darktee: 'black-tee',
    short: 'black-shorts', ice: 'white-shorts-set', set: 'black-shorts-set'
  };
  const looks = { night: 'black', day: 'white' };
  const photos = new Map();
  const wordmark = 'preferred-leftmost-wordmark-black';
  const symbol = 'primary-symbol-white';
  const names = [wordmark, symbol];
  for (const item of [...Object.values(pieces), 'black-outfit', 'white-outfit']) {
    names.push(item + '-front', item + '-back');
  }

  function photo(key, alt = '') {
    const img = new Image();
    img.dataset.studioPhoto = key;
    img.src = photos.get(key);
    img.alt = alt;
    return img;
  }

  function compose() {
    document.body.classList.add('studio-ready');
    document.querySelectorAll('.header .capri-mark').forEach(mark => {
      mark.replaceChildren(photo(wordmark, 'CAPRI'));
    });
    document.querySelectorAll('[data-cover]').forEach(slide => {
      const backdrop = slide.querySelector('.capri-backdrop');
      if (!backdrop) return;
      const reverse = slide.dataset.cover === 'chalk';
      backdrop.classList.add('studio-pair');
      backdrop.replaceChildren(
        photo(reverse ? 'white-outfit-front' : 'black-outfit-front', 'Front view'),
        photo(reverse ? 'black-outfit-back' : 'white-outfit-back', 'Back view')
      );
    });
    const grid = document.querySelector('[id$="__lineup"] .capri-stories');
    if (grid) {
      grid.id = 'lineup';
      const nav = document.createElement('nav');
      nav.setAttribute('aria-label', 'Filter design samples');
      for (const [label, keys] of Object.entries({All: Object.keys(pieces), Tops: ['long','tee','darktee'], Shorts: ['short','ice','set']})) {
        const filter = document.createElement('button');
        filter.textContent = label;
        filter.setAttribute('aria-pressed', String(label === 'All'));
        filter.onclick = () => {
          for (const btn of nav.children) btn.setAttribute('aria-pressed', String(btn === filter));
          grid.querySelectorAll('[data-frame]').forEach(card => card.hidden = !keys.includes(card.dataset.frame));
        };
        nav.append(filter);
      }
      if (grid.hasAttribute('data-rail')) {
        nav.className = 'capri-rail';
        nav.classList.toggle('named', grid.dataset.rail === 'true');
        nav.prepend(photo(symbol));
        for (const button of nav.querySelectorAll('button')) {
          button.title = button.textContent;
          const label = document.createElement('span');
          label.textContent = button.textContent;
          button.replaceChildren(label);
        }
      }
      grid.querySelector('.capri-stories__grid').before(nav);
    }
    document.querySelectorAll('[data-frame]').forEach(card => {
      const key = card.dataset.frame;
      if (card.querySelector('.capri-frame__media') || !(pieces[key] || looks[key])) return;
      const title = card.querySelector('h3')?.textContent.trim() || key;
      if (pieces[key]) {
        const flip = document.createElement('div');
        flip.className = 'studio-flip';
        const image = photo(pieces[key] + '-front', title + ' front');
        const views = document.createElement('div');
        views.setAttribute('role', 'group');
        views.setAttribute('aria-label', title);
        for (const side of ['front', 'back']) {
          const button = document.createElement('button');
          button.type = 'button';
          button.textContent = side === 'front' ? 'Front' : 'Back';
          button.setAttribute('aria-pressed', String(side === 'front'));
          button.onclick = () => {
            image.dataset.studioPhoto = pieces[key] + "-" + side;
            image.src = photos.get(image.dataset.studioPhoto);
            image.alt = title + ' ' + side;
            for (const view of views.children) view.setAttribute('aria-pressed', String(view === button));
          };
          views.append(button);
        }
        flip.append(image);
        card.append(views);
        card.prepend(flip);
      } else {
        const panel = document.createElement('div');
        const model = looks[key] + '-outfit-';
        panel.className = 'studio-look';
        panel.append(key === 'day'
          ? photo(model + 'front', 'Outline graphic on the white T-shirt')
          : photo(model + 'back', 'Black outfit with green shorts details'));
        card.prepend(panel);
      }
    });
    const end = document.createElement('a');
    end.className = 'studio-end';
    end.href = '#MainContent';
    end.append(photo(symbol, 'CAPRI — back to top'));
    document.querySelector('#MainContent').append(end);
  }

  const picker = gate.querySelector('#studio-import');
  const remember = gate.querySelector('#studio-save');
  const replace = gate.querySelector('#studio-replace');
  const clear = gate.querySelector('#studio-clear');
  const status = gate.querySelector('[role=status]');
  let channel;
  try {
    channel = new BroadcastChannel('capri-studio');
  } catch {
    // Restricted browsers can still preview images in this tab.
  }

  function busy(value) {
    picker.disabled = replace.disabled = clear.disabled = value;
  }

  // One record and one transaction keep the previous set intact on quota failure.
  async function storage(operation, images) {
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open('capri-studio', 1);
      let blocked = false;
      request.onupgradeneeded = () => request.result.createObjectStore('assets');
      request.onerror = () => reject(request.error);
      request.onblocked = () => {
        blocked = true;
        reject(new Error('Blocked'));
      };
      request.onsuccess = () => {
        if (blocked) request.result.close();
        else resolve(request.result);
      };
    });
    try {
      return await new Promise((resolve, reject) => {
        const tx = db.transaction('assets', operation === 'read' ? 'readonly' : 'readwrite');
        const store = tx.objectStore('assets');
        let request;
        if (operation === 'read') request = store.get('current');
        else if (operation === 'save') request = store.put(images, 'current');
        else request = store.clear();
        tx.oncomplete = () => resolve(request.result);
        tx.onabort = () => reject(tx.error);
      });
    } finally {
      db.close();
    }
  }

  async function readFiles(files) {
    const images = {};
    for (const name of names) {
      const matches = files.filter(file => file.name === name + '.png');
      if (!matches.length) throw new Error('Missing ' + name + '.png');
      if (matches.length > 1) throw new Error('Duplicate ' + name + '.png');
      // Copy bytes, never a file handle, directory path or reference to the original.
      images[name] = await matches[0].arrayBuffer();
    }
    return images;
  }

  async function prepare(images) {
    const urls = new Map();
    try {
      for (const name of names) {
        const bytes = images?.[name];
        if (!(bytes instanceof ArrayBuffer) || bytes.byteLength < 24 ||
            new DataView(bytes).getUint32(0) !== 0x89504e47) throw new Error('Invalid ' + name + '.png');
        const url = URL.createObjectURL(new Blob([bytes], { type: 'image/png' }));
        urls.set(name, url);
        const test = new Image();
        test.src = url;
        await test.decode();
      }
      return urls;
    } catch (error) {
      urls.forEach(url => URL.revokeObjectURL(url));
      throw error;
    }
  }

  function display(urls, message) {
    const previous = [...photos.values()];
    urls.forEach((url, name) => photos.set(name, url));
    if (!previous.length) {
      compose();
      gate.querySelector('h1').hidden = true;
      document.querySelector('#MainContent').append(gate);
      replace.hidden = false;
      window.dispatchEvent(new Event('resize'));
      window.scrollTo(0, 0);
    } else {
      document.querySelectorAll('[data-studio-photo]').forEach(img => img.src = photos.get(img.dataset.studioPhoto));
      previous.forEach(url => URL.revokeObjectURL(url));
    }
    picker.hidden = true;
    replace.setAttribute('aria-expanded', 'false');
    status.textContent = message;
  }

  replace.onclick = () => {
    picker.hidden = !picker.hidden;
    replace.setAttribute('aria-expanded', String(!picker.hidden));
  };

  picker.onchange = async event => {
    const input = event.target;
    if (!input.files?.length) return;
    const files = Array.from(input.files);
    input.value = '';
    busy(true);
    status.textContent = 'Checking images…';
    try {
      const images = await readFiles(files);
      const urls = await prepare(images);
      let message = 'Temporary preview. Refresh restores any previous saved set.';
      if (remember.checked) {
        try {
          await storage('save', images);
          message = 'Saved in this browser.';
        } catch (error) {
          const reason = error?.name === 'QuotaExceededError' ? 'Storage full.' : 'Storage unavailable.';
          message = reason + ' ' + message;
        }
      }
      display(urls, message);
    } catch (error) {
      status.textContent = (error instanceof DOMException ? 'Unreadable image' : error.message) +
        '. Choose a complete set of original PNGs. Saved files are unchanged.';
    } finally {
      busy(false);
    }
  };

  clear.onclick = async () => {
    if (!window.confirm('Clear all saved CAPRI assets from this preview origin and close the current preview?')) return;
    busy(true);
    try {
      await storage('clear');
      channel?.postMessage('clear');
      location.reload();
    } catch {
      status.textContent = 'Deletion could not be verified. Clear site data in browser settings and close preview tabs.';
      busy(false);
    }
  };
  if (channel) channel.onmessage = event => {
    if (event.data === 'clear') location.reload();
  };
  window.addEventListener('pageshow', event => {
    if (event.persisted) location.reload();
  });

  async function restore() {
    try {
      const images = await storage('read');
      if (images === undefined) status.textContent = 'No saved assets.';
      else {
        try {
          display(await prepare(images), 'Restored from this browser.');
        } catch {
          status.textContent = 'Saved images are incomplete or damaged. Import again or clear saved assets.';
        }
      }
    } catch {
      status.textContent = 'Local storage unavailable. You can still preview temporarily.';
      remember.checked = false;
    } finally {
      busy(false);
    }
  }
  restore();
})();
