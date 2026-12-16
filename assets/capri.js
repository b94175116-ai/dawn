// Delegate so editor reloads and filtered product grids work without rebinding.
document.addEventListener('click', (event) => {
  const swap = event.target.closest('.capri-swap');
  if (swap) swap.setAttribute('aria-pressed', String(swap.getAttribute('aria-pressed') !== 'true'));

  const button = event.target.closest('.capri-play');
  if (!button) return;
  const video = button.closest('.slideshow__slide').querySelector('video');
  if (video.paused) video.play().catch(() => (video.controls = true));
  else video.pause();
});

const capriMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const capriObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const video = entry.target;
    if (!entry.isIntersecting) video.pause();
    else if (video.dataset.start === 'true' && !capriMotion.matches) {
      video.muted = true;
      video.play().catch(() => {});
    }
  }
}, { threshold: 0.25 });

function setupCampaigns(root) {
  root.querySelectorAll('.capri-play[hidden]').forEach((button) => {
    const video = button.closest('.slideshow__slide').querySelector('video');
    if (!video) return;
    button.hidden = false;
    video.controls = false;
    video.dataset.start = button.dataset.start;
    const update = () => {
      button.setAttribute('aria-pressed', String(!video.paused));
      button.firstElementChild.textContent = video.paused ? '▶' : 'Ⅱ';
      if (video.paused) video.dataset.start = 'false';
    };
    video.addEventListener('play', update);
    video.addEventListener('pause', update);
    capriObserver.observe(video);
  });
}

setupCampaigns(document);
document.addEventListener('shopify:section:load', (event) => setupCampaigns(event.target));
document.addEventListener('shopify:section:unload', (event) => {
  event.target.querySelectorAll('.slideshow__media video').forEach((video) => capriObserver.unobserve(video));
});
capriMotion.addEventListener('change', () => {
  if (capriMotion.matches) document.querySelectorAll('.slideshow__media video').forEach((video) => video.pause());
});
