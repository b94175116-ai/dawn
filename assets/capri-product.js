if (!customElements.get('capri-guide')) {
  customElements.define('capri-guide', class extends HTMLElement {
    connectedCallback() {
      const dialog = this.querySelector('dialog');
      this.querySelector('button').onclick = () => dialog.showModal();
      dialog.querySelector('button').onclick = () => dialog.close();
    }
  });
}

// The floating control delegates to the real button, including form validation,
// inventory rules, cart events and the active variant. It never owns a form.
if (!customElements.get('capri-dock')) {
  customElements.define('capri-dock', class extends HTMLElement {
    connectedCallback() {
      const panel = this.closest('.product__info-container');
      const submit = panel?.querySelector('product-form .product-form__submit');
      if (!submit || this.closest('quick-add-modal')) return;

      const proxy = this.querySelector('button');
      const media = matchMedia('(max-width: 749px)');
      const sync = () => {
        const busy = submit.getAttribute('aria-disabled') === 'true';
        proxy.disabled = submit.disabled || busy;
        proxy.setAttribute('aria-busy', String(busy));
        proxy.textContent = submit.querySelector('span').textContent.trim();
        if (submit.hasAttribute('aria-haspopup')) proxy.setAttribute('aria-haspopup', 'dialog');
      };
      proxy.onclick = () => submit.click();
      this.changes = new MutationObserver(sync);
      this.changes.observe(submit, { attributes: true, childList: true, subtree: true, characterData: true });
      sync();

      const update = () => {
        const hide = !media.matches || submit.getBoundingClientRect().bottom > 0 ||
          panel.getBoundingClientRect().bottom < 100 || !!panel.querySelector('.product-form__error-message-wrapper:not([hidden])');
        if (this.hidden !== hide) this.hidden = hide;
      };
      this.events = new AbortController();
      const options = { signal: this.events.signal, passive: true };
      window.addEventListener('resize', update, options);
      window.addEventListener('scroll', update, options);
      this.errors = new MutationObserver(update);
      const error = panel.querySelector('.product-form__error-message-wrapper');
      if (error) this.errors.observe(error, { attributes: true, attributeFilter: ['hidden'] });
      update();
    }

    disconnectedCallback() {
      this.events?.abort();
      this.changes?.disconnect();
      this.errors?.disconnect();
    }
  });
}
