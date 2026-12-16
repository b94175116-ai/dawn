// Activate only after a visitor actually starts the radio. The audio and Shopify
// runtime stay mounted. Only the bounded Dawn storefront is replaced.
(() => {
  const script = document.currentScript;
  const assetDir = new URL('.', script.src).href;
  const root = new URL(script.dataset.root, location.origin).pathname.replace(/\/?$/, '/');
  const key = url => url.origin + url.pathname + url.search;
  const loaded = new Set([...document.scripts].filter(s => s.src).map(s => s.src.split('?')[0]));
  const allowed = new Set([
    'cart', 'cart-notification', 'cart-drawer', 'product-form', 'product-info', 'product-modal',
    'media-gallery', 'product-model', 'magnify', 'capri-product', 'capri-catalog', 'main-search',
    'predictive-search', 'facets', 'show-more', 'quantity-popover', 'price-per-item', 'quick-add',
    'quick-add-bulk', 'quick-order-list', 'localization-form', 'pickup-availability', 'share',
    'component-show-more', 'recipient-form', 'cart-note', 'product-recommendations',
  ].map(name => assetDir + name + '.js'));

  function supported(url) {
    if (url.origin !== location.origin || !url.pathname.startsWith(root)) return false;
    const path = url.pathname.slice(root.length);
    return /^(?:cart\/?|search\/?|(?:products|collections|pages|blogs|policies)(?:\/.*)?)?$/.test(path) &&
      !['view','section_id','sections','preview_theme_id','checkout','return_to'].some(k => url.searchParams.has(k));
  }

  function region(doc) {
    const range = doc.createRange();
    range.setStartAfter(doc.getElementById('CapriViewStart'));
    range.setEndBefore(doc.getElementById('CapriViewEnd'));
    return range;
  }

  async function loadScript(url) {
    const id = url.split('?')[0];
    if (loaded.has(id)) return;
    await new Promise((resolve,reject) => {
      const tag = document.createElement('script');
      tag.src = url;
      const timeout = setTimeout(reject, 12000);
      tag.onload = () => {
        clearTimeout(timeout);
        loaded.add(id);
        resolve();
      };
      tag.onerror = reject;
      document.head.append(tag);
    });
  }

  function prepare(doc) {
    if (!doc.querySelector('#MainContent') || doc.documentElement.lang !== document.documentElement.lang ||
        doc.querySelector('#capri-studio, .shopify-app-block, form[action*="/challenge"]')) {
      throw new Error('Use native page initialization');
    }
    const fragment = region(doc).extractContents();
    const scripts = new Set();
    const catalog = doc.head.querySelector('script[src*="/capri-catalog.js"]');
    if (catalog) {
      if (!allowed.has(catalog.src.split('?')[0])) throw new Error('Unexpected campaign script');
      scripts.add(catalog.src);
    }
    for (const node of fragment.querySelectorAll('script')) {
      if (node.type === 'application/json' || node.type === 'application/ld+json') continue;
      if (!node.src || !allowed.has(node.src.split('?')[0])) throw new Error('Unsupported page script');
      scripts.add(node.src);
      node.remove();
    }
    if (catalog && !document.head.querySelector('link[href*="/capri-catalog.css"]')) {
      document.head.append(doc.head.querySelector('link[href*="/capri-catalog.css"]'));
    }
    return { fragment, scripts };
  }

  function replaceView(doc, fragment) {
    window.removeTrapFocus?.();
    const drawer = document.querySelector('header-drawer');
    if (drawer?.onResize) window.removeEventListener('resize', drawer.onResize);
    const notification = document.querySelector('cart-notification');
    if (notification?.onBodyClick) document.body.removeEventListener('click', notification.onBodyClick);
    document.body.classList.remove('overflow-hidden', 'overflow-hidden-mobile', 'overflow-hidden-tablet', 'overflow-hidden-desktop');
    document.querySelectorAll('product-info').forEach(info => info.abortController?.abort());
    document.querySelectorAll('slideshow-component').forEach(slider => clearInterval(slider.autoplay));
    document.querySelectorAll('body > [data-section]').forEach(modal => {
      if (modal instanceof ModalDialog) modal.remove();
    });
    document.querySelectorAll('.slideshow__media video').forEach(video => {
      video.pause();
      capriObserver.unobserve(video);
    });
    document.title = doc.title;
    for (const selector of ['link[rel=canonical]', 'meta[name=description]']) {
      const old = document.head.querySelector(selector);
      const fresh = doc.head.querySelector(selector);
      old?.remove();
      if (fresh) document.head.append(fresh);
    }
    region(document).deleteContents();
    document.getElementById('CapriViewEnd').before(fragment);
  }

  function initialize(url, scroll) {
    const main = document.querySelector('#MainContent');
    const facets = customElements.get('facet-filters-form');
    if (facets) {
      facets.searchParamsInitial = facets.searchParamsPrev = url.search.slice(1);
      facets.filterData = [];
    }
    initDawnSummaries();
    setupCampaigns(document);
    window.initializeScrollAnimationTrigger?.(document);
    window.initializeScrollZoomAnimationTrigger?.();
    window.enableZoomOnHover?.(2);
    if (main.querySelector('product-model')) window.ProductModel?.loadShopifyXR();
    window.Shopify?.PaymentButton?.init?.();
    document.dispatchEvent(new Event('capri:page'));
    if (window.StandardEvents?.PageViewEvent) {
      document.dispatchEvent(new window.StandardEvents.PageViewEvent({
        page:{ template:main.dataset.template, title:document.title, url:location.href },
      }));
    }
    const target = document.getElementById(url.hash.slice(1)) || main;
    target.focus({ preventScroll:true });
    if (url.hash && target !== main) target.scrollIntoView();
    else window.scrollTo({ top:scroll, behavior:'instant' });
  }

  function start() {
    if (window.capriNavigate || window.Shopify?.designMode || window.top !== window ||
        document.querySelector('#capri-studio') || !window.AbortController || !supported(new URL(location.href))) return;
    let pending;
    let current = key(new URL(location.href));
    async function visit(url, pop = false) {
      pending?.abort();
      const controller = new AbortController();
      pending = controller;
      const timer = setTimeout(() => controller.abort(), 15000);
      const from = location.href;
      document.querySelector('#MainContent').setAttribute('aria-busy', 'true');
      try {
        const response = await fetch(url, { signal:controller.signal, mode:'same-origin', cache:'no-store' });
        const destination = new URL(response.url);
        if (!response.ok || !supported(destination) || !response.headers.get('Content-Type')?.includes('text/html')) {
          throw new Error('Use browser navigation');
        }
        destination.hash = url.hash;
        const html = await response.text();
        if (pending !== controller || location.href !== from) return;
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const { fragment, scripts } = prepare(doc);
        const scroll = pop ? history.state?.capriScroll || 0 : 0;
        if (!pop) {
          history.replaceState({ ...history.state, capriScroll:scrollY }, '', location.href);
          history.pushState({ capriScroll:0 }, '', destination);
        }
        current = key(destination);
        replaceView(doc, fragment);
        for (const src of scripts) {
          if (pending !== controller) return;
          await loadScript(src);
        }
        if (pending === controller) initialize(destination, scroll);
      } catch {
        if (pending !== controller) return;
        if (pop || key(new URL(location.href)) === key(url)) location.reload();
        else location.assign(url.href);
      } finally {
        clearTimeout(timer);
        if (pending === controller) {
          pending = null;
          document.querySelector('#MainContent')?.removeAttribute('aria-busy');
        }
      }
    }

    window.capriNavigate = path => visit(new URL(path,location.href));
    document.addEventListener('click', event => {
      if (event.defaultPrevented || event.button || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
      const link = event.target.closest('a[href]');
      if (!link || link.target && link.target !== '_self' ||
          link.matches('[download], [rel~=external], [aria-disabled=true], [data-no-radio]') ||
          link.closest('facet-remove, .facets, .cart-remove-button, cart-remove-button, .shopify-app-block')) return;
      const url = new URL(link.href,location.href);
      if (!supported(url)) return;
      if (key(url) === key(new URL(location.href))) {
        if (!link.getAttribute('href').includes('#')) {
          event.preventDefault();
          window.scrollTo(0, 0);
          const drawer = link.closest('header-drawer');
          drawer?.closeMenuDrawer(event, drawer.querySelector('summary'));
        }
        return;
      }
      event.preventDefault();
      visit(url);
    });
    document.addEventListener('submit', event => {
      const form = event.target;
      if (event.defaultPrevented || form.method !== 'get' || form.target || !form.matches('form[role=search]')) return;
      const url = new URL(form.action);
      if (!supported(url) || !url.pathname.endsWith('/search')) return;
      event.preventDefault();
      url.search = new URLSearchParams(new FormData(form));
      visit(url);
    });
    window.addEventListener('popstate', () => {
      const url = new URL(location.href);
      if (!supported(url)) return location.reload();
      if (current !== key(url) || pending || document.querySelector('#ProductGridContainer')) visit(url, true);
    });
  }
  document.addEventListener('capri:listening', start, { once:true });
})();
