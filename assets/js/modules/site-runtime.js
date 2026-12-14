// TUVAL v18.0 — Zero-Dependency Interactive & Animation Runtime
// Powers Before/After Sliders, Tabs, Monthly/Yearly Pricing, Carousels, Countdowns, Modals,
// Forms, Scroll-to-Top, data-href Links, Scroll-Triggered Motion, Live Typewriter, Count-Up Stats,
// 3D Perspective Tilt Cards, and Interactive Canvas Particles across Live Preview, /s/ Links & .ZIP!

const INTERACTIVE_TRIGGER_RE =
  /tv-slider-cmp|tv-tabs|tv-billing-switch|tv-carousel|tv-countdown|tv-dialog|tv-reveal|tv-anim-|data-tv-|data-href=|<form\b/i;

export const TUVAL_INTERACTIVE_RUNTIME_CODE = `(function(){
  if (window.__tuvalRuntimeInit) return;
  window.__tuvalRuntimeInit = true;

  // 1. Before / After Interactive Comparison Slider (mouse drag + touch drag + range input)
  document.querySelectorAll('.tv-slider-cmp').forEach(function(box){
    var range = box.querySelector('.tv-cmp-range');
    var setPos = function(val){
      var pct = Math.max(4, Math.min(96, Number(val)));
      if (isNaN(pct)) pct = 50;
      box.style.setProperty('--pos', pct + '%');
      if (range && String(range.value) !== String(Math.round(pct))) range.value = String(Math.round(pct));
    };
    setPos(box.getAttribute('data-tv-pos') || (range ? range.value : 50));
    if (range) {
      range.addEventListener('input', function(){ setPos(range.value); });
      range.addEventListener('change', function(){ setPos(range.value); });
    }
    var dragging = false;
    var updateFromClientX = function(clientX){
      var r = box.getBoundingClientRect();
      if (!r.width) return;
      setPos(((clientX - r.left) / r.width) * 100);
    };
    box.addEventListener('pointerdown', function(e){
      dragging = true;
      updateFromClientX(e.clientX);
      try { box.setPointerCapture(e.pointerId); } catch(err){}
    });
    box.addEventListener('pointermove', function(e){
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });
    var endDrag = function(){ dragging = false; };
    box.addEventListener('pointerup', endDrag);
    box.addEventListener('pointercancel', endDrag);
  });

  // 2. Interactive Tabs (.tv-tabs)
  document.querySelectorAll('.tv-tabs').forEach(function(root){
    var btns = Array.prototype.slice.call(root.querySelectorAll('.tv-tab-bar .tv-tab-btn'));
    var panes = Array.prototype.slice.call(root.querySelectorAll('.tv-tab-pane'));
    if (!btns.length || !panes.length) return;
    btns.forEach(function(btn, idx){
      btn.addEventListener('click', function(){
        btns.forEach(function(b, i){ b.classList.toggle('is-active', i === idx); });
        panes.forEach(function(p, i){ p.style.display = i === idx ? 'block' : 'none'; });
      });
    });
  });

  // 3. Monthly / Yearly Pricing Toggle (.tv-billing-switch)
  document.querySelectorAll('.tv-billing-switch').forEach(function(sw){
    var sec = sw.closest('section') || sw.parentElement;
    var btns = Array.prototype.slice.call(sw.querySelectorAll('button'));
    btns.forEach(function(btn, idx){
      btn.addEventListener('click', function(){
        var mode = btn.getAttribute('data-tv-bill') || (idx === 0 ? 'mo' : 'yr');
        btns.forEach(function(b){ b.classList.toggle('is-active', b === btn); });
        if (!sec) return;
        sec.querySelectorAll('[data-mo],[data-yr]').forEach(function(el){
          var next = el.getAttribute('data-' + mode);
          if (next) el.textContent = next;
        });
      });
    });
  });

  // 4. Photo Carousel Arrows ([data-tv-carousel="prev|next"] or buttons inside carousel section)
  document.querySelectorAll('[data-tv-carousel]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var sec = btn.closest('section') || btn.parentElement;
      var track = sec ? sec.querySelector('.tv-carousel') : null;
      if (!track) return;
      var dir = btn.getAttribute('data-tv-carousel') === 'prev' ? -1 : 1;
      track.scrollBy({ left: dir * 320, behavior: 'smooth' });
    });
  });

  // 5. Live Ticking Countdown Timer (.tv-countdown)
  document.querySelectorAll('.tv-countdown').forEach(function(cd){
    var boxes = cd.querySelectorAll('.tv-cd-box strong');
    if (boxes.length < 4) return;
    var rawTarget = cd.getAttribute('data-tv-deadline');
    var targetTs = rawTarget ? Date.parse(rawTarget) : NaN;
    if (isNaN(targetTs)) {
      var d0 = parseInt(boxes[0].textContent, 10) || 14;
      var h0 = parseInt(boxes[1].textContent, 10) || 8;
      var m0 = parseInt(boxes[2].textContent, 10) || 42;
      var s0 = parseInt(boxes[3].textContent, 10) || 19;
      targetTs = Date.now() + (((d0 * 24 + h0) * 60 + m0) * 60 + s0) * 1000;
    }
    var pad = function(n){ return String(Math.max(0, n)).padStart(2, '0'); };
    var tick = function(){
      var diff = Math.max(0, Math.floor((targetTs - Date.now()) / 1000));
      var days = Math.floor(diff / 86400);
      var hrs = Math.floor((diff % 86400) / 3600);
      var mins = Math.floor((diff % 3600) / 60);
      var secs = diff % 60;
      boxes[0].textContent = pad(days);
      boxes[1].textContent = pad(hrs);
      boxes[2].textContent = pad(mins);
      boxes[3].textContent = pad(secs);
    };
    tick();
    setInterval(tick, 1000);
  });

  // 6. Native HTML5 Modal Popup ([data-tv-modal-open] & dialog.tv-dialog)
  document.querySelectorAll('[data-tv-modal-open]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var dlg = btn.nextElementSibling;
      if (!dlg || dlg.tagName !== 'DIALOG') dlg = btn.parentElement ? btn.parentElement.querySelector('dialog.tv-dialog') : null;
      if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
    });
  });
  document.querySelectorAll('dialog.tv-dialog').forEach(function(dlg){
    dlg.querySelectorAll('[data-tv-modal-close]').forEach(function(cBtn){
      cBtn.addEventListener('click', function(){ dlg.close(); });
    });
    dlg.addEventListener('click', function(e){
      if (e.target === dlg) dlg.close();
    });
  });

  // 7. Smooth Scroll-to-Top ([data-tv-scroll-top]) & Universal data-href Links
  document.querySelectorAll('[data-tv-scroll-top]').forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
  document.querySelectorAll('[data-href]').forEach(function(el){
    if (el.tagName === 'A') return;
    el.style.cursor = 'pointer';
    el.addEventListener('click', function(){
      var href = el.getAttribute('data-href');
      if (!href) return;
      if (el.getAttribute('data-target') === '_blank' || /^https?:\\/\\//i.test(href)) {
        window.open(href, '_blank', 'noopener');
      } else {
        window.location.href = href;
      }
    });
  });

  // 8. Forms: Instant Inline Confirmation Banner (or optional WhatsApp / external action)
  document.querySelectorAll('form').forEach(function(form){
    if (form.getAttribute('action') && /^https?:\\/\\//i.test(form.getAttribute('action'))) return;
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var wa = form.getAttribute('data-tv-wa');
      if (wa) {
        var fields = Array.prototype.slice.call(form.querySelectorAll('input,textarea,select'))
          .map(function(i){ return (i.value || '').trim(); })
          .filter(Boolean).join(' — ');
        window.open('https://wa.me/' + wa.replace(/\\D+/g, '') + '?text=' + encodeURIComponent(fields || 'Merhaba'), '_blank', 'noopener');
      }
      var note = form.querySelector('.tv-form-ok');
      if (!note) {
        note = document.createElement('div');
        note.className = 'tv-form-ok';
        note.style.cssText = 'margin-top:10px;padding:10px 14px;border-radius:10px;background:rgba(22,179,100,0.14);border:1px solid rgba(22,179,100,0.45);color:#138a51;font-weight:700;font-size:0.86rem;text-align:center;';
        form.appendChild(note);
      }
      note.textContent = form.getAttribute('data-tv-ok') || '✓ Mesajınız başarıyla alındı! En kısa sürede dönüş yapılacaktır.';
      form.reset();
    });
  });

  // 9. Apple Scroll-Reveal IntersectionObserver (.tv-reveal & delayed .tv-anim-*)
  if ('IntersectionObserver' in window) {
    var revEls = document.querySelectorAll('.tv-reveal');
    if (revEls.length) {
      var io = new IntersectionObserver(function(es){
        es.forEach(function(e){
          if (e.isIntersecting) {
            e.target.classList.remove('tv-reveal-wait');
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.08 });
      revEls.forEach(function(el){
        if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
          el.classList.add('tv-reveal-wait');
          io.observe(el);
        }
      });
    }
    var animEls = document.querySelectorAll('[class*="tv-anim-"]');
    if (animEls.length) {
      var animIo = new IntersectionObserver(function(es){
        es.forEach(function(e){
          if (e.isIntersecting) {
            var el = e.target;
            el.style.animationPlayState = 'running';
            el.style.opacity = '';
            animIo.unobserve(el);
          }
        });
      }, { threshold: 0.08 });
      animEls.forEach(function(el){
        var del = el.getAttribute('data-tv-delay');
        var dur = el.getAttribute('data-tv-dur');
        if (del) el.style.animationDelay = del + 'ms';
        if (dur) el.style.animationDuration = dur;
        if (el.getBoundingClientRect().top > window.innerHeight * 0.95) {
          el.style.animationPlayState = 'paused';
          animIo.observe(el);
        }
      });
    }
  }

  // 10. Live Typewriter Text ([data-tv-typewriter="Phrase 1|Phrase 2|Phrase 3"])
  document.querySelectorAll('[data-tv-typewriter]').forEach(function(el){
    var raw = el.getAttribute('data-tv-typewriter') || '';
    var words = raw.split('|').map(function(s){ return s.trim(); }).filter(Boolean);
    if (words.length < 2) return;
    var wi = 0, ci = words[0].length, deleting = true;
    el.textContent = words[0];
    var step = function(){
      var w = words[wi];
      if (!deleting) {
        ci++;
        el.textContent = w.slice(0, ci);
        if (ci >= w.length) { deleting = true; setTimeout(step, 1500); return; }
        setTimeout(step, 64);
      } else {
        ci--;
        el.textContent = w.slice(0, Math.max(0, ci));
        if (ci <= 0) { deleting = false; wi = (wi + 1) % words.length; setTimeout(step, 300); return; }
        setTimeout(step, 34);
      }
    };
    setTimeout(step, 950);
  });

  // 11. Animated Count-Up Statistics ([data-tv-count="12500"])
  var countEls = document.querySelectorAll('[data-tv-count]');
  if (countEls.length) {
    var runCount = function(el){
      if (el.__tvCounted) return;
      el.__tvCounted = true;
      var target = parseFloat(el.getAttribute('data-tv-count') || '0');
      if (isNaN(target)) return;
      var prefix = el.getAttribute('data-tv-prefix') || '';
      var suffix = el.getAttribute('data-tv-suffix') || '';
      var decimals = String(el.getAttribute('data-tv-count') || '').indexOf('.') !== -1 ? 1 : 0;
      var t0 = performance.now();
      var dur = 1250;
      var frame = function(now){
        var p = Math.min(1, (now - t0) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = target * eased;
        el.textContent = prefix + (decimals ? val.toFixed(1) : Math.round(val).toLocaleString('tr-TR')) + suffix;
        if (p < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };
    if ('IntersectionObserver' in window) {
      var cIo = new IntersectionObserver(function(es){
        es.forEach(function(e){ if (e.isIntersecting) { runCount(e.target); cIo.unobserve(e.target); } });
      }, { threshold: 0.2 });
      countEls.forEach(function(el){ cIo.observe(el); });
    } else {
      countEls.forEach(runCount);
    }
  }

  // 12. 3D Perspective Tilt Showcase Cards ([data-tv-tilt="1"])
  document.querySelectorAll('[data-tv-tilt]').forEach(function(card){
    card.style.willChange = 'transform';
    card.addEventListener('pointermove', function(e){
      var r = card.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var rx = ((e.clientY - r.top) / r.height - 0.5) * -14;
      var ry = ((e.clientX - r.left) / r.width - 0.5) * 14;
      card.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-4px)';
    });
    card.addEventListener('pointerleave', function(){
      card.style.transform = '';
    });
  });

  // 13. Interactive 60fps Canvas Particles ([data-tv-particles="network|stars|bubbles"])
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    document.querySelectorAll('[data-tv-particles]').forEach(function(host){
      if (host.querySelector('.tv-particles-cv')) return;
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      host.style.overflow = 'hidden';
      var mode = host.getAttribute('data-tv-particles') || 'network';
      var cv = document.createElement('canvas');
      cv.className = 'tv-particles-cv';
      cv.setAttribute('aria-hidden', 'true');
      cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;';
      host.insertBefore(cv, host.firstChild);
      Array.prototype.slice.call(host.children).forEach(function(ch){
        if (ch !== cv && getComputedStyle(ch).position === 'static') { ch.style.position = 'relative'; ch.style.zIndex = '1'; }
      });
      var ctx = cv.getContext('2d');
      if (!ctx) return;
      var pts = [];
      var count = mode === 'stars' ? 54 : 34;
      var resize = function(){
        var r = host.getBoundingClientRect();
        cv.width = Math.max(300, Math.round(r.width));
        cv.height = Math.max(200, Math.round(r.height));
      };
      resize();
      window.addEventListener('resize', resize);
      for (var i = 0; i < count; i++) {
        pts.push({
          x: Math.random() * cv.width,
          y: Math.random() * cv.height,
          vx: (Math.random() - 0.5) * (mode === 'stars' ? 0.35 : 0.65),
          vy: mode === 'bubbles' ? -(0.3 + Math.random() * 0.6) : (Math.random() - 0.5) * (mode === 'stars' ? 0.35 : 0.65),
          r: mode === 'bubbles' ? 2.5 + Math.random() * 5 : 1.4 + Math.random() * 2.1
        });
      }
      var draw = function(){
        ctx.clearRect(0, 0, cv.width, cv.height);
        for (var i = 0; i < pts.length; i++) {
          var p = pts[i];
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0) p.x = cv.width; if (p.x > cv.width) p.x = 0;
          if (p.y < 0) p.y = cv.height; if (p.y > cv.height) p.y = 0;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = mode === 'bubbles' ? 'rgba(147,197,253,0.34)' : 'rgba(165,180,252,0.72)';
          ctx.fill();
          if (mode === 'network') {
            for (var j = i + 1; j < pts.length; j++) {
              var q = pts[j];
              var dx = p.x - q.x, dy = p.y - q.y;
              var d = Math.sqrt(dx * dx + dy * dy);
              if (d < 125) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                ctx.strokeStyle = 'rgba(129,140,248,' + ((1 - d / 125) * 0.28).toFixed(2) + ')';
                ctx.lineWidth = 1;
                ctx.stroke();
              }
            }
          }
        }
        requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    });
  }
})();`;

export function buildInteractiveRuntimeScript(htmlText = '') {
  if (!INTERACTIVE_TRIGGER_RE.test(String(htmlText || ''))) return '';
  return `<script data-tuval-runtime="1">${TUVAL_INTERACTIVE_RUNTIME_CODE}<\/script>`;
}
