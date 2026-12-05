// TUVAL v16.1 — Zero-Dependency Interactive Components Runtime
// Automatically powers Before/After Comparison Sliders, Tabs, Monthly/Yearly Pricing Toggles,
// Carousels, Live Ticking Countdowns, HTML5 Modals, Forms, Scroll-to-Top, data-href Links & Scroll-Reveal
// across Live Preview, Mobile QR (/s/...), Code IDE, and Exported .ZIP websites!

const INTERACTIVE_TRIGGER_RE =
  /tv-slider-cmp|tv-tabs|tv-billing-switch|tv-carousel|tv-countdown|tv-dialog|tv-reveal|data-tv-|data-href=|<form\b/i;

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

  // 9. Apple Scroll-Reveal IntersectionObserver (.tv-reveal)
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
  }
})();`;

export function buildInteractiveRuntimeScript(htmlText = '') {
  if (!INTERACTIVE_TRIGGER_RE.test(String(htmlText || ''))) return '';
  return `<script data-tuval-runtime="1">${TUVAL_INTERACTIVE_RUNTIME_CODE}<\/script>`;
}
