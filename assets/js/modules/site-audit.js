// TUVAL v8.0 Revolutionary Engine: Real-Time Pre-Publish Site Health, SEO, Broken-Link & Google SERP Auditor
// Runs live inside Visual Studio — spots empty '#' buttons, missing alt tags, heading hierarchy, CTA readiness,
// previews the exact Google Search card, and offers 1-click jump-to-element & auto-fix!

export function analyzeVisualDocument(doc, { siteName = 'Web Sitem', domain = 'https://sitem.com' } = {}) {
  if (!doc || !doc.body) {
    return { score: 0, checks: [], brokenLinks: [], missingAlts: 0, serp: { title: siteName, url: domain, desc: '' } };
  }

  const h1s = [...doc.querySelectorAll('h1')];
  const h2s = [...doc.querySelectorAll('h2')];
  const imgs = [...doc.querySelectorAll('img')];
  const links = [...doc.querySelectorAll('a, button.tv-btn, button.tv-btn-ghost')];
  const forms = [...doc.querySelectorAll('form')];
  const textWords = (doc.body.innerText || '').trim().split(/\s+/).filter(Boolean).length;

  const firstH1 = h1s[0]?.textContent?.trim() || '';
  const firstLead =
    doc.querySelector('.tv-lead, p')?.textContent?.trim() ||
    'TUVAL ile hazırlanmış modern, hızlı ve mobil uyumlu web sitesi.';

  // Find links/buttons that still point to bare '#' or empty href
  const brokenLinks = [];
  links.forEach((el, idx) => {
    const tag = el.tagName.toLowerCase();
    const label = (el.textContent || '').trim().slice(0, 32) || (tag === 'a' ? 'Bağlantı' : 'Buton');
    if (tag === 'button' && el.type === 'submit') return; // Form submit is valid
    const href = (el.getAttribute('href') || el.getAttribute('data-href') || '').trim();
    if (!href || href === '#') {
      brokenLinks.push({ idx, tag, label, id: el.id || '', el });
    }
  });

  const missingAltImgs = imgs.filter((im) => !(im.getAttribute('alt') || '').trim());
  const hasRealContact =
    forms.length > 0 ||
    links.some((a) => /^(mailto:|tel:|https?:\/\/(wa\.me|api\.whatsapp\.com|t\.me|instagram\.com|linkedin\.com))/i.test(a.getAttribute('href') || ''));

  const checks = [
    {
      id: 'h1',
      ok: h1s.length === 1 && firstH1.length >= 12 && firstH1.length <= 95,
      warn: h1s.length > 1 || (h1s.length === 1 && firstH1.length < 12),
      title: 'Ana Başlık (H1)',
      detail:
        h1s.length === 0
          ? 'Sayfada ana başlık (H1) yok — Google için mutlaka 1 adet H1 ekleyin.'
          : h1s.length === 1
            ? `"${firstH1.slice(0, 42)}${firstH1.length > 42 ? '…' : ''}" (${firstH1.length} karakter)`
            : `${h1s.length} adet H1 bulundu; SEO için ideal olan 1 adettir.`,
      weight: 18,
    },
    {
      id: 'links',
      ok: brokenLinks.length === 0,
      warn: brokenLinks.length > 0 && brokenLinks.length <= 3,
      title: 'Buton & Bağlantı Hedefleri',
      detail:
        brokenLinks.length === 0
          ? `Tüm buton ve linklerin (${links.length} öğe) geçerli bir hedefi var.`
          : `${brokenLinks.length} buton/link henüz boş (#) hedefte — aşağıdan tek tıkla link atayabilirsin.`,
      weight: 22,
    },
    {
      id: 'images',
      ok: imgs.length > 0 && missingAltImgs.length === 0,
      warn: imgs.length === 0 || missingAltImgs.length > 0,
      title: 'Görsel & SEO Alt Açıklaması',
      detail:
        imgs.length === 0
          ? 'Sayfada henüz fotoğraf yok; bir görsel/portre eklemek güveni artırır.'
          : missingAltImgs.length === 0
            ? `${imgs.length} görselin tamamında SEO alt açıklaması mevcut.`
            : `${missingAltImgs.length} görselde alt açıklaması eksik (Tek Tıkla Düzelt ile tamamla).`,
      weight: 16,
    },
    {
      id: 'contact',
      ok: hasRealContact,
      warn: !hasRealContact,
      title: 'Dönüşüm & İletişim Kanalı',
      detail: hasRealContact
        ? 'E-posta, WhatsApp, telefon veya iletişim formu aktif.'
        : 'Ziyaretçilerin size ulaşması için bir butona WhatsApp / mailto linki veya İletişim Formu ekleyin.',
      weight: 16,
    },
    {
      id: 'structure',
      ok: h2s.length >= 2 && textWords >= 45,
      warn: h2s.length < 2 || textWords < 45,
      title: 'İçerik Derinliği & Bölüm Hiyerarşisi',
      detail: `${textWords} kelime · ${h2s.length} alt başlık (H2) algılandı.`,
      weight: 14,
    },
    {
      id: 'mobile',
      ok: doc.documentElement.scrollWidth <= doc.documentElement.clientWidth + 4,
      warn: false,
      title: 'Mobil & Yatay Taşma Kontrolü',
      detail:
        doc.documentElement.scrollWidth <= doc.documentElement.clientWidth + 4
          ? 'Yatay taşma yok — telefon ve tablet ekranlarına tam uyumlu.'
          : 'Bazı öğeler ekran genişliğini aşıyor; genişlik veya X kaydırmasını kontrol edin.',
      weight: 14,
    },
  ];

  let score = 0;
  checks.forEach((c) => {
    if (c.ok) score += c.weight;
    else if (c.warn) score += Math.round(c.weight * 0.45);
  });

  return {
    score: Math.min(100, Math.max(0, score)),
    checks,
    brokenLinks,
    missingAlts: missingAltImgs.length,
    serp: {
      title: `${firstH1 || siteName}`.slice(0, 62),
      url: domain,
      desc: firstLead.slice(0, 155),
    },
  };
}
