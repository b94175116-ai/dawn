(() => {
  if (customElements.get('capri-radio')) return;
  const storeKey = 'capri.radio.v1';
  const clock = value => Math.floor(value / 60) + ':' + String(Math.floor(value % 60)).padStart(2,'0');

  class CapriRadio extends HTMLElement {
    connectedCallback() {
      if (this.events) return;
      const find = selector => this.querySelector(selector);
      this.audio = find('audio');
      this.panel = find('.radio-panel');
      this.toggle = find('.radio-toggle');
      this.message = find('.radio-message');
      this.list = find('.radio-list');
      this.seek = find('.radio-progress input');
      this.playButton = find('[data-action=Play]');
      this.events = new AbortController();
      const listen = (target, name, fn, opts = {}) =>
        target.addEventListener(name, fn, { ...opts, signal:this.events.signal });
      const preview = this.hasAttribute('data-preview') &&
        new URLSearchParams(location.search).get('radio') === 'preview';
      this.tracks = [...this.list.children].filter(button => {
        try {
          const url = new URL(button.dataset.source, location.href);
          if (url.protocol === 'https:') return true;
        } catch { /* Ignore invalid merchant URLs. */ }
        button.remove();
        return false;
      });
      if (!this.tracks.length && !preview && this.dataset.editor !== 'true') return;
      this.hidden = false;
      let saved = {};
      try { saved = JSON.parse(localStorage.getItem(storeKey)) || {}; } catch { /* Private browsing */ }
      this.index = Math.max(0, this.tracks.findIndex(t => t.dataset.source === saved.source));
      this.resume = this.tracks[this.index]?.dataset.source === saved.source && Number.isFinite(saved.time)
        ? Math.max(0, saved.time) : 0;
      this.shuffle = saved.shuffle === true;
      this.repeat = saved.repeat === true;
      this.history = [];
      const audio = this.audio;
      const volume = find('.radio-volume input');
      try {
        audio.volume = .5;
        if (audio.volume !== .5) throw new Error();
        volume.value = audio.volume = saved.volume >= 0 && saved.volume <= 1 ? saved.volume : 1;
        listen(volume,'input', () => {
          audio.volume = volume.valueAsNumber;
          this.save();
        });
      } catch { volume.parentElement.hidden = true; }

      if (!this.tracks.length) {
        this.local = true;
        if (preview) {
          find('.radio-import').hidden = false;
          listen(find('input[type=file]'),'change', event => {
            const input = event.target;
            if (!input.files.length) return;
            audio.pause();
            this.release();
            this.list.replaceChildren();
            this.tracks = Array.from(input.files, file => {
              const button = document.createElement('button');
              button.type = 'button';
              button.dataset.source = URL.createObjectURL(file);
              button.dataset.title = button.textContent = file.name;
              this.list.append(button);
              return button;
            });
            input.value = '';
            this.history = [];
            this.select(0, false);
          });
        } else this.message.textContent = 'Add a track URL in CAPRI RADIO to preview music.';
      }
      listen(this.toggle,'click', () => this.expand(this.panel.hidden));
      listen(document,'pointerdown', e => {
        if (!this.contains(e.target)) this.expand(false);
      });
      listen(document,'focusin', e => {
        if (!this.contains(e.target)) this.expand(false);
      });
      listen(this,'keydown', e => {
        if (e.key === 'Escape') {
          this.expand(false);
          this.toggle.focus();
        }
      });
      listen(this.panel,'click', e => {
        const button = e.target.closest('button');
        if (!button || !this.tracks.length) return;
        const track = this.tracks.indexOf(button);
        if (track >= 0) return this.select(track);
        switch (button.dataset.action) {
          case 'Play': return audio.paused ? this.play() : audio.pause();
          case 'Previous': return this.select(this.history.pop() ?? this.index - 1, true, false);
          case 'Next': return this.next();
          case 'Shuffle': this.shuffle = !this.shuffle; this.history = []; break;
          case 'Repeat': this.repeat = !this.repeat; break;
        }
        this.render();
        this.save();
      });
      listen(audio,'loadedmetadata', () => {
        if (Number.isFinite(audio.duration)) {
          if (this.resume && this.resume < audio.duration) audio.currentTime = this.resume;
          this.resume = 0;
          this.seek.max = audio.duration;
          this.seek.disabled = false;
        }
      });
      listen(this.seek,'input', () => { audio.currentTime = this.seek.valueAsNumber; });
      listen(audio,'timeupdate', () => {
        this.progress();
        if (Date.now() - (this.lastSave || 0) > 3000) this.save();
      });
      listen(audio,'ended', () => {
        if (this.repeat) this.play();
        else if (this.shuffle || this.index + 1 < this.tracks.length) this.next();
        else { this.save(); this.render(); }
      });
      listen(audio,'error', () => {
        this.message.textContent = 'Cannot play this file. Check the audio link or choose another track.';
        this.render();
      });
      listen(audio,'play', () => {
        this.render();
        this.dispatchEvent(new Event('capri:listening', { bubbles:true }));
      });
      listen(audio,'pause', () => { this.render(); this.save(); });
      listen(window,'pagehide', () => { this.save(); audio.pause(); });
      listen(document,'visibilitychange', () => { if (document.hidden) this.save(); });
      listen(window,'resize', () => {
        if (innerWidth < 750 && this.dataset.mobile === 'false') audio.pause();
        this.place();
      });
      this.layout = new ResizeObserver(() => this.place());
      this.layout.observe(document.querySelector('#MainContent'));
      listen(window,'scroll', () => {
        if (innerWidth < 750) this.expand(false);
        this.place();
      }, { passive:true });
      listen(document,'capri:page', () => {
        this.layout.disconnect();
        this.layout.observe(document.querySelector('#MainContent'));
        this.expand(false);
        this.place();
      });
      this.render();
      this.place();
    }

    disconnectedCallback() {
      this.layout?.disconnect();
      cancelAnimationFrame(this.frame);
      this.events?.abort();
      this.events = null;
      this.audio.pause();
      this.release();
    }

    release() {
      if (this.local) this.tracks.forEach(t => URL.revokeObjectURL(t.dataset.source));
    }

    save() {
      if (this.local || !this.tracks.length || !this.audio.hasAttribute('src')) return;
      this.lastSave = Date.now();
      try {
        localStorage.setItem(storeKey, JSON.stringify({
          source:this.tracks[this.index].dataset.source,
          time:this.audio.ended ? 0 : this.resume || this.audio.currentTime,
          volume:this.audio.volume, shuffle:this.shuffle, repeat:this.repeat,
        }));
      } catch { /* Playback does not require storage. */ }
    }

    select(index, play = true, remember = true) {
      if (remember) this.history.push(this.index);
      if (this.history.length > 100) this.history.shift();
      this.index = (index + this.tracks.length) % this.tracks.length;
      this.resume = 0;
      this.seek.disabled = true;
      this.audio.src = this.tracks[this.index].dataset.source;
      this.render();
      this.save();
      if (play) this.play();
    }

    play() {
      const source = this.tracks[this.index].dataset.source;
      if (!this.audio.hasAttribute('src') || this.audio.error) this.audio.src = source;
      this.message.textContent = '';
      this.audio.play().catch(error => {
        if (error.name === 'NotAllowedError') this.message.textContent = 'Tap Play to resume.';
        else if (error.name !== 'AbortError') this.message.textContent = 'Audio unavailable. Try another track.';
        this.render();
      });
    }

    next() {
      const skip = this.shuffle ? Math.floor(Math.random() * (this.tracks.length - 1)) : 0;
      this.select(this.index + 1 + skip);
    }

    progress() {
      const seconds = this.resume || this.audio.currentTime || 0;
      this.seek.value = seconds;
      this.querySelector('output').textContent = clock(seconds);
      this.seek.setAttribute('aria-valuetext', clock(seconds));
    }

    render() {
      const track = this.tracks[this.index]?.dataset;
      this.querySelectorAll('.radio-buttons button').forEach(button => button.disabled = !track);
      this.querySelector('.radio-info strong').textContent = this.dataset.title === 'true' ? track?.title || '' : '';
      this.querySelector('.radio-info span').textContent = this.dataset.artist === 'true' ? track?.artist || '' : '';
      this.tracks.forEach((button,i) => button.setAttribute('aria-current', String(i === this.index)));
      this.classList.toggle('playing', !this.audio.paused);
      this.playButton.title = this.audio.paused ? 'Play' : 'Pause';
      this.playButton.setAttribute('aria-label',this.playButton.title);
      this.querySelector('[data-action=Shuffle]').setAttribute('aria-pressed',String(this.shuffle));
      this.querySelector('[data-action=Repeat]').setAttribute('aria-pressed',String(this.repeat));
      this.progress();
      this.place();
    }

    expand(open) {
      if (this.panel.hidden === !open) return;
      this.panel.hidden = !open;
      this.toggle.setAttribute('aria-expanded', String(open));
      this.place();
    }

    // Lift above mobile purchase controls, including the merchant's sticky add button.
    place() {
      if (this.frame) return;
      this.frame = requestAnimationFrame(() => {
        this.frame = null;
        this.style.removeProperty('--radio-lift');
        this.style.removeProperty('--radio-room');
        if (innerWidth >= 750) return;
        const rect = this.getBoundingClientRect();
        let bottom = rect.bottom;
        const header = document.querySelector('.section-header')?.getBoundingClientRect();
        const ceiling = Math.max(0,header?.bottom || 0) + 8;
        const controls = document.querySelectorAll(
          'capri-dock:not([hidden]), .product-form__buttons, .cart__ctas, .shopify-payment-button, .quick-add__submit, .mobile-facets__open-wrapper, .capri-rail, footer a'
        );
        for (const el of controls) {
          const box = el.getBoundingClientRect();
          if (box.height && box.left < rect.right && box.right > rect.left &&
              box.top < rect.bottom && box.bottom > rect.top) bottom = Math.min(bottom,box.top - 8);
        }
        if (bottom < rect.bottom) this.style.setProperty('--radio-lift', (rect.bottom - bottom) + 'px');
        this.style.setProperty('--radio-room', Math.max(0, bottom - ceiling - 48) + 'px');
      });
    }
  }

  customElements.define('capri-radio', CapriRadio);
})();
