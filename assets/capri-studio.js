(() => {
  const gate = document.querySelector('#capri-studio');
  if (!gate || window.Shopify?.theme?.role === 'main') return;

  const pieces = {
    long: 'black-long-sleeve', tee: 'white-tee', darktee: 'black-tee',
    short: 'black-shorts', ice: 'white-shorts-set', set: 'black-shorts-set'
  };
  const looks = { night: 'black', day: 'white', volt: 'black', lilac: 'white' };
  const photos = new Map();
  const wordmark = 'preferred-leftmost-wordmark-black';
  const symbol = 'primary-symbol-white';
  const names = [wordmark, symbol];
  for (const item of [...Object.values(pieces), 'black-outfit', 'white-outfit']) {
    names.push(item + '-front', item + '-back');
  }

  function photo(key, alt = '') {
    const img = new Image();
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
            image.src = photos.get(pieces[key] + '-' + side);
            image.alt = title + ' ' + side;
            for (const view of views.children) view.setAttribute('aria-pressed', String(view === button));
          };
          views.append(button);
        }
        flip.append(image, views);
        card.prepend(flip);
      } else {
        const panel = document.createElement('div');
        const model = looks[key] + '-outfit-';
        if (['night','day'].includes(key)) {
          panel.className = 'studio-look';
          panel.append(photo(model + 'front', title + ' front'), photo(model + 'back', title + ' back'));
        } else {
          panel.className = 'studio-detail';
          panel.append(photo(model + 'back', title + ' shorts detail'));
        }
        card.prepend(panel);
      }
    });
    const end = document.createElement('a');
    end.className = 'studio-end';
    end.href = '#MainContent';
    end.append(photo(symbol, 'CAPRI — back to top'));
    document.querySelector('#MainContent').append(end);
  }

  gate.querySelector('input').onchange = event => {
    const files = Array.from(event.target.files);
    for (const name of names) {
      const file = files.find(f => f.name === name + '.png');
      if (!file) {
        gate.querySelector('[role=status]').textContent = 'Folder missing ' + name + '.png';
        return;
      }
    }
    for (const name of names) photos.set(name, URL.createObjectURL(files.find(f => f.name === name + '.png')));
    compose();
    gate.hidden = true;
    window.dispatchEvent(new Event('resize'));
    window.scrollTo(0, 0);
  };
})();
