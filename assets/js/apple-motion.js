// TUVAL Apple-Grade Scroll Motion, Specular Pointer Glow, Sticky Scrollytelling & Interactive UI Labs
(() => {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Hairline Top Reading / Scroll Progress Bar + Navbar Frosted Elevation
    const nav = document.querySelector('.about-nav');
    const bar = document.createElement('div');
    bar.className = 'apple-scroll-bar';
    bar.setAttribute('aria-hidden', 'true');
    document.body.prepend(bar);

    let scrollRaf = 0;
    const syncScrollUI = () => {
      scrollRaf = 0;
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, y / max));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      if (nav) nav.classList.toggle('is-scrolled', y > 16);
    };
    window.addEventListener('scroll', () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(syncScrollUI);
    }, { passive: true });
    syncScrollUI();

    // 2. Silky Apple Scroll-Reveal Choreography (IntersectionObserver, never hides above-the-fold)
    const revealTargets = [
      ...document.querySelectorAll(
        '.sec-head, .diff-card, .arch-card, .persona-card, .bento-card, .hero-shot-card, .contact-banner, .art-feature-card, .art-changelog-item, .deploy-panel, .zip-explorer, .readiness-grid'
      ),
    ];

    if (!prefersReduced && 'IntersectionObserver' in window) {
      const vh = window.innerHeight || 900;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-inview');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
      );

      revealTargets.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.94) {
          el.classList.add('is-inview');
          return;
        }
        el.classList.add('apple-reveal');
        el.style.setProperty('--reveal-delay', `${(idx % 3) * 55}ms`);
        io.observe(el);
      });
    }

    // 3. Subtle Pointer-Tracking Specular Spotlight on Cards (Apple / Linear tactile sheen)
    if (!prefersReduced && window.matchMedia('(pointer: fine)').matches) {
      document.addEventListener(
        'pointermove',
        (e) => {
          const card = e.target.closest?.('.diff-card, .arch-card, .bento-card');
          if (!card) return;
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`);
          card.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`);
        },
        { passive: true }
      );
    }

    // 4. Animated Metric Counters ([data-count-to])
    const counters = [...document.querySelectorAll('[data-count-to]')];
    if (counters.length && 'IntersectionObserver' in window) {
      const cio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            cio.unobserve(el);
            const target = Number(el.dataset.countTo || 0);
            const suffix = el.dataset.countSuffix || '';
            const prefix = el.dataset.countPrefix || '';
            if (prefersReduced || !target) {
              el.textContent = `${prefix}${target}${suffix}`;
              return;
            }
            const t0 = performance.now();
            const dur = 760;
            const step = (now) => {
              const p = Math.min(1, (now - t0) / dur);
              const ease = 1 - Math.pow(1 - p, 3);
              el.textContent = `${prefix}${Math.round(target * ease)}${suffix}`;
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          });
        },
        { threshold: 0.3 }
      );
      counters.forEach((c) => cio.observe(c));
    }

    // 5. Apple Sticky Scrollytelling Sync ([data-story-root])
    document.querySelectorAll('[data-story-root]').forEach((root) => {
      const steps = [...root.querySelectorAll('[data-story-step]')];
      const panels = [...root.querySelectorAll('[data-story-panel]')];
      if (!steps.length || !panels.length) return;

      const activate = (id) => {
        steps.forEach((s) => {
          const on = s.dataset.storyStep === id;
          s.classList.toggle('is-active', on);
          s.setAttribute('aria-selected', String(on));
        });
        panels.forEach((p) => {
          p.hidden = p.dataset.storyPanel !== id;
        });
      };

      steps.forEach((s) => {
        s.addEventListener('click', () => activate(s.dataset.storyStep));
      });

      if ('IntersectionObserver' in window) {
        const sio = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                activate(entry.target.dataset.storyStep);
              }
            });
          },
          { rootMargin: '-34% 0px -46% 0px', threshold: 0.1 }
        );
        steps.forEach((s) => sio.observe(s));
      }
    });

    // 6. Interactive Tabbed Panels (Deploy Platform Switcher, Framework Switcher, etc.)
    document.querySelectorAll('[data-itabs]').forEach((box) => {
      const btns = [...box.querySelectorAll('[data-itab-btn]')];
      const panes = [...box.querySelectorAll('[data-itab-pane]')];
      btns.forEach((b) => {
        b.addEventListener('click', () => {
          const id = b.dataset.itabBtn;
          btns.forEach((x) => {
            const on = x === b;
            x.classList.toggle('is-active', on);
            x.setAttribute('aria-selected', String(on));
          });
          panes.forEach((p) => {
            p.hidden = p.dataset.itabPane !== id;
          });
        });
      });
    });

    // 7. Interactive Clickable ZIP File Explorer ([data-zip-explorer])
    document.querySelectorAll('[data-zip-explorer]').forEach((exp) => {
      const btns = [...exp.querySelectorAll('.zip-file-list [data-zip-file]')];
      const preview = exp.querySelector('.zip-file-preview');
      const titleEl = preview?.querySelector('[data-zip-title]');
      const tagEl = preview?.querySelector('[data-zip-tag]');
      const descEl = preview?.querySelector('[data-zip-desc]');
      const codeEl = preview?.querySelector('[data-zip-code]');

      const selectBtn = (btn) => {
        btns.forEach((x) => x.classList.toggle('is-active', x === btn));
        if (titleEl) titleEl.textContent = btn.dataset.zipFile || '';
        if (tagEl) tagEl.textContent = btn.dataset.zipTag || '';
        if (descEl) descEl.textContent = btn.dataset.zipDesc || '';
        if (codeEl) codeEl.textContent = (btn.dataset.zipCode || '').replace(/\\n/g, '\n');
      };

      btns.forEach((b) => b.addEventListener('click', () => selectBtn(b)));
      if (btns[0]) selectBtn(btns[0]);
    });

    // 8. Interactive Publishing Readiness Checklist ([data-readiness])
    document.querySelectorAll('[data-readiness]').forEach((box) => {
      const chks = [...box.querySelectorAll('[data-ready-chk]')];
      const pctEl = box.querySelector('[data-ready-pct]');
      const barEl = box.querySelector('[data-ready-bar]');
      const msgEl = box.querySelector('[data-ready-msg]');

      const update = () => {
        const done = chks.filter((c) => c.checked).length;
        const pct = Math.round((done / Math.max(1, chks.length)) * 100);
        if (pctEl) pctEl.textContent = `%${pct}`;
        if (barEl) barEl.style.width = `${pct}%`;
        if (msgEl) {
          msgEl.textContent =
            pct === 100
              ? 'Siten 100/100 yayına hazır! Şimdi Cloudflare Pages veya Netlify ile canlıya alabilirsin.'
              : `${done}/${chks.length} adım tamamlandı — kalan maddeleri işaretle ve yayınlamaya geç.`;
        }
      };
      chks.forEach((c) => c.addEventListener('change', update));
      update();
    });
  });
})();
