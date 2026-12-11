/** The swipeable panels share a height based on the active page. */
export class Fan {
  constructor(root) {
    this.root = root;
    this.track = root.querySelector('.dock-track');
    this.tabs = [...root.querySelectorAll('[role="tab"]')];
    this.slides = [...this.track.children];
    this.index = Math.max(0, this.tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true'));
    this.activate(this.index);
    this.snap = this.snap.bind(this);

    let pendingFrame;
    const observer = new ResizeObserver(() => {
      if (pendingFrame) return;
      pendingFrame = requestAnimationFrame(() => {
        pendingFrame = null;
        const width = this.track.clientWidth;
        if (!width) return;
        if (this.width !== width) {
          this.width = width;
          this.select(this.index, false);
        } else this.size();
      });
    });
    observer.observe(this.track);
    for (const slide of this.slides) observer.observe(slide);
    this.track.addEventListener('scroll', () => {
      clearTimeout(this.settle);
      this.settle = setTimeout(this.snap, 110);
    }, { passive: true });
    this.track.addEventListener('scrollend', this.snap);
    this.tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => this.select(index));
      tab.addEventListener('keydown', event => {
        if (this.root.hasAttribute('data-review-locked')) return;
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % this.tabs.length;
        if (event.key === 'ArrowLeft') next = (index + this.tabs.length - 1) % this.tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = this.tabs.length - 1;
        if (next === undefined) return;
        event.preventDefault();
        this.select(next);
        this.tabs[next].focus({ preventScroll: true });
      });
    });
  }

  size() {
    const height = this.slides[this.index].offsetHeight;
    if (height > 0 && height !== this.height) {
      this.height = height;
      this.track.style.setProperty('--slide-height', height + 'px');
    }
  }

  activate(index) {
    const focusLeft = this.slides[this.index]?.contains(document.activeElement) && index !== this.index;
    const changed = this.index !== index;
    this.index = index;
    this.root.style.setProperty('--active-slide', String(index));
    this.tabs.forEach((tab, position) => {
      const active = position === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      this.slides[position].inert = !active;
      this.slides[position].setAttribute('aria-hidden', String(!active));
    });
    if (focusLeft) this.tabs[index].focus({ preventScroll: true });
    this.size();
    if (changed) this.root.dispatchEvent(new CustomEvent('fan-change', { detail: index }));
  }

  select(index, animate = true) {
    if (this.tabs[index].disabled) return;
    this.activate(index);
    const smooth = animate && document.documentElement.dataset.motion !== 'false' &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.track.scrollTo({
      left: this.track.clientWidth * index,
      behavior: smooth ? 'smooth' : 'instant',
    });
  }

  snap() {
    clearTimeout(this.settle);
    const width = this.track.clientWidth;
    if (!width) return;
    const index = Math.max(0, Math.min(this.tabs.length - 1, Math.round(this.track.scrollLeft / width)));
    if (this.tabs[index].disabled) this.select(this.index, false);
    else if (index !== this.index) this.activate(index);
  }
}
