window.Motion = (() => {
  let initialized = false;
  const reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = () => window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  function playOnce(el, className, duration = 320) {
    if (!el || reduced()) return;
    el.classList.remove('animate-squash', 'animate-squash-x', 'animate-pop', 'animate-slide-in-right', 'animate-slide-in-left');
    void el.offsetWidth;
    el.classList.add(className);
    setTimeout(() => el.classList.remove(className), duration);
  }

  function squash(el, variant = 'y') {
    playOnce(el, variant === 'x' ? 'animate-squash-x' : 'animate-squash', 300);
  }

  function pop(el) {
    playOnce(el, 'animate-pop', 300);
  }

  function slide(el, direction = 'right') {
    playOnce(el, direction === 'left' ? 'animate-slide-in-left' : 'animate-slide-in-right', 300);
  }

  function bindSquash() {
    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-squash]');
      if (!target) return;
      squash(target, target.getAttribute('data-squash') || 'y');
      if (target.classList.contains('ripple-btn')) ripple(target, e);
    });
  }

  function ripple(el, e) {
    if (reduced()) return;
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.1;
    const dot = document.createElement('span');
    const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
    const y = e.clientY ? e.clientY - rect.top : rect.height / 2;
    dot.className = 'pointer-events-none absolute rounded-full bg-white/35 animate-ripple';
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${x - size / 2}px`;
    dot.style.top = `${y - size / 2}px`;
    el.appendChild(dot);
    setTimeout(() => dot.remove(), 520);
  }

  function indicatorShape(group) {
    return group.getAttribute('data-glide-shape') === 'pill' ? 'rounded-full' : 'rounded-xl';
  }

  function ensureIndicator(group) {
    let indicator = group.querySelector('[data-glide-indicator]');
    if (!indicator) {
      indicator = document.createElement('span');
      indicator.setAttribute('data-glide-indicator', '');
      indicator.setAttribute('aria-hidden', 'true');
      indicator.className = `pointer-events-none absolute inset-y-1 left-0 ${indicatorShape(group)} opacity-0 transition-all duration-300 ease-smooth motion-reduce:transition-none ${group.getAttribute('data-glide-class') || 'bg-sap'}`;
      group.prepend(indicator);
    }
    return indicator;
  }

  function positionGlide(group, activeBtn) {
    if (!group || !activeBtn) return;
    const indicator = ensureIndicator(group);
    const activeClass = activeBtn.getAttribute('data-glide-active-class') || group.getAttribute('data-glide-class') || 'bg-sap';
    indicator.className = `pointer-events-none absolute inset-y-1 left-0 ${indicatorShape(group)} opacity-0 transition-all duration-300 ease-smooth motion-reduce:transition-none ${activeClass}`;
    const isPositioned = getComputedStyle(group).position !== 'static';
    const offset = isPositioned
      ? activeBtn.offsetLeft
      : activeBtn.getBoundingClientRect().left - group.getBoundingClientRect().left;
    indicator.style.width = `${activeBtn.offsetWidth}px`;
    indicator.style.transform = `translateX(${offset}px)`;
    indicator.style.opacity = '1';
    group.querySelectorAll('[data-glide-btn]').forEach(btn => {
      btn.classList.toggle('text-white', btn === activeBtn);
      btn.classList.toggle('text-slate-600', btn !== activeBtn);
      btn.classList.toggle('relative', true);
      btn.classList.toggle('z-10', true);
    });
  }

  function syncGlide(group, activeBtn) {
    if (!group) return;
    const btn = activeBtn || group.querySelector('[data-glide-btn][data-active="true"]') || group.querySelector('[data-glide-btn]');
    if (btn) positionGlide(group, btn);
  }

  function initTapPillGlide() {
    const groups = document.querySelectorAll('[data-glide-group]');
    groups.forEach(group => syncGlide(group));

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-glide-btn]');
      if (!btn) return;
      const group = btn.closest('[data-glide-group]');
      if (!group) return;
      group.querySelectorAll('[data-glide-btn]').forEach(b => b.setAttribute('data-active', b === btn ? 'true' : 'false'));
      positionGlide(group, btn);
      squash(btn, 'x');
    });

    let resizeRaf;
    window.addEventListener('resize', () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = null;
        groups.forEach(group => syncGlide(group));
      });
    }, { passive: true });
  }

  function initMagneticButtons() {
    if (reduced() || !finePointer()) return;
    const rects = new WeakMap();
    document.addEventListener('pointerenter', (e) => {
      const el = e.target.closest && e.target.closest('.magnetic');
      if (el) rects.set(el, el.getBoundingClientRect());
    }, true);
    document.addEventListener('pointermove', (e) => {
      const el = e.target.closest && e.target.closest('.magnetic');
      if (!el) return;
      let rect = rects.get(el);
      if (!rect) {
        rect = el.getBoundingClientRect();
        rects.set(el, rect);
      }
      const dx = Math.max(-6, Math.min(6, (e.clientX - (rect.left + rect.width / 2)) * 0.16));
      const dy = Math.max(-6, Math.min(6, (e.clientY - (rect.top + rect.height / 2)) * 0.16));
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    }, { passive: true });
    document.addEventListener('pointerout', (e) => {
      const el = e.target.closest && e.target.closest('.magnetic');
      if (!el) return;
      if (el.contains(e.relatedTarget)) return;
      el.style.transform = '';
      rects.delete(el);
    });
  }

  function setOrigin(menu, trigger) {
    if (!menu || !trigger || reduced()) return;
    const m = menu.getBoundingClientRect();
    const t = trigger.getBoundingClientRect();
    menu.style.transformOrigin = `${Math.max(0, Math.min(m.width, t.left + t.width / 2 - m.left))}px ${Math.max(0, Math.min(m.height, t.bottom - m.top))}px`;
  }

  function originAnimate(menu, trigger, opening) {
    setOrigin(menu, trigger);
    if (!menu || reduced() || !menu.animate) return;
    menu.animate(
      opening
        ? [{ opacity: 0, transform: 'scale(0.96)' }, { opacity: 1, transform: 'scale(1)' }]
        : [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(0.96)' }],
      { duration: 260, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
  }

  function initSpotlightCards() {
    if (reduced() || !finePointer()) return;
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest && e.target.closest('.spotlight-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--spot-x', `${x}px`);
      card.style.setProperty('--spot-y', `${y}px`);
      if (card.classList.contains('tilt-card')) {
        const rx = ((y / rect.height) - 0.5) * -4;
        const ry = ((x / rect.width) - 0.5) * 4;
        card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      }
    }, { passive: true });
    document.addEventListener('pointerout', (e) => {
      const card = e.target.closest && e.target.closest('.spotlight-card');
      if (!card || card.contains(e.relatedTarget)) return;
      card.style.removeProperty('--spot-x');
      card.style.removeProperty('--spot-y');
      if (card.classList.contains('tilt-card')) card.style.transform = '';
    });
  }

  function initHeroParallax() {
    if (reduced()) return;
    const layers = [...document.querySelectorAll('[data-parallax]')];
    if (!layers.length) return;
    let raf;
    const update = () => {
      raf = null;
      const y = window.scrollY;
      layers.forEach(el => {
        const speed = parseFloat(el.getAttribute('data-parallax')) || 0.08;
        el.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`;
      });
    };
    window.addEventListener('scroll', () => {
      if (!raf) raf = requestAnimationFrame(update);
    }, { passive: true });
    update();
  }

  function initStaggerReveals() {
    if (reduced() || !('IntersectionObserver' in window)) return;
    const groups = document.querySelectorAll('[data-stagger]');
    if (!groups.length) return;
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll('[data-stagger-item]').forEach((item, i) => {
          item.style.animationDelay = `${i * 55}ms`;
          item.classList.add('animate-fade-up');
        });
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    groups.forEach(g => observer.observe(g));
  }

  function refreshAllGlides() {
    document.querySelectorAll('[data-glide-group]').forEach(group => syncGlide(group));
  }

  function initGlideRefresh() {
    let raf;
    const schedule = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = null; refreshAllGlides(); });
    };
    window.addEventListener('load', schedule);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
    setTimeout(schedule, 500);
    if (document.head && window.MutationObserver) {
      const observer = new MutationObserver(mutations => {
        if (mutations.some(m => m.addedNodes && [...m.addedNodes].some(n => n.nodeName === 'STYLE'))) schedule();
      });
      observer.observe(document.head, { childList: true });
      setTimeout(() => observer.disconnect(), 5000);
    }
  }

  function initMotionEnhancements() {
    if (initialized) return;
    initialized = true;
    bindSquash();
    initTapPillGlide();
    initGlideRefresh();
    initMagneticButtons();
    initSpotlightCards();
    initHeroParallax();
    initStaggerReveals();
  }

  return {
    squash, pop, slide, ripple, setOrigin, originAnimate, syncGlide,
    initMotionEnhancements, initMagneticButtons, initSpotlightCards,
    prefersReduced: reduced
  };
})();

document.addEventListener('DOMContentLoaded', () => Motion.initMotionEnhancements());
