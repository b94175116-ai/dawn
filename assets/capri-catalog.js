(() => {
  // Sample the visible top edge, after cover cropping. Never export image data.
  function contrast(slide) {
    const media = slide.querySelector('.slideshow__media');
    const image = media?.querySelector('img');
    if (!media) return '';
    if (media.querySelector('video')) return '';
    if (!image || image.closest('.studio-pair')) {
      const bg = getComputedStyle(media.firstElementChild || media).backgroundColor;
      if (!bg.startsWith('rgb(')) return '';
      return tone(...bg.match(/\d+/g).map(Number));
    }
    if (!image.naturalWidth) return '';
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 30;
      canvas.height = 2;
      const context = canvas.getContext('2d');
      const scale = Math.max(media.clientWidth / image.naturalWidth, media.clientHeight / image.naturalHeight);
      const [x,y] = getComputedStyle(image).objectPosition.split(' ').map(v => parseFloat(v)/100);
      const width = media.clientWidth / scale;
      const height = media.clientHeight / scale;
      context.drawImage(image,(image.naturalWidth-width)*x,(image.naturalHeight-height)*y,width,
        Math.min(72/scale,height),0,0,30,2);
      const data = context.getImageData(0,0,30,2).data;
      const overlay = parseFloat(getComputedStyle(media,'::after').opacity) || 0;
      const colors = new Set();
      for (let i=0;i<data.length;i+=4) {
        const col = (i/4)%30;
        if (col>7 && col<22 && !document.querySelector('[data-capri-position="center"]')) continue;
        colors.add(tone(...data.slice(i,i+3).map(v => v*(1-overlay))));
      }
      return colors.size === 1 ? [...colors][0] : 'mixed';
    } catch {
      return 'mixed';
    }
  }
  function tone(r,g,b) {
    return .299*r + .587*g + .114*b > 145 ? 'black' : 'white';
  }
  function update() {
    const header = document.querySelector('[data-capri-position]:not([data-capri-position="native"])');
    if (!header) return;
    const campaign = document.querySelector('#MainContent > :first-child slideshow-component, #MainContent > [id$="__studio"]:first-child + section slideshow-component');
    const slide = campaign?.querySelector('.slideshow__slide[aria-hidden="false"]') || campaign?.querySelector('.slideshow__slide');
    if (!slide || header.dataset.capriOverlay !== 'true' || document.querySelector('#capri-studio') && !document.body.classList.contains('studio-ready')) {
      delete header.dataset.campaignInk;
      return;
    }
    const ink = header.dataset.capriTone === 'auto' ? contrast(slide) : header.dataset.capriTone;
    header.dataset.campaignInk = ink || 'mixed';
  }
  document.addEventListener('slideChanged', () => requestAnimationFrame(update), true);
  document.addEventListener('load', event => {
    if (event.target.closest?.('.slideshow__media')) update();
  }, true);
  document.addEventListener('capri:page', update);
  document.addEventListener('shopify:section:load', update);
  window.addEventListener('resize', update);
  update();
})();
