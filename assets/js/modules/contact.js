import { SITE_META } from '../data/projects.js';

export function initContact() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('contact-status');
  const copyBtn = document.getElementById('copy-email-btn');

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      const orig = copyBtn.textContent;
      copyBtn.textContent = 'E-posta Kopyalandı ✓';
      setTimeout(() => { copyBtn.textContent = orig; }, 1600);
    } catch {}
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const topic = String(fd.get('topic') || 'Genel').trim();
    const msg = String(fd.get('message') || '').trim();

    const subject = encodeURIComponent(`[HaKING WEB · ${topic}] ${name}`);
    const body = encodeURIComponent(`Gönderen: ${name} (${email})\nKonu: ${topic}\nKaynak: web.haking.tr\n\n${msg}`);

    if (status) {
      status.textContent = 'E-posta taslağı hazırlanıyor; gönderimi e-posta uygulamanızda onaylayın.';
      status.style.color = 'var(--live)';
    }
    window.location.href = `mailto:${SITE_META.email}?subject=${subject}&body=${body}`;
  });
}
