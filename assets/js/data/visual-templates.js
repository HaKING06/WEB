// TUVAL v9.0 — 12 Brand Style Systems + WCAG Custom Palette Engine + 16 Flawless Visual Templates + Autonomous Multi-Page Builder
// + Multi-Page Sub-Page Starters (All using explicit longhand CSS so GrapesJS preserves every style cleanly!)

export const BRAND_REMIX_THEMES = [
  {
    id: 'swiss-paper',
    name: 'İsviçre Kâğıt & Kobalt',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#f7f6f1',
      surface: '#ffffff',
      ink: '#161614',
      muted: '#5e5c55',
      accent: '#2450e6',
      accentInk: '#ffffff',
      border: 'rgba(22, 22, 20, 0.13)',
      radius: '12px',
    },
  },
  {
    id: 'warm-terracotta',
    name: 'Sıcak Keten & Kiremit',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#faf6f0',
      surface: '#ffffff',
      ink: '#1f1a17',
      muted: '#6b6058',
      accent: '#c84b24',
      accentInk: '#ffffff',
      border: 'rgba(31, 26, 23, 0.13)',
      radius: '14px',
    },
  },
  {
    id: 'nordic-forest',
    name: 'İskandinav Orman',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#f3f6f3',
      surface: '#ffffff',
      ink: '#13221b',
      muted: '#50665b',
      accent: '#1b6e4c',
      accentInk: '#ffffff',
      border: 'rgba(19, 34, 27, 0.13)',
      radius: '12px',
    },
  },
  {
    id: 'matte-graphite',
    name: 'Mat Grafit & Kobalt',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#141413',
      surface: '#1e1e1b',
      ink: '#f5f3ec',
      muted: '#a29f95',
      accent: '#3f67ff',
      accentInk: '#ffffff',
      border: 'rgba(245, 243, 236, 0.14)',
      radius: '12px',
    },
  },
  {
    id: 'artisan-espresso',
    name: 'Zanaat Espresso & Pirinç',
    font: "Georgia, 'Times New Roman', serif",
    vars: {
      bg: '#191513',
      surface: '#241e1b',
      ink: '#f4efe6',
      muted: '#b2a698',
      accent: '#d08f3b',
      accentInk: '#191513',
      border: 'rgba(244, 239, 230, 0.14)',
      radius: '10px',
    },
  },
  {
    id: 'bauhaus-ochre',
    name: 'Bauhaus Hardal & Kömür',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#f5f1e6',
      surface: '#fffdf7',
      ink: '#181715',
      muted: '#615d54',
      accent: '#cc8206',
      accentInk: '#ffffff',
      border: 'rgba(24, 23, 21, 0.16)',
      radius: '6px',
    },
  },
  {
    id: 'monochrome-ink',
    name: 'Monokrom Dergi Siyah-Beyaz',
    font: "Georgia, 'Times New Roman', serif",
    vars: {
      bg: '#ffffff',
      surface: '#f5f5f3',
      ink: '#111111',
      muted: '#595954',
      accent: '#111111',
      accentInk: '#ffffff',
      border: 'rgba(17, 17, 17, 0.16)',
      radius: '4px',
    },
  },
  {
    id: 'mediterranean-olive',
    name: 'Akdeniz Zeytin & Kum',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#f5f4ec',
      surface: '#ffffff',
      ink: '#22261b',
      muted: '#606655',
      accent: '#596e2c',
      accentInk: '#ffffff',
      border: 'rgba(34, 38, 27, 0.14)',
      radius: '14px',
    },
  },
  {
    id: 'studio-vermilion',
    name: 'Stüdyo Vermilyon & Krem',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#faf7f3',
      surface: '#ffffff',
      ink: '#1c1918',
      muted: '#665e5b',
      accent: '#d63e24',
      accentInk: '#ffffff',
      border: 'rgba(28, 25, 24, 0.13)',
      radius: '10px',
    },
  },
  {
    id: 'midnight-brass',
    name: 'Gece Mürekkep & Altın',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#12151c',
      surface: '#1b202b',
      ink: '#f3f4f6',
      muted: '#9ca3af',
      accent: '#d6a038',
      accentInk: '#12151c',
      border: 'rgba(243, 244, 246, 0.14)',
      radius: '12px',
    },
  },
  {
    id: 'ocean-slate',
    name: 'Okyanus Arduvaz & Petrol',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#f2f6f8',
      surface: '#ffffff',
      ink: '#0f1f2b',
      muted: '#4d6475',
      accent: '#0c6b8a',
      accentInk: '#ffffff',
      border: 'rgba(15, 31, 43, 0.13)',
      radius: '12px',
    },
  },
  {
    id: 'rose-clay',
    name: 'Kil Gülü & Fildişi',
    font: "Georgia, 'Times New Roman', serif",
    vars: {
      bg: '#faf5f4',
      surface: '#ffffff',
      ink: '#24181a',
      muted: '#6f5a5e',
      accent: '#a93b52',
      accentInk: '#ffffff',
      border: 'rgba(36, 24, 26, 0.13)',
      radius: '14px',
    },
  },
];

function hexToRgb(hex = '#2450e6') {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(hex || '').trim());
  if (!m) return { r: 36, g: 80, b: 230 };
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) };
}

export function contrastInkForHex(hex) {
  const { r, g, b } = hexToRgb(hex);
  const toLin = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const lum = 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
  return lum > 0.42 ? '#141413' : '#ffffff';
}

export function resolveSiteTheme(remixId = 'swiss-paper', customPalette = null) {
  const base = BRAND_REMIX_THEMES.find((x) => x.id === remixId) || BRAND_REMIX_THEMES[0];
  if (!customPalette) return base;

  const hasSurfaceOverride = Boolean(customPalette.surfaceMode);
  const mode = customPalette.surfaceMode || 'light';
  const surfaces = hasSurfaceOverride
    ? mode === 'dark'
      ? { bg: '#131416', surface: '#1c1e22', ink: '#f4f4f1', muted: '#9fa2a8', border: 'rgba(244, 244, 241, 0.14)' }
      : mode === 'warm'
        ? { bg: '#f8f4ec', surface: '#fffdf9', ink: '#1d1a16', muted: '#665e55', border: 'rgba(29, 26, 22, 0.13)' }
        : { bg: '#f7f8fa', surface: '#ffffff', ink: '#14161a', muted: '#5a606c', border: 'rgba(20, 22, 26, 0.12)' }
    : { bg: base.vars.bg, surface: base.vars.surface, ink: base.vars.ink, muted: base.vars.muted, border: base.vars.border };

  const fonts = {
    sans: "'Plus Jakarta Sans', system-ui, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    mono: "'JetBrains Mono', ui-monospace, monospace",
  };

  const accent = customPalette.accent && /^#[0-9a-f]{6}$/i.test(customPalette.accent) ? customPalette.accent : base.vars.accent;
  const resolvedFont = customPalette.fontStack || fonts[customPalette.fontStyle] || base.font;
  return {
    id: 'custom',
    name: customPalette.name || base.name || 'Özel Marka Paleti',
    font: resolvedFont,
    spacingMode: customPalette.spacingMode || 'balanced',
    bgPattern: customPalette.bgPattern || 'none',
    buttonShape: customPalette.buttonShape || 'theme',
    vars: {
      ...surfaces,
      accent,
      accentInk: contrastInkForHex(accent),
      radius: customPalette.radius || base.vars.radius || '12px',
    },
  };
}

export function buildBaseSiteCss(remixId = 'swiss-paper', customPalette = null) {
  const r = resolveSiteTheme(remixId, customPalette);
  const v = r.vars;
  const secPad = r.spacingMode === 'compact' ? '26px' : r.spacingMode === 'airy' ? '68px' : '42px';
  const heroPad = r.spacingMode === 'compact' ? '30px' : r.spacingMode === 'airy' ? '76px' : '48px';
  const btnRadius =
    r.buttonShape === 'pill'
      ? '999px'
      : r.buttonShape === 'sharp'
        ? '3px'
        : r.buttonShape === 'rounded'
          ? '12px'
          : v.radius;
  const bodyPatternCss =
    r.bgPattern === 'dots'
      ? `background-image: radial-gradient(${v.border} 1.25px, transparent 1.25px); background-size: 22px 22px;`
      : r.bgPattern === 'grid'
        ? `background-image: linear-gradient(to right, ${v.border} 1px, transparent 1px), linear-gradient(to bottom, ${v.border} 1px, transparent 1px); background-size: 36px 36px;`
        : r.bgPattern === 'mesh'
          ? `background-image: radial-gradient(circle at 14% 12%, ${v.accent}22 0%, transparent 42%), radial-gradient(circle at 88% 20%, ${v.accent}18 0%, transparent 38%);`
          : '';
  return `/* TUVAL Marka Stil Sistemi: ${r.name} */
:root {
  --tv-bg: ${v.bg};
  --tv-surface: ${v.surface};
  --tv-ink: ${v.ink};
  --tv-muted: ${v.muted};
  --tv-accent: ${v.accent};
  --tv-accent-ink: ${v.accentInk};
  --tv-border: ${v.border};
  --tv-radius: ${v.radius};
  --tv-font: ${r.font};
}
* { box-sizing: border-box; }
body { margin: 0; background-color: ${v.bg}; ${bodyPatternCss} color: ${v.ink}; font-family: ${r.font}; line-height: 1.62; }
a { color: inherit; text-decoration: none; }
img { max-width: 100%; }
.tv-wrap { max-width: 1060px; margin: 0 auto; padding-left: 24px; padding-right: 24px; }
.tv-nav { border-bottom-width: 1px; border-bottom-style: solid; border-bottom-color: ${v.border}; background-color: ${v.surface}; padding-top: 14px; padding-bottom: 14px; }
.tv-nav-in { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.tv-logo { font-weight: 800; font-size: 1.1rem; letter-spacing: -0.02em; color: ${v.ink}; }
.tv-links { display: flex; gap: 20px; align-items: center; font-size: 0.9rem; color: ${v.muted}; flex-wrap: wrap; }
.tv-btn { display: inline-block; padding-top: 11px; padding-bottom: 11px; padding-left: 22px; padding-right: 22px; border-radius: ${btnRadius}; background-color: ${v.accent}; color: ${v.accentInk}; font-weight: 700; font-size: 0.92rem; border-width: 0; cursor: pointer; transition: opacity 160ms ease, transform 160ms ease, box-shadow 160ms ease; }
.tv-btn:hover { opacity: 0.92; transform: translateY(-1px); }
.tv-btn-ghost { display: inline-block; padding-top: 10px; padding-bottom: 10px; padding-left: 21px; padding-right: 21px; border-radius: ${btnRadius}; background-color: ${v.surface}; color: ${v.ink}; font-weight: 700; font-size: 0.92rem; border-width: 1px; border-style: solid; border-color: ${v.border}; cursor: pointer; }
.tv-actions { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
.tv-sec { padding-top: ${secPad}; padding-bottom: ${secPad}; }
.tv-hero { padding-top: ${heroPad}; padding-bottom: ${secPad}; }
.tv-hero-split { display: grid; grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr); gap: 32px; align-items: center; }
.tv-eyebrow { display: inline-block; padding-top: 4px; padding-bottom: 4px; padding-left: 12px; padding-right: 12px; border-radius: 99px; border-width: 1px; border-style: solid; border-color: ${v.border}; background-color: ${v.surface}; font-size: 0.74rem; font-weight: 700; color: ${v.accent}; margin-bottom: 14px; }
.tv-h1 { margin-top: 0; margin-bottom: 14px; font-size: 2.55rem; line-height: 1.12; letter-spacing: -0.03em; color: ${v.ink}; }
.tv-h2 { margin-top: 0; margin-bottom: 10px; font-size: 1.72rem; line-height: 1.2; letter-spacing: -0.02em; color: ${v.ink}; }
.tv-lead { margin-top: 0; margin-bottom: 22px; color: ${v.muted}; font-size: 1.01rem; max-width: 58ch; }
.tv-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.tv-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.tv-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
.tv-grid-sidebar { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 20px; align-items: start; }
.tv-announcement { background-color: ${v.accent}; color: ${v.accentInk}; padding-top: 9px; padding-bottom: 9px; font-size: 0.84rem; font-weight: 600; }
.tv-announcement-in { display: flex; align-items: center; justify-content: center; gap: 14px; flex-wrap: wrap; text-align: center; }
.tv-announcement a { text-decoration: underline; font-weight: 700; }
.tv-cover-hero { padding-top: 84px; padding-bottom: 84px; background-size: cover; background-position: center; text-align: center; }
.tv-cover-in { max-width: 720px; margin: 0 auto; }
.tv-logo-strip { display: flex; align-items: center; justify-content: center; gap: 28px; flex-wrap: wrap; padding-top: 12px; padding-bottom: 12px; color: ${v.muted}; font-weight: 800; letter-spacing: 0.08em; font-size: 0.92rem; opacity: 0.78; }
.tv-video-frame { position: relative; display: block; width: 100%; max-width: 1060px; aspect-ratio: 16 / 9; height: auto; margin-left: auto; margin-right: auto; overflow: hidden; border-radius: ${v.radius}; border-width: 1px; border-style: solid; border-color: ${v.border}; background-color: #0e0e0d; }
.tv-video-frame iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; }
.tv-map-frame { position: relative; display: block; width: 100%; max-width: 1060px; height: 380px; margin-left: auto; margin-right: auto; overflow: hidden; border-radius: ${v.radius}; border-width: 1px; border-style: solid; border-color: ${v.border}; background-color: ${v.surface}; }
.tv-map-frame iframe { width: 100%; height: 100%; border: 0; display: block; }
.tv-progress-box { width: 100%; }
.tv-progress-head { display: flex; justify-content: space-between; align-items: center; font-size: 0.9rem; margin-bottom: 7px; color: ${v.ink}; }
.tv-progress-track { width: 100%; height: 10px; border-radius: 99px; background-color: ${v.surface}; border-width: 1px; border-style: solid; border-color: ${v.border}; overflow: hidden; }
.tv-progress-fill { height: 100%; border-radius: 99px; background-color: ${v.accent}; transition: width 280ms ease; }
.tv-checklist { list-style: none; padding-left: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; color: ${v.ink}; font-size: 0.95rem; font-weight: 500; }
.tv-rating-pill { display: inline-flex; align-items: center; gap: 10px; flex-wrap: wrap; padding-top: 8px; padding-bottom: 8px; padding-left: 16px; padding-right: 16px; border-radius: 99px; background-color: ${v.surface}; border-width: 1px; border-style: solid; border-color: ${v.border}; font-size: 0.9rem; }
.tv-social-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.tv-social-btn { display: inline-flex; align-items: center; justify-content: center; padding-top: 8px; padding-bottom: 8px; padding-left: 16px; padding-right: 16px; border-radius: 99px; background-color: ${v.surface}; border-width: 1px; border-style: solid; border-color: ${v.border}; color: ${v.ink}; font-size: 0.85rem; font-weight: 700; transition: border-color 160ms ease, transform 160ms ease; }
.tv-social-btn:hover { border-color: ${v.accent}; color: ${v.accent}; transform: translateY(-2px); }
.tv-table-wrap { width: 100%; overflow-x: auto; border-radius: ${v.radius}; border-width: 1px; border-style: solid; border-color: ${v.border}; background-color: ${v.surface}; }
.tv-table { width: 100%; border-collapse: collapse; font-size: 0.9rem; text-align: left; }
.tv-table th, .tv-table td { padding: 13px 16px; border-bottom: 1px solid ${v.border}; }
.tv-table th { font-weight: 800; color: ${v.ink}; background-color: ${v.bg}; }
.tv-table tr:last-child td { border-bottom: 0; }
.tv-float-wa { position: fixed; right: 20px; bottom: 20px; z-index: 60; display: inline-flex; align-items: center; gap: 8px; padding-top: 12px; padding-bottom: 12px; padding-left: 20px; padding-right: 20px; border-radius: 99px; background-color: #1f925c; color: #ffffff; font-weight: 700; font-size: 0.9rem; box-shadow: 0 10px 28px rgba(31, 146, 92, 0.35); transition: transform 160ms ease; }
.tv-float-wa:hover { transform: translateY(-2px); }
.tv-spacer { width: 100%; display: block; }
.tv-box { width: 100%; display: block; }
.tv-hover-lift { transition: transform 200ms ease, box-shadow 200ms ease; }
.tv-hover-lift:hover { transform: translateY(-5px); box-shadow: 0 14px 32px rgba(15, 23, 42, 0.14); }
.tv-hover-scale { transition: transform 200ms ease; }
.tv-hover-scale:hover { transform: scale(1.03); }
.tv-hover-glow { transition: box-shadow 200ms ease, border-color 200ms ease; }
.tv-hover-glow:hover { border-color: ${v.accent}; box-shadow: 0 0 0 3px rgba(47, 91, 255, 0.18); }
.tv-card { padding-top: 22px; padding-bottom: 22px; padding-left: 22px; padding-right: 22px; border-radius: ${v.radius}; background-color: ${v.surface}; border-width: 1px; border-style: solid; border-color: ${v.border}; color: ${v.ink}; }
.tv-card h3 { margin-top: 0; margin-bottom: 8px; font-size: 1.05rem; color: ${v.ink}; }
.tv-card p { margin-top: 0; margin-bottom: 0; color: ${v.muted}; font-size: 0.9rem; }
.tv-photo { width: 100%; max-width: 100%; height: auto; display: block; margin-left: auto; margin-right: auto; border-radius: ${v.radius}; border-width: 1px; border-style: solid; border-color: ${v.border}; object-fit: cover; }
.tv-card-img { width: 100%; height: 185px; object-fit: cover; border-radius: ${v.radius}; margin-bottom: 14px; display: block; border-width: 1px; border-style: solid; border-color: ${v.border}; }
.tv-avatar { width: 104px; height: 104px; border-radius: 999px; object-fit: cover; border-width: 3px; border-style: solid; border-color: ${v.accent}; display: block; }
.tv-avatar-lg { width: 228px; height: 228px; max-width: 100%; border-radius: 22px; object-fit: cover; border-width: 2px; border-style: solid; border-color: ${v.border}; display: block; margin: 0 auto; }
.tv-chip-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.tv-chip { display: inline-block; padding-top: 5px; padding-bottom: 5px; padding-left: 11px; padding-right: 11px; border-radius: 99px; background-color: ${v.bg}; border-width: 1px; border-style: solid; border-color: ${v.border}; font-size: 0.78rem; font-weight: 600; color: ${v.ink}; }
.tv-skill-item { margin-bottom: 12px; }
.tv-skill-head { display: flex; justify-content: space-between; font-size: 0.84rem; font-weight: 700; margin-bottom: 5px; color: ${v.ink}; }
.tv-skill-track { width: 100%; height: 8px; border-radius: 99px; background-color: ${v.bg}; overflow: hidden; border-width: 1px; border-style: solid; border-color: ${v.border}; }
.tv-skill-fill { height: 100%; border-radius: 99px; background-color: ${v.accent}; }
.tv-price { font-size: 1.85rem; font-weight: 800; margin-top: 10px; margin-bottom: 10px; color: ${v.accent}; }
.tv-list { padding-left: 18px; margin-top: 10px; margin-bottom: 18px; color: ${v.muted}; font-size: 0.9rem; }
.tv-cta-box { padding-top: 38px; padding-bottom: 38px; padding-left: 28px; padding-right: 28px; border-radius: ${v.radius}; background-color: ${v.surface}; border-width: 1px; border-style: solid; border-color: ${v.border}; text-align: center; }
.tv-footer { border-top-width: 1px; border-top-style: solid; border-top-color: ${v.border}; padding-top: 24px; padding-bottom: 24px; font-size: 0.85rem; color: ${v.muted}; }
.tv-footer-links { display: inline-flex; gap: 18px; align-items: center; flex-wrap: wrap; }
.tv-footer a, .tv-links a, .tv-nav a { display: inline-block; }
.tv-input { width: 100%; padding-top: 10px; padding-bottom: 10px; padding-left: 14px; padding-right: 14px; border-radius: ${v.radius}; border-width: 1px; border-style: solid; border-color: ${v.border}; background-color: ${v.bg}; color: ${v.ink}; font-size: 0.92rem; margin-bottom: 12px; }
@keyframes tvFadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes tvSlideUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
@keyframes tvSlideLeft { from { opacity: 0; transform: translateX(-28px); } to { opacity: 1; transform: translateX(0); } }
@keyframes tvSlideRight { from { opacity: 0; transform: translateX(28px); } to { opacity: 1; transform: translateX(0); } }
@keyframes tvZoomIn { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
@keyframes tvFlipUp { from { opacity: 0; transform: perspective(700px) rotateX(18deg) translateY(16px); } to { opacity: 1; transform: perspective(700px) rotateX(0) translateY(0); } }
@keyframes tvBounceIn { 0% { opacity: 0; transform: scale(0.86) translateY(20px); } 65% { opacity: 1; transform: scale(1.03) translateY(-4px); } 100% { opacity: 1; transform: scale(1) translateY(0); } }
@keyframes tvFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes tvPulseGlow { 0%, 100% { box-shadow: 0 0 0 0 rgba(76, 116, 255, 0.35); } 50% { box-shadow: 0 0 28px 6px rgba(76, 116, 255, 0.45); } }
@keyframes tvSway { 0%, 100% { transform: rotate(-1.6deg); } 50% { transform: rotate(1.6deg); } }
@keyframes tvAuroraShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
@keyframes tvBlink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
@keyframes tvBeacon { 0% { transform: scale(1); opacity: 0.9; } 70% { transform: scale(2.2); opacity: 0; } 100% { transform: scale(2.2); opacity: 0; } }
.tv-anim-fade { animation: tvFadeIn 680ms ease both; }
.tv-anim-up { animation: tvSlideUp 680ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.tv-anim-left { animation: tvSlideLeft 680ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.tv-anim-right { animation: tvSlideRight 680ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.tv-anim-zoom { animation: tvZoomIn 600ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.tv-anim-flip { animation: tvFlipUp 760ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.tv-anim-bounce { animation: tvBounceIn 760ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.tv-anim-float { animation: tvFloat 3.4s ease-in-out infinite; }
.tv-anim-pulse { animation: tvPulseGlow 2.4s ease-in-out infinite; }
.tv-anim-sway { animation: tvSway 4.2s ease-in-out infinite; }
.tv-bg-aurora { background-image: linear-gradient(125deg, #0b1026, #1d4ed8, #7c3aed, #db2777, #0f172a); background-size: 300% 300%; animation: tvAuroraShift 12s ease infinite; color: #ffffff; }
.tv-bg-orbs { background-color: #0b0f1c; background-image: radial-gradient(circle at 18% 28%, rgba(76, 116, 255, 0.45) 0%, transparent 45%), radial-gradient(circle at 82% 72%, rgba(168, 85, 247, 0.42) 0%, transparent 46%), radial-gradient(circle at 55% 18%, rgba(6, 182, 212, 0.28) 0%, transparent 40%); background-size: 160% 160%; animation: tvAuroraShift 14s ease infinite; color: #ffffff; }
.tv-bg-cyber { background-color: #070b14; background-image: linear-gradient(rgba(76, 116, 255, 0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(76, 116, 255, 0.14) 1px, transparent 1px), radial-gradient(circle at 50% 30%, rgba(76, 116, 255, 0.28) 0%, transparent 55%); background-size: 40px 40px, 40px 40px, 100% 100%; color: #f8fafc; }
[data-tv-typewriter]::after { content: '|'; display: inline-block; margin-left: 3px; color: ${v.accent}; animation: tvBlink 900ms step-end infinite; font-weight: 400; }
.tv-tilt-card { transition: transform 180ms ease-out, box-shadow 220ms ease; transform-style: preserve-3d; }
.tv-pulse-pill { display: inline-flex; align-items: center; gap: 9px; padding: 7px 16px; border-radius: 999px; background-color: ${v.surface}; border: 1px solid ${v.border}; font-size: 0.82rem; font-weight: 700; color: ${v.ink}; }
.tv-pulse-dot { position: relative; width: 9px; height: 9px; border-radius: 50%; background: #10b981; display: inline-block; flex-shrink: 0; }
.tv-pulse-dot::after { content: ''; position: absolute; inset: 0; border-radius: 50%; background: #10b981; animation: tvBeacon 1.8s ease-out infinite; }
.tv-divider-svg { display: block; width: 100%; line-height: 0; overflow: hidden; }
.tv-divider-svg svg { display: block; width: 100%; height: 64px; }
.tv-glass { background-color: rgba(255, 255, 255, 0.14); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border-width: 1px; border-style: solid; border-color: rgba(255, 255, 255, 0.24); }
.tv-grad-text { background-image: linear-gradient(135deg, ${v.accent}, #e85d2a); -webkit-background-clip: text; background-clip: text; color: transparent; }
.tv-countdown { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; max-width: 480px; margin: 18px auto 0; }
.tv-cd-box { padding: 14px 10px; border-radius: ${v.radius}; background-color: ${v.bg}; border-width: 1px; border-style: solid; border-color: ${v.border}; text-align: center; }
.tv-cd-box strong { display: block; font-size: 1.7rem; line-height: 1.1; color: ${v.accent}; }
.tv-cd-box span { display: block; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.08em; color: ${v.muted}; margin-top: 4px; }
.tv-carousel { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 10px; }
.tv-slide { flex: 0 0 300px; scroll-snap-align: start; }
.tv-tab-bar, .tv-billing-switch { display: inline-flex; gap: 6px; padding: 4px; border-radius: ${v.radius}; background-color: ${v.surface}; border-width: 1px; border-style: solid; border-color: ${v.border}; margin-bottom: 16px; flex-wrap: wrap; }
.tv-tab-btn { padding: 8px 16px; border-radius: calc(${v.radius} - 3px); border: 0; background-color: transparent; color: ${v.muted}; font-weight: 700; font-size: 0.86rem; cursor: pointer; }
.tv-tab-btn.is-active { background-color: ${v.accent}; color: ${v.accentInk}; }
.tv-menu-list { display: flex; flex-direction: column; gap: 0; }
.tv-menu-row { display: flex; align-items: baseline; justify-content: space-between; gap: 14px; padding-top: 12px; padding-bottom: 12px; border-bottom: 1px dashed ${v.border}; }
.tv-menu-row:last-child { border-bottom: 0; }
.tv-menu-row p { margin: 2px 0 0; font-size: 0.84rem; color: ${v.muted}; }
.tv-marquee { overflow: hidden; border-top: 1px solid ${v.border}; border-bottom: 1px solid ${v.border}; background-color: ${v.surface}; padding: 13px 0; white-space: nowrap; }
.tv-marquee-track { display: inline-flex; gap: 26px; font-weight: 800; font-size: 0.85rem; letter-spacing: 0.08em; color: ${v.accent}; animation: tvMarquee 22s linear infinite; }
@keyframes tvMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.tv-quote { margin: 0; padding: 20px 24px; border-left: 4px solid ${v.accent}; border-radius: ${v.radius}; background-color: ${v.surface}; border-top: 1px solid ${v.border}; border-right: 1px solid ${v.border}; border-bottom: 1px solid ${v.border}; }
.tv-quote p { margin: 0 0 8px; font-size: 1.08rem; font-style: italic; color: ${v.ink}; }
.tv-quote cite { font-size: 0.85rem; font-weight: 700; font-style: normal; color: ${v.accent}; }
.tv-dialog { max-width: 480px; width: 92vw; padding: 24px; border-radius: ${v.radius}; border: 1px solid ${v.border}; background-color: ${v.surface}; color: ${v.ink}; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35); }
.tv-dialog::backdrop { background: rgba(0, 0, 0, 0.58); backdrop-filter: blur(4px); }
.tv-code-block { margin: 0; padding: 18px 20px; border-radius: ${v.radius}; background-color: #141413; color: #e8e6de; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 0.84rem; overflow-x: auto; line-height: 1.6; }
.tv-nav-glass { position: sticky; top: 0; z-index: 40; backdrop-filter: saturate(180%) blur(20px); -webkit-backdrop-filter: saturate(180%) blur(20px); background-color: color-mix(in srgb, ${v.surface} 78%, transparent); }
.tv-bento { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
.tv-bento-wide { grid-column: span 2; }
.tv-bento-accent { background-image: linear-gradient(145deg, color-mix(in srgb, ${v.accent} 16%, ${v.surface}), ${v.surface}); border-color: ${v.accent}; }
.tv-bento-kpi { font-size: 2.5rem; font-weight: 800; letter-spacing: -0.04em; line-height: 1; color: ${v.accent}; margin-bottom: 10px; }
.tv-sticky-grid { display: grid; grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr); gap: 32px; align-items: start; }
.tv-sticky-pin { position: sticky; top: 82px; }
.tv-slider-cmp { position: relative; width: 100%; max-width: 780px; height: 400px; margin: 0 auto; border-radius: ${v.radius}; overflow: hidden; border: 1px solid ${v.border}; user-select: none; touch-action: pan-y; cursor: ew-resize; }
.tv-cmp-base, .tv-cmp-top img { width: 100%; height: 100%; object-fit: cover; display: block; pointer-events: none; }
.tv-cmp-top { position: absolute; inset: 0; clip-path: inset(0 calc(100% - var(--pos, 50%)) 0 0); -webkit-clip-path: inset(0 calc(100% - var(--pos, 50%)) 0 0); pointer-events: none; z-index: 2; }
.tv-cmp-line { position: absolute; top: 0; bottom: 0; left: var(--pos, 50%); width: 2.5px; background-color: #ffffff; box-shadow: 0 0 14px rgba(0,0,0,0.48); pointer-events: none; transform: translateX(-50%); z-index: 4; }
.tv-cmp-line span { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 42px; height: 42px; border-radius: 999px; background-color: ${v.accent}; color: ${v.accentInk}; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1rem; box-shadow: 0 6px 22px rgba(0,0,0,0.4); border: 2px solid #ffffff; }
.tv-cmp-badge { position: absolute; top: 14px; padding: 5px 11px; border-radius: 999px; background: rgba(12,13,18,0.74); color: #ffffff; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.04em; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); pointer-events: none; z-index: 3; }
.tv-cmp-badge-l { left: 14px; }
.tv-cmp-badge-r { right: 14px; }
.tv-cmp-range { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; z-index: 6; -webkit-appearance: none; appearance: none; }
.tv-reveal { transition: opacity 640ms cubic-bezier(0.22, 1, 0.36, 1), transform 640ms cubic-bezier(0.22, 1, 0.36, 1); }
.tv-reveal.tv-reveal-wait { opacity: 0; transform: translateY(24px) scale(0.985); }
.tv-filter-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
.tv-filter-chip { padding: 8px 16px; border-radius: 999px; border: 1px solid ${v.border}; background-color: ${v.surface}; color: ${v.ink}; font-size: 0.85rem; font-weight: 700; cursor: pointer; transition: all 160ms ease; }
.tv-filter-chip.is-active, .tv-filter-chip:hover { background-color: ${v.accent}; border-color: ${v.accent}; color: ${v.accentInk}; }
.tv-filter-item.is-hidden, .tv-search-item.is-hidden { display: none !important; }
.tv-search-input { width: 100%; max-width: 460px; padding: 12px 18px; border-radius: 999px; border: 1px solid ${v.border}; background-color: ${v.surface}; color: ${v.ink}; font-size: 0.94rem; margin-bottom: 20px; outline: none; }
.tv-search-input:focus { border-color: ${v.accent}; box-shadow: 0 0 0 3px rgba(76, 116, 255, 0.16); }
.tv-quote-bar { display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; margin-top: 22px; padding: 16px 22px; border-radius: ${v.radius}; background-color: ${v.surface}; border: 2px solid ${v.accent}; box-shadow: 0 12px 32px rgba(15, 23, 42, 0.12); }
.tv-quote-summary { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; font-size: 0.92rem; font-weight: 700; color: ${v.ink}; }
.tv-quote-badge { display: inline-flex; align-items: center; justify-content: center; min-width: 28px; height: 28px; padding: 0 9px; border-radius: 999px; background-color: ${v.accent}; color: ${v.accentInk}; font-weight: 800; font-size: 0.84rem; }
.tv-steps-bar { display: flex; align-items: center; gap: 8px; margin-bottom: 18px; }
.tv-step-dot { flex: 1; height: 6px; border-radius: 99px; background-color: ${v.border}; transition: background-color 220ms ease; }
.tv-step-dot.is-active { background-color: ${v.accent}; }
.tv-step-pane[hidden] { display: none !important; }
.tv-scroll-progress { position: fixed; top: 0; left: 0; width: 0%; height: 3.5px; z-index: 999; background-image: linear-gradient(90deg, ${v.accent}, #a855f7, #ec4899); pointer-events: none; transition: width 70ms linear; }
.tv-copy-pill { display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px; border-radius: 999px; border: 1px dashed ${v.accent}; background-color: ${v.surface}; color: ${v.ink}; font-weight: 700; font-size: 0.88rem; cursor: pointer; transition: all 160ms ease; }
.tv-copy-pill:hover { background-color: ${v.accent}; color: ${v.accentInk}; }
.tv-theme-btn { display: inline-flex; align-items: center; justify-content: center; height: 36px; padding: 0 12px; border-radius: 999px; border: 1px solid ${v.border}; background-color: ${v.bg}; color: ${v.ink}; font-size: 0.82rem; font-weight: 700; cursor: pointer; }
html.tv-site-dark body { background-color: #0b0e17 !important; color: #f1f5f9 !important; }
html.tv-site-dark .tv-nav, html.tv-site-dark .tv-card, html.tv-site-dark .tv-cta-box, html.tv-site-dark .tv-quote-bar, html.tv-site-dark .tv-footer { background-color: #131826 !important; border-color: rgba(255,255,255,0.12) !important; color: #f1f5f9 !important; }
html.tv-site-dark .tv-h1, html.tv-site-dark .tv-h2, html.tv-site-dark .tv-card h3, html.tv-site-dark .tv-logo { color: #ffffff !important; }
html.tv-site-dark .tv-lead, html.tv-site-dark .tv-card p, html.tv-site-dark .tv-links a { color: #94a3b8 !important; }
@media (min-width: 961px) { .tv-hide-desktop { display: none !important; } }
@media (min-width: 661px) and (max-width: 960px) { .tv-hide-tablet { display: none !important; } }
@media (max-width: 660px) { .tv-hide-mobile { display: none !important; } }
@media (max-width: 820px) {
  .tv-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .tv-bento { grid-template-columns: 1fr; }
  .tv-bento-wide { grid-column: span 1; }
  .tv-sticky-grid { grid-template-columns: 1fr; }
  .tv-sticky-pin { position: static; }
}
@media (max-width: 660px) {
  .tv-hero-split, .tv-grid-4, .tv-grid-3, .tv-grid-2, .tv-grid-sidebar, .tv-countdown { grid-template-columns: 1fr; }
  .tv-slider-cmp { height: 270px; }
  .tv-h1 { font-size: 1.95rem; }
  .tv-hero, .tv-cover-hero { padding-top: 38px; padding-bottom: 34px; }
  .tv-sec { padding-top: 30px; padding-bottom: 30px; }
}`;
}

export const PREMIUM_POLISH_PRESETS = [
  {
    id: 'apple-glass',
    name: 'Apple Glass & Squircle',
    badge: 'ÖNERİLEN · MODERN',
    desc: '22px yumuşak kavisli kartlar, bulanık cam yapışkan üst menü, derin gölgeler ve kaydırdıkça canlanan scroll hareketi.',
    palette: { name: 'Apple Glass & Kobalt', accent: '#2563eb', surfaceMode: 'light', radius: '22px', fontStyle: 'sans' },
    glassNav: true,
    scrollReveal: true,
  },
  {
    id: 'linear-obsidian',
    name: 'Linear Obsidian Dark',
    badge: 'KOYU · TEKNOLOJİ',
    desc: 'Derin mat grafit yüzey, keskin ışık yansımalı kart kenarları, parlak kobalt vurgu ve akıcı hareketler.',
    palette: { name: 'Linear Obsidian', accent: '#4f73ff', surfaceMode: 'dark', radius: '18px', fontStyle: 'sans' },
    glassNav: true,
    scrollReveal: true,
  },
  {
    id: 'warm-luxury',
    name: 'Warm Organic Luxury',
    badge: 'KREM · BUTİK & MİMARİ',
    desc: 'Sıcak keten arka plan, kiremit-bronz aksan, yumuşak yuvarlak hatlar ve ferah tipografi.',
    palette: { name: 'Warm Organic Luxury', accent: '#c84b24', surfaceMode: 'warm', radius: '20px', fontStyle: 'serif' },
    glassNav: true,
    scrollReveal: true,
  },
  {
    id: 'swiss-editorial',
    name: 'Swiss Editorial Sharp',
    badge: 'DERGİ · KURUMSAL',
    desc: 'Keskin 6px İsviçre ızgara hatları, yüksek kontrast ve zamansız editoryal tipografi.',
    palette: { name: 'Swiss Editorial', accent: '#111111', surfaceMode: 'light', radius: '6px', fontStyle: 'serif' },
    glassNav: false,
    scrollReveal: true,
  },
];

export const EXTRA_PAGE_STARTERS = [
  {
    id: 'hakkimizda',
    title: 'Hakkımızda',
    filename: 'hakkimizda.html',
    html: `<header class="tv-nav"><div class="tv-wrap tv-nav-in"><a class="tv-logo" href="index.html">MARKA</a><nav class="tv-links"><a href="index.html">Ana Sayfa</a><a href="hakkimizda.html">Hakkımızda</a><a href="iletisim.html" class="tv-btn">İletişim</a></nav></div></header>
<section class="tv-hero"><div class="tv-wrap tv-hero-split"><div><span class="tv-eyebrow">HİKÂYEMİZ</span><h1 class="tv-h1">İşimizi ölçülebilir kalite ve sadelikle kuruyoruz.</h1><p class="tv-lead">Buraya markanızın kuruluş hikâyesini, değerlerini ve ekibinizi tanıtacak 2-3 cümle yazabilirsiniz.</p><a href="iletisim.html" class="tv-btn">Bizimle Tanışın →</a></div><div><img class="tv-photo" src="assets/images/templates/agency-studio.webp" alt="Stüdyo çalışma ortamı"></div></div></section>
<section class="tv-sec"><div class="tv-wrap tv-grid-3"><div class="tv-card"><div class="tv-price" style="margin:0;">6+ Yıl</div><p>Sektör tecrübesi</p></div><div class="tv-card"><div class="tv-price" style="margin:0;">140+</div><p>Mutlu müşteri &amp; teslim</p></div><div class="tv-card"><div class="tv-price" style="margin:0;">%99</div><p>Memnuniyet skoru</p></div></div></section>
<footer class="tv-footer"><div class="tv-wrap tv-nav-in"><span>© 2026 Markanız</span><a href="index.html">Ana Sayfaya Dön ↑</a></div></footer>`,
  },
  {
    id: 'iletisim',
    title: 'İletişim',
    filename: 'iletisim.html',
    html: `<header class="tv-nav"><div class="tv-wrap tv-nav-in"><a class="tv-logo" href="index.html">MARKA</a><nav class="tv-links"><a href="index.html">Ana Sayfa</a><a href="hakkimizda.html">Hakkımızda</a><a href="iletisim.html" class="tv-btn">İletişim</a></nav></div></header>
<section class="tv-hero"><div class="tv-wrap tv-grid-2"><div><span class="tv-eyebrow">BİZE ULAŞIN</span><h1 class="tv-h1">Projenizi konuşalım.</h1><p class="tv-lead">E-posta, WhatsApp veya form üzerinden yazın; aynı gün içinde dönüş yapalım.</p><div class="tv-actions"><a href="mailto:merhaba@sitem.com" class="tv-btn">E-posta Gönder</a><a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn-ghost">WhatsApp'tan Yaz</a></div></div><div class="tv-card"><h3>Hızlı Mesaj Formu</h3><form onsubmit="event.preventDefault();alert('Mesajınız alındı!');"><input class="tv-input" type="text" placeholder="Adınız Soyadınız" required><input class="tv-input" type="email" placeholder="E-posta Adresiniz" required><textarea class="tv-input" rows="4" placeholder="Kısa mesajınız..."></textarea><button type="submit" class="tv-btn" style="width:100%;">Gönder →</button></form></div></div></section>
<footer class="tv-footer"><div class="tv-wrap tv-nav-in"><span>© 2026 Markanız</span><a href="index.html">Ana Sayfa</a></div></footer>`,
  },
  {
    id: 'hizmetler',
    title: 'Hizmetler',
    filename: 'hizmetler.html',
    html: `<header class="tv-nav"><div class="tv-wrap tv-nav-in"><a class="tv-logo" href="index.html">MARKA</a><nav class="tv-links"><a href="index.html">Ana Sayfa</a><a href="hizmetler.html">Hizmetler</a><a href="iletisim.html" class="tv-btn">Teklif Al</a></nav></div></header>
<section class="tv-hero"><div class="tv-wrap"><span class="tv-eyebrow">UZMANLIK ALANLARI</span><h1 class="tv-h1">İhtiyacınıza göre şekillenen hizmet paketleri.</h1><p class="tv-lead">Her adımı şeffaf, hızlı ve sonuç odaklı çözümler.</p></div></section>
<section class="tv-sec"><div class="tv-wrap tv-grid-3"><div class="tv-card"><h3>Paket 01 · Başlangıç</h3><div class="tv-price">₺4.500</div><p>Hızlı kurulum ve temel danışmanlık.</p><a href="iletisim.html" class="tv-btn-ghost" style="margin-top:14px;">Detay Al</a></div><div class="tv-card" style="border-color:var(--tv-accent);"><h3>Paket 02 · Profesyonel</h3><div class="tv-price">₺9.900</div><p>Tam kapsamlı tasarım, uygulama ve destek.</p><a href="iletisim.html" class="tv-btn" style="margin-top:14px;">Hemen Başla</a></div><div class="tv-card"><h3>Paket 03 · Kurumsal</h3><div class="tv-price">Özel</div><p>Büyük ekipler için özel yol haritası.</p><a href="iletisim.html" class="tv-btn-ghost" style="margin-top:14px;">Görüşme Planla</a></div></div></section>
<footer class="tv-footer"><div class="tv-wrap tv-nav-in"><span>© 2026 Markanız</span><a href="index.html">Ana Sayfa</a></div></footer>`,
  },
  {
    id: 'bos-sayfa',
    title: 'Yeni Sayfa',
    filename: 'yeni-sayfa.html',
    html: `<header class="tv-nav"><div class="tv-wrap tv-nav-in"><a class="tv-logo" href="index.html">MARKA</a><nav class="tv-links"><a href="index.html">Ana Sayfa</a><a href="iletisim.html" class="tv-btn">İletişim</a></nav></div></header>
<section class="tv-hero"><div class="tv-wrap"><span class="tv-eyebrow">YENİ SAYFA</span><h1 class="tv-h1">Bu sayfayı dilediğiniz gibi şekillendirin.</h1><p class="tv-lead">Soldaki Bölümler listesinden yeni kartlar, fotoğraflar veya formlar ekleyebilirsiniz.</p><a href="index.html" class="tv-btn">Ana Sayfaya Dön</a></div></section>`,
  },
];

export const VISUAL_TEMPLATES = [
  {
    id: 'ajans-portfoy',
    name: 'Modern Ajans & Yazılım Stüdyosu',
    tag: 'Kurumsal / Ajans',
    desc: 'Stüdyo kapak fotoğraflı giriş, 3 hizmet kartı, görselli proje vitrini ve teklif CTA.',
    defaultRemix: 'swiss-paper',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">ATÖLYE NORD</a>
    <nav class="tv-links">
      <a href="#hizmetler">Hizmetler</a>
      <a href="#projeler">Projeler</a>
      <a href="#iletisim" class="tv-btn">Teklif Al</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">İSTANBUL · BAĞIMSIZ TASARIM STÜDYOSU</span>
      <h1 class="tv-h1">Markanız için kalıcı, hızlı ve ölçülebilir web deneyimleri tasarlıyoruz.</h1>
      <p class="tv-lead">Herhangi bir metne veya fotoğrafa tıklayıp sağdaki Kolay Düzenle panelinden anında değiştirin. Üstteki Serbest Sürükle ile öğeleri dilediğiniz yere taşıyın.</p>
      <div class="tv-actions">
        <a href="#iletisim" class="tv-btn">Proje Başlat →</a>
        <a href="#projeler" class="tv-btn-ghost">İşlerimizi İncele</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/agency-studio.webp" alt="Modern tasarım stüdyosu çalışma masası">
    </div>
  </div>
</section>

<section class="tv-sec" id="hizmetler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Neler Yapıyoruz?</h2>
    <p class="tv-lead">Karmaşadan uzak, net ve dönüşüm odaklı dijital ürünler.</p>
    <div class="tv-grid-3">
      <div class="tv-card">
        <h3>01 · Marka &amp; Arayüz Tasarımı</h3>
        <p>Kullanıcı araştırmasına dayalı, her ekranda kusursuz çalışan modern tasarım sistemleri.</p>
      </div>
      <div class="tv-card">
        <h3>02 · Hızlı Web Geliştirme</h3>
        <p>Temiz HTML, CSS ve JavaScript mimarisiyle 100/100 performans ve Google SEO uyumu.</p>
      </div>
      <div class="tv-card">
        <h3>03 · Ürün &amp; Dönüşüm Analizi</h3>
        <p>Gerçek verilerle açılış sayfalarınızı hızlandırıyor, müşteri dönüşümünü artırıyoruz.</p>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="projeler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Seçilmiş Projeler</h2>
    <div class="tv-grid-2">
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/workspace-laptop.webp" alt="Vega Ödeme Paneli ekran önizlemesi">
        <span class="tv-eyebrow">FİNTECH · WEB UYGULAMASI</span>
        <h3>Vega Ödeme Paneli</h3>
        <p>KOBİ'ler için anlık nakit akışı ve fatura takibi sunan sade masaüstü/mobil arayüz.</p>
      </div>
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/editorial-grid.webp" alt="Kuzey Mimarlık Ofisi portföy vitrini">
        <span class="tv-eyebrow">MİMARLIK · KURUMSAL SİTE</span>
        <h3>Kuzey Mimarlık Ofisi</h3>
        <p>Minimalist ızgara düzeni ve yüksek çözünürlüklü proje arşivine sahip portföy sitesi.</p>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="iletisim">
  <div class="tv-wrap">
    <div class="tv-cta-box">
      <h2 class="tv-h2">Birlikte harika bir proje üretelim</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Kısa bir mesaj bırakın, 24 saat içinde dönüş yapalım.</p>
      <a href="mailto:merhaba@atolyenord.com" class="tv-btn">merhaba@atolyenord.com →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Atölye Nord · Tüm hakları saklıdır.</span>
    <span>TUVAL ile kodsuz tasarlandı</span>
  </div>
</footer>`,
  },
  {
    id: 'kisisel-cv',
    name: 'Kişisel CV & Portföy (Fotoğraflı Pro)',
    tag: 'CV / Portföy',
    desc: 'Büyük portre fotoğrafı, yetenek çubukları, deneyim geçmişi, görselli projeler ve doğrudan iletişim.',
    defaultRemix: 'nordic-forest',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">EMRE YILMAZ</a>
    <nav class="tv-links">
      <a href="#yetenekler">Yetenekler</a>
      <a href="#deneyim">Deneyim</a>
      <a href="#projeler">Projeler</a>
      <a href="mailto:emre@ornek.com" class="tv-btn">İletişime Geç</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">● YENİ FIRSATLARA AÇIK · İSTANBUL / UZAKTAN</span>
      <h1 class="tv-h1">Merhaba, ben Emre — Ürün Tasarımcısı &amp; Frontend Geliştirici.</h1>
      <p class="tv-lead">6 yıldır SaaS girişimleri ve teknoloji markaları için hızlı, erişilebilir ve yüksek dönüşümlü web arayüzleri geliştiriyorum. Sağdaki fotoğrafa tıklayıp kendi portrenizi tek tıkla yükleyebilirsiniz.</p>
      <div class="tv-actions">
        <a href="mailto:emre@ornek.com" class="tv-btn">E-posta Gönder →</a>
        <a href="https://linkedin.com" target="_blank" rel="noopener" class="tv-btn-ghost">LinkedIn Profilim</a>
        <a href="https://github.com" target="_blank" rel="noopener" class="tv-btn-ghost">GitHub</a>
      </div>
      <div class="tv-chip-row">
        <span class="tv-chip">React &amp; TypeScript</span>
        <span class="tv-chip">Figma UI/UX</span>
        <span class="tv-chip">Design Systems</span>
        <span class="tv-chip">SEO &amp; Performans</span>
      </div>
    </div>
    <div style="text-align:center;">
      <img class="tv-avatar-lg" src="assets/images/templates/cv-portrait.webp" alt="Emre Yılmaz profil portre fotoğrafı">
      <p style="margin-top:10px;font-size:0.82rem;color:var(--tv-muted);">Fotoğrafa tıklayıp sağ panelden kendi portrenizi yükleyebilirsiniz</p>
    </div>
  </div>
</section>

<section class="tv-sec" id="yetenekler">
  <div class="tv-wrap tv-grid-2">
    <div class="tv-card">
      <h2 class="tv-h2" style="font-size:1.3rem;">Teknik Yetkinlikler</h2>
      <div class="tv-skill-item">
        <div class="tv-skill-head"><span>HTML5 / Modern CSS / Tailwind</span><span>%96</span></div>
        <div class="tv-skill-track"><div class="tv-skill-fill" style="width:96%;"></div></div>
      </div>
      <div class="tv-skill-item">
        <div class="tv-skill-head"><span>JavaScript (ES2024) &amp; React</span><span>%92</span></div>
        <div class="tv-skill-track"><div class="tv-skill-fill" style="width:92%;"></div></div>
      </div>
      <div class="tv-skill-item">
        <div class="tv-skill-head"><span>Figma Arayüz &amp; Prototipleme</span><span>%90</span></div>
        <div class="tv-skill-track"><div class="tv-skill-fill" style="width:90%;"></div></div>
      </div>
      <div class="tv-skill-item" style="margin-bottom:0;">
        <div class="tv-skill-head"><span>Node.js &amp; REST API Entegrasyonu</span><span>%84</span></div>
        <div class="tv-skill-track"><div class="tv-skill-fill" style="width:84%;"></div></div>
      </div>
    </div>
    <div class="tv-card" id="deneyim">
      <h2 class="tv-h2" style="font-size:1.3rem;">İş Deneyimi &amp; Eğitim</h2>
      <div style="margin-bottom:14px;">
        <strong>Kıdemli Frontend Geliştirici · Nova Labs</strong>
        <p>2023 – Günümüz · Tasarım sistemi ve 40+ bileşen kütüphanesi liderliği.</p>
      </div>
      <div style="margin-bottom:14px;">
        <strong>Arayüz Geliştirici · Dijital Stüdyo</strong>
        <p>2020 – 2023 · 25+ kurumsal web sitesi ve e-ticaret hız optimizasyonu.</p>
      </div>
      <div>
        <strong>Bilgisayar Mühendisliği · İTÜ</strong>
        <p>2016 – 2020 · Lisans Derecesi (Onur Öğrencisi).</p>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="projeler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Öne Çıkan Çalışmalarım</h2>
    <div class="tv-grid-2">
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/workspace-laptop.webp" alt="Finans Analitik Paneli proje görseli">
        <h3>FinPulse SaaS Dashboard</h3>
        <p>Gerçek zamanlı gelir takibi ve karanlık mod desteğiyle %42 daha hızlı kullanıcı akışı.</p>
      </div>
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/boutique-product.webp" alt="Minimal e-ticaret tasarım görseli">
        <h3>Sade Seramik E-Ticaret</h3>
        <p>Mobil dönüşüm oranını %31 artıran yalın ürün vitrini ve tek sayfa sepet deneyimi.</p>
      </div>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Emre Yılmaz · Kişisel CV &amp; Portföy</span>
    <span><a href="mailto:emre@ornek.com">emre@ornek.com</a></span>
  </div>
</footer>`,
  },
  {
    id: 'kafe-restoran',
    name: 'Zanaat Kafe & Restoran',
    tag: 'Yeme-İçme',
    desc: 'Gerçek kahve fotoğrafı, fiyatlı menü kartları, çalışma saatleri ve masa rezervasyonu.',
    defaultRemix: 'warm-terracotta',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">KAVURMA &amp; FIRIN</a>
    <nav class="tv-links">
      <a href="#menu">Menü</a>
      <a href="#saatler">Saatler &amp; Adres</a>
      <a href="#rezervasyon" class="tv-btn">Masa Ayırt</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">KADIKÖY · NİTELİKLİ KAHVE &amp; EKŞİ MAYA</span>
      <h1 class="tv-h1">Her sabah taze kavrulan çekirdekler, taş fırından sıcak kruvasanlar.</h1>
      <p class="tv-lead">Günün her saati sakin çalışma masaları, nitelikli filtre demlemeler ve artizan lezzetler sizi bekliyor.</p>
      <div class="tv-actions">
        <a href="#menu" class="tv-btn">Menüyü Gör →</a>
        <a href="#saatler" class="tv-btn-ghost">Yol Tarifi Al</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/cafe-artisan.webp" alt="Özel demleme latte ve taze kruvasan">
    </div>
  </div>
</section>

<section class="tv-sec" id="menu">
  <div class="tv-wrap">
    <h2 class="tv-h2">Öne Çıkan Menü</h2>
    <div class="tv-grid-3">
      <div class="tv-card">
        <h3>V60 Demleme Kahve</h3>
        <div class="tv-price">145 ₺</div>
        <p>Etiyopya Yirgacheffe çekirdeklerinden el yapımı filtre demleme.</p>
      </div>
      <div class="tv-card">
        <h3>Ekşi Maya Kruvasan</h3>
        <div class="tv-price">120 ₺</div>
        <p>Tereyağlı, 48 saat soğuk fermantasyonla her sabah 07:30'da fırından.</p>
      </div>
      <div class="tv-card">
        <h3>Soğuk Cortado</h3>
        <div class="tv-price">135 ₺</div>
        <p>Çift shot espresso ve kadifemsi soğuk süt dengesi.</p>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="saatler">
  <div class="tv-wrap tv-grid-2">
    <div class="tv-card">
      <h3>Çalışma Saatleri</h3>
      <p>Hafta içi: 07:30 – 22:00<br>Cumartesi &amp; Pazar: 08:30 – 23:00</p>
    </div>
    <div class="tv-card" id="rezervasyon">
      <h3>Adres &amp; Rezervasyon</h3>
      <p>Caferağa Mah. Moda Cad. No: 42, Kadıköy / İstanbul</p>
      <a href="tel:+902160000000" class="tv-btn" style="margin-top:14px;">Hemen Ara: 0216 000 00 00</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Kavurma &amp; Fırın · Kadıköy</span>
    <span>Instagram · Google Haritalar</span>
  </div>
</footer>`,
  },
  {
    id: 'saas-urun',
    name: 'SaaS Ürün & Uygulama Lansmanı',
    tag: 'Yazılım / SaaS',
    desc: 'Ürün önizleme görseli, başarı metrikleri, 3 paketli fiyat tablosu ve SSS akordeon.',
    defaultRemix: 'matte-graphite',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">METRİK.IO</a>
    <nav class="tv-links">
      <a href="#ozellikler">Özellikler</a>
      <a href="#fiyatlar">Fiyatlar</a>
      <a href="#sss">SSS</a>
      <a href="#fiyatlar" class="tv-btn">Ücretsiz Dene</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">v3.2 YAYINDA · ÇEREZSİZ ANALİTİK</span>
      <h1 class="tv-h1">Ekibinizin tüm büyüme verileri tek bir hızlı panelde.</h1>
      <p class="tv-lead">KVKK uyumlu, sıfır yavaşlama yapan ve 2 dakikada kurulan gerçek zamanlı ürün analitiği.</p>
      <div class="tv-actions">
        <a href="#fiyatlar" class="tv-btn">14 Gün Ücretsiz Başla →</a>
        <a href="#ozellikler" class="tv-btn-ghost">Özellikleri Gör</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/workspace-laptop.webp" alt="Metrik.io ürün paneli görünümü">
    </div>
  </div>
</section>

<section class="tv-sec" id="ozellikler">
  <div class="tv-wrap tv-grid-3">
    <div class="tv-card"><h3>⚡ 1.4 KB Betik</h3><p>Sayfa hız skorunuzu düşürmeden tüm olayları anlık yakalar.</p></div>
    <div class="tv-card"><h3>🔒 Çerezsiz Gizlilik</h3><p>Kullanıcı izni banner'ına gerek kalmadan KVKK/GDPR tam uyumlu.</p></div>
    <div class="tv-card"><h3>📊 Otomatik Rapor</h3><p>Her Pazartesi sabahı ekip özetiniz e-posta ve Slack'te.</p></div>
  </div>
</section>

<section class="tv-sec" id="fiyatlar">
  <div class="tv-wrap">
    <h2 class="tv-h2">Şeffaf Fiyatlandırma</h2>
    <div class="tv-grid-3">
      <div class="tv-card">
        <h3>Başlangıç</h3>
        <div class="tv-price">₺0</div>
        <ul class="tv-list"><li>Aylık 10.000 görüntüleme</li><li>1 web sitesi</li><li>Canlı raporlama</li></ul>
        <a href="mailto:satis@metrik.io" class="tv-btn-ghost">Ücretsiz Başla</a>
      </div>
      <div class="tv-card" style="border-color:var(--tv-accent);">
        <h3>Büyüme (Popüler)</h3>
        <div class="tv-price">₺490/ay</div>
        <ul class="tv-list"><li>Aylık 250.000 görüntüleme</li><li>Sınırsız ekip üyesi</li><li>Özel dönüşüm hunisi</li></ul>
        <a href="mailto:satis@metrik.io" class="tv-btn">Hemen Seç →</a>
      </div>
      <div class="tv-card">
        <h3>Kurumsal</h3>
        <div class="tv-price">Özel</div>
        <ul class="tv-list"><li>Sınırsız trafik</li><li>Özel sunucu &amp; SLA</li><li>7/24 mühendis desteği</li></ul>
        <a href="mailto:satis@metrik.io" class="tv-btn-ghost">Teklif İste</a>
      </div>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Metrik.io · Tüm hakları saklıdır.</span>
    <span>Gizlilik · Durum · Dokümantasyon</span>
  </div>
</footer>`,
  },
  {
    id: 'butik-magaza',
    name: 'Butik Mağaza & Ürün Vitrini',
    tag: 'E-Ticaret / Vitrin',
    desc: 'Editorial ürün fotoğrafı, fiyatlı ürün kartları ve tek tık WhatsApp / Sipariş butonları.',
    defaultRemix: 'bauhaus-ochre',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">TOPRAK SERAMİK</a>
    <nav class="tv-links">
      <a href="#koleksiyon">Koleksiyon</a>
      <a href="#kargo">Kargo &amp; İade</a>
      <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp Sipariş</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">EL YAPIMI · SINIRLI KOLEKSİYON</span>
      <h1 class="tv-h1">Doğal taş dokulu, her biri tek ve zamansız sofra seramikleri.</h1>
      <p class="tv-lead">Atölyemizde 1240°C'de pişirilen el yapımı vazolar, fincanlar ve doğal bakım şişeleri.</p>
      <div class="tv-actions">
        <a href="#koleksiyon" class="tv-btn">Koleksiyonu Keşfet →</a>
        <a href="#kargo" class="tv-btn-ghost">Atölyemiz</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/boutique-product.webp" alt="El yapımı seramik vazo ve amber şişe">
    </div>
  </div>
</section>

<section class="tv-sec" id="koleksiyon">
  <div class="tv-wrap">
    <h2 class="tv-h2">Öne Çıkan Ürünler</h2>
    <div class="tv-grid-3">
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/boutique-product.webp" alt="Kireçtaşı Mat Vazo">
        <h3>Kireçtaşı Mat Vazo</h3>
        <div class="tv-price">890 ₺</div>
        <p>22 cm yükseklik, su geçirmez iç sır kaplama.</p>
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn" style="margin-top:14px;">Sipariş Ver →</a>
      </div>
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/cafe-artisan.webp" alt="Benekli Espresso Fincanı">
        <h3>Benekli Fincan Seti</h3>
        <div class="tv-price">640 ₺</div>
        <p>2'li el yapımı fincan, bulaşık makinesine uygun.</p>
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn-ghost" style="margin-top:14px;">Sipariş Ver →</a>
      </div>
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/editorial-grid.webp" alt="Doğal Keten Masa Örtüsü">
        <h3>Ham Keten Runner</h3>
        <div class="tv-price">780 ₺</div>
        <p>%100 yerli keten, 45×160 cm doğal taş rengi.</p>
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn-ghost" style="margin-top:14px;">Sipariş Ver →</a>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="kargo">
  <div class="tv-wrap tv-grid-3">
    <div class="tv-card"><h3>📦 Kırılmaz Paketleme</h3><p>Özel korumalı kutu ile Türkiye'nin her yerine güvenli teslimat.</p></div>
    <div class="tv-card"><h3>🚚 24 Saatte Kargo</h3><p>Stoktaki ürünlerde ertesi iş günü kargoya teslim.</p></div>
    <div class="tv-card"><h3>↺ 14 Gün Kolay İade</h3><p>Koşulsuz değişim ve iade güvencesi.</p></div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Toprak Seramik Atölyesi</span>
    <span>Instagram · WhatsApp · Kargo Bilgisi</span>
  </div>
</footer>`,
  },
  {
    id: 'link-in-bio',
    name: 'Link-in-Bio & İçerik Üreticisi',
    tag: 'Sosyal / Profil',
    desc: 'Yuvarlak portre fotoğrafı, sosyal link kartları ve reklamsız kişisel profil merkezi.',
    defaultRemix: 'midnight-brass',
    html: `<section class="tv-hero">
  <div class="tv-wrap" style="max-width:560px;text-align:center;">
    <img class="tv-avatar" src="assets/images/templates/cv-portrait.webp" alt="Profil fotoğrafı" style="margin:0 auto 16px;">
    <span class="tv-eyebrow">@DENİZKAYA · TASARIM &amp; TEKNOLOJİ</span>
    <h1 class="tv-h1" style="font-size:2rem;">Deniz Kaya</h1>
    <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Haftalık tasarım rehberleri, YouTube videoları, dijital şablonlar ve birebir danışmanlık bağlantılarım.</p>

    <div style="display:flex;flex-direction:column;gap:12px;margin-top:24px;">
      <a href="https://youtube.com" target="_blank" rel="noopener" class="tv-btn" style="width:100%;">▶ YouTube Kanalım — Yeni Video Yayında</a>
      <a href="https://web.haking.tr/" target="_blank" rel="noopener" class="tv-btn-ghost" style="width:100%;">🎨 Ücretsiz Web Şablonlarım</a>
      <a href="https://instagram.com" target="_blank" rel="noopener" class="tv-btn-ghost" style="width:100%;">📷 Instagram · Günlük Tasarım Notları</a>
      <a href="https://linkedin.com" target="_blank" rel="noopener" class="tv-btn-ghost" style="width:100%;">💼 LinkedIn · İş Birliği &amp; Danışmanlık</a>
      <a href="mailto:merhaba@denizkaya.com" class="tv-btn-ghost" style="width:100%;">✉ E-posta: merhaba@denizkaya.com</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap" style="text-align:center;">
    <span>© 2026 Deniz Kaya · Reklamsız profil sayfası (TUVAL)</span>
  </div>
</footer>`,
  },
  {
    id: 'klinik-danismanlik',
    name: 'Klinik, Doktor & Uzman Randevu',
    tag: 'Sağlık / Danışmanlık',
    desc: 'Uzman doktor, psikolog, diyetisyen ve avukatlar için güven veren randevu & hizmet sitesi.',
    defaultRemix: 'mediterranean-olive',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">UZM. DR. SELİN ARSLAN</a>
    <nav class="tv-links">
      <a href="#uzmanlik">Uzmanlıklar</a>
      <a href="#sss">Sık Sorulanlar</a>
      <a href="#randevu" class="tv-btn">Randevu Al</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">NİŞANTAŞI KLİNİK · YÜZ YÜZE &amp; ONLİNE</span>
      <h1 class="tv-h1">Bilimsel yaklaşım, kişiye özel tedavi ve sakin bir klinik deneyimi.</h1>
      <p class="tv-lead">12 yıllık klinik tecrübemizle modern tanı yöntemlerini şeffaf iletişimle birleştiriyoruz. İlk ön görüşme ve randevu için doğrudan ulaşın.</p>
      <div class="tv-actions">
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp Randevu →</a>
        <a href="tel:+902120000000" class="tv-btn-ghost">0212 000 00 00</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/clinic-wellness.webp" alt="Modern klinik çalışma ve danışmanlık ortamı">
    </div>
  </div>
</section>

<section class="tv-sec" id="uzmanlik">
  <div class="tv-wrap">
    <h2 class="tv-h2">Hizmet &amp; Uzmanlık Alanları</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><h3>Bireysel Değerlendirme</h3><p>Kapsamlı ilk muayene ve kişiye özel takip planı oluşturma.</p></div>
      <div class="tv-card"><h3>Online Danışmanlık</h3><p>Yurt içi ve yurt dışından görüntülü görüşme ile düzenli takip.</p></div>
      <div class="tv-card"><h3>Koruyucu Programlar</h3><p>Sürdürülebilir yaşam alışkanlıkları ve dönemsel kontroller.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="sss">
  <div class="tv-wrap">
    <h2 class="tv-h2">Danışanların En Çok Sordukları</h2>
    <div class="tv-grid-2">
      <details class="tv-card" open><summary style="font-weight:700;cursor:pointer;">İlk görüşme ne kadar sürer?</summary><p style="margin-top:8px;">İlk değerlendirme ortalama 45–50 dakika sürer ve detaylı yol haritası paylaşılır.</p></details>
      <details class="tv-card"><summary style="font-weight:700;cursor:pointer;">Online randevu alabilir miyim?</summary><p style="margin-top:8px;">Evet, WhatsApp veya telefon üzerinden uygun gün ve saati 1 dakikada netleştirebilirsiniz.</p></details>
    </div>
  </div>
</section>

<section class="tv-sec" id="randevu">
  <div class="tv-wrap">
    <div class="tv-cta-box">
      <h2 class="tv-h2">Randevunuzu Hemen Oluşturun</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Hafta içi 09:00 – 18:30 · Cumartesi 10:00 – 15:00</p>
      <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp ile Randevu Al →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Uzm. Dr. Selin Arslan Kliniği</span>
    <span>Nişantaşı, İstanbul</span>
  </div>
</footer>`,
  },
  {
    id: 'mimarlik-emlak',
    name: 'Mimarlık & Emlak Portföyü',
    tag: 'Mimarlık / Gayrimenkul',
    desc: 'Büyük mimari görseller, proje metrekare kartları ve keşif/danışmanlık talep formu.',
    defaultRemix: 'monochrome-ink',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">FORM MİMARLIK</a>
    <nav class="tv-links">
      <a href="#projeler">Projeler</a>
      <a href="#surec">Süreç</a>
      <a href="#iletisim" class="tv-btn">Keşif Talep Et</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap">
    <span class="tv-eyebrow">MİMARİ TASARIM &amp; İÇ MEKÂN · İSTANBUL / BODRUM</span>
    <h1 class="tv-h1">Doğal ışık, yalın malzeme ve zamansız yaşam alanları.</h1>
    <p class="tv-lead">Konut, butik otel ve ticari mekânlar için konsept tasarımdan anahtar teslim uygulamaya uçtan uca mimarlık hizmeti.</p>
    <div style="margin-top:24px;">
      <img class="tv-photo" src="assets/images/templates/architecture-interior.webp" alt="Minimalist mimarlık stüdyosu ve iç mekân" style="max-height:420px;">
    </div>
  </div>
</section>

<section class="tv-sec" id="projeler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Tamamlanan Projeler</h2>
    <div class="tv-grid-2">
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/boutique-product.webp" alt="Urla Taş Ev iç mekân detayı">
        <h3>Urla Taş Ev · 280 m²</h3>
        <p>Doğal traverten, meşe doğrama ve pasif havalandırmalı çağdaş konut projesi.</p>
      </div>
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/cafe-artisan.webp" alt="Moda Konsept Kafe iç mimari">
        <h3>Moda Konsept Kafe · 145 m²</h3>
        <p>Ham ahşap tezgâh, akustik tavan ve sıcak gün ışığı odaklı ticari mekân tasarımı.</p>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="iletisim">
  <div class="tv-wrap" style="max-width:640px;">
    <div class="tv-card">
      <h2 class="tv-h2">Projeniz İçin Ön Görüşme</h2>
      <form onsubmit="event.preventDefault();alert('Talebiniz alındı!');">
        <input class="tv-input" type="text" placeholder="Adınız Soyadınız" required>
        <input class="tv-input" type="email" placeholder="E-posta veya Telefon" required>
        <textarea class="tv-input" rows="3" placeholder="Proje konumu, metrekare ve beklentiniz..."></textarea>
        <button type="submit" class="tv-btn" style="width:100%;">Keşif Talebi Gönder →</button>
      </form>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Form Mimarlık Ltd.</span>
    <span>İstanbul · Bodrum</span>
  </div>
</footer>`,
  },
  {
    id: 'etkinlik-lansman',
    name: 'Etkinlik, Konferans & Workshop',
    tag: 'Etkinlik / Zirve',
    desc: 'Konuşmacı portreleri, gün içi program akışı ve erken kayıt bilet kartları.',
    defaultRemix: 'studio-vermilion',
    html: `<header class="tv-nav">
      <div class="tv-wrap tv-nav-in">
        <a class="tv-logo" href="#ust">TASARIM ZİRVESİ '26</a>
        <nav class="tv-links">
          <a href="#program">Program</a>
          <a href="#konusmacilar">Konuşmacılar</a>
          <a href="#biletler" class="tv-btn">Bilet Al</a>
        </nav>
      </div>
</header>

  <section class="tv-hero" id="ust">
    <div class="tv-wrap tv-hero-split">
      <div>
        <span class="tv-eyebrow">14 KASIM 2026 · İSTANBUL KONGRE MERKEZİ</span>
        <h1 class="tv-h1">Türkiye'nin en kapsamlı web tasarım ve ürün mühendisliği buluşması.</h1>
        <p class="tv-lead">1 tam gün, 12 konuşmacı, 4 uygulamalı atölye ve 800+ geliştirici &amp; tasarımcı ile gerçek network.</p>
        <div class="tv-actions">
          <a href="#biletler" class="tv-btn">Erken Kayıt Bileti Al →</a>
          <a href="#program" class="tv-btn-ghost">Programı İncele</a>
        </div>
      </div>
      <div>
        <img class="tv-photo" src="assets/images/templates/team-creative.webp" alt="Tasarım Zirvesi sahne ve atölye görseli">
      </div>
    </div>
</section>

<section class="tv-sec" id="konusmacilar">
  <div class="tv-wrap">
    <h2 class="tv-h2">Öne Çıkan Konuşmacılar</h2>
    <div class="tv-grid-3">
      <div class="tv-card" style="text-align:center;">
        <img class="tv-avatar" src="assets/images/templates/cv-portrait.webp" alt="Konuşmacı portresi" style="margin:0 auto 12px;">
        <h3>Kerem Demir</h3>
        <p>Tasarım Sistemleri Lideri · "Ölçeklenebilir Arayüzler"</p>
      </div>
      <div class="tv-card" style="text-align:center;">
        <img class="tv-avatar" src="assets/images/templates/cv-portrait.webp" alt="Konuşmacı portresi" style="margin:0 auto 12px;">
        <h3>Mert Karahan</h3>
        <p>Baş Mühendis · "Sıfır Gecikmeli Web Performansı"</p>
      </div>
      <div class="tv-card" style="text-align:center;">
        <img class="tv-avatar" src="assets/images/templates/cv-portrait.webp" alt="Konuşmacı portresi" style="margin:0 auto 12px;">
        <h3>Caner Aydın</h3>
        <p>Kurucu · "Bağımsız Yazılım Ürünlerini Büyütmek"</p>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="program">
  <div class="tv-wrap tv-grid-2">
    <div class="tv-card"><h3>09:30 · Açılış &amp; Keynote</h3><p>2026'da modern web mimarisi ve yeni nesil araçlar.</p></div>
    <div class="tv-card"><h3>13:30 · Canlı Tasarım Atölyesi</h3><p>30 dakikada kodsuz prototipten canlı ürüne geçiş.</p></div>
  </div>
</section>

<section class="tv-sec" id="biletler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Bilet Seçenekleri</h2>
    <div class="tv-grid-2">
      <div class="tv-card"><h3>Öğrenci &amp; Erken Kayıt</h3><div class="tv-price">₺450</div><p>Tüm oturumlara giriş, kahve ikramı ve dijital sertifika.</p><a href="mailto:kayit@zirve.com" class="tv-btn-ghost" style="margin-top:14px;">Kayıt Ol</a></div>
      <div class="tv-card" style="border-color:var(--tv-accent);"><h3>Pro + Atölye Bileti</h3><div class="tv-price">₺950</div><p>Tüm oturumlar + uygulamalı atölyeler + konuşmacı yemeği.</p><a href="mailto:kayit@zirve.com" class="tv-btn" style="margin-top:14px;">Hemen Al →</a></div>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Tasarım Zirvesi</span>
    <span>Sponsorluk &amp; İletişim</span>
  </div>
</footer>`,
  },
{
  id: 'kurs-egitim',
    name: 'Online Kurs & Dijital Ürün',
      tag: 'Eğitim / Kurs',
        desc: 'Eğitmen portresi, müfredat akordeonu, öğrenci yorumları ve kayıt satış sayfası.',
          defaultRemix: 'artisan-espresso',
            html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">AKADEMİ PRO</a>
    <nav class="tv-links">
      <a href="#mufredat">Müfredat</a>
      <a href="#egitmen">Eğitmen</a>
      <a href="#kayit" class="tv-btn">Kursa Katıl</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">42 VİDEO DERS · ÖMÜR BOYU ERİŞİM</span>
      <h1 class="tv-h1">Sıfırdan Modern Web Tasarımı ve Freelance Gelir Rehberi.</h1>
      <p class="tv-lead">Gerçek müşteri projeleri üzerinden adım adım arayüz tasarımı, hızlı yayına alma ve portföy oluşturma eğitimi.</p>
      <div class="tv-actions">
        <a href="#kayit" class="tv-btn">Hemen Kayıt Ol (₺690) →</a>
        <a href="#mufredat" class="tv-btn-ghost">Müfredatı Gör</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/agency-studio.webp" alt="Online eğitim çalışma masası">
    </div>
  </div>
</section>

<section class="tv-sec" id="mufredat">
  <div class="tv-wrap">
    <h2 class="tv-h2">Eğitim Müfredatı</h2>
    <div style="display:flex;flex-direction:column;gap:10px;">
      <details class="tv-card" open><summary style="font-weight:700;cursor:pointer;">Bölüm 1: Renk Sistemleri, Tipografi ve Grid Mimarisi (8 Ders)</summary><p style="margin-top:8px;">AI şablon görünümünden uzak, özgün marka kimliği ve okunaklı düzen kurma temelleri.</p></details>
      <details class="tv-card"><summary style="font-weight:700;cursor:pointer;">Bölüm 2: Gerçek 3 Müşteri Projesi Uygulaması (18 Ders)</summary><p style="margin-top:8px;">Kafe, kişisel CV ve SaaS ürün sitelerini sıfırdan yayına alma.</p></details>
      <details class="tv-card"><summary style="font-weight:700;cursor:pointer;">Bölüm 3: Ücretsiz Hosting, Google SEO &amp; Müşteri Bulma (16 Ders)</summary><p style="margin-top:8px;">Cloudflare Pages, Search Console kurulumu ve fiyatlandırma stratejileri.</p></details>
    </div>
  </div>
</section>

<section class="tv-sec" id="egitmen">
  <div class="tv-wrap tv-grid-2" style="align-items:center;">
    <div style="text-align:center;">
      <img class="tv-avatar-lg" src="assets/images/templates/cv-portrait.webp" alt="Eğitmen portre fotoğrafı">
    </div>
    <div class="tv-card" id="kayit">
      <span class="tv-eyebrow">EĞİTMEN</span>
      <h3>Burak Yalçın · 10+ Yıl Ürün Tasarımı</h3>
      <p style="margin-bottom:14px;">3.500+ öğrencinin ilk web projesini yayınlamasına rehberlik ettim. Tek seferlik ödeme ile tüm güncellemelere ömür boyu erişirsin.</p>
      <div class="tv-price">₺690 <span style="font-size:0.85rem;color:var(--tv-muted);font-weight:500;">(Tek seferlik)</span></div>
      <a href="mailto:akademi@ornek.com" class="tv-btn" style="width:100%;text-align:center;">Eğitime Hemen Başla →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Akademi Pro · 14 Gün İade Garantisi</span>
    <span>Destek · SSS</span>
  </div>
</footer>`,
  },
  {
    id: 'hukuk-finans',
    name: 'Hukuk & Mali Müşavirlik',
    tag: 'Hukuk / Finans',
    desc: 'Kurumsal hukuk bürosu ve mali danışmanlık için güven odaklı yapı, uzmanlık alanları ve randevu.',
    defaultRemix: 'monochrome-ink',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">KARAHAN HUKUK &amp; DANIŞMANLIK</a>
    <nav class="tv-links">
      <a href="#alanlar">Uzmanlıklar</a>
      <a href="#ekip">Ortaklar</a>
      <a href="#iletisim" class="tv-btn">Randevu Talep Et</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">İSTANBUL · TİCARET, BİLİŞİM VE SÖZLEŞME HUKUKU</span>
      <h1 class="tv-h1">Şirketiniz için öngörülebilir hukuki koruma ve stratejik danışmanlık.</h1>
      <p class="tv-lead">18 yıllık kurumsal tecrübemizle teknoloji girişimleri, sanayi kuruluşları ve aile şirketlerine şeffaf, çözüm odaklı hukuk desteği sunuyoruz.</p>
      <div class="tv-actions">
        <a href="#iletisim" class="tv-btn">Ön Görüşme Planla →</a>
        <a href="#alanlar" class="tv-btn-ghost">Çalışma Alanları</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/agency-studio.webp" alt="Hukuk bürosu çalışma odası">
    </div>
  </div>
</section>

<section class="tv-sec" id="alanlar">
  <div class="tv-wrap">
    <h2 class="tv-h2">Başlıca Çalışma Alanlarımız</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><h3>Şirketler &amp; Ticaret Hukuku</h3><p>Kuruluş, pay sahipleri sözleşmeleri, yatırım turları ve ticari uyuşmazlık yönetimi.</p></div>
      <div class="tv-card"><h3>KVKK &amp; Bilişim Hukuku</h3><p>Veri uyum süreçleri, SaaS/yazılım lisans sözleşmeleri ve dijital fikri mülkiyet koruması.</p></div>
      <div class="tv-card"><h3>İş &amp; Vergi Danışmanlığı</h3><p>İş sözleşmeleri, arabuluculuk süreçleri ve kurumsal vergi yapılandırma danışmanlığı.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="ekip">
  <div class="tv-wrap tv-grid-2" style="align-items:center;">
    <div style="text-align:center;">
      <img class="tv-avatar-lg" src="assets/images/templates/cv-portrait.webp" alt="Kurucu ortak portresi">
    </div>
    <div class="tv-card">
      <span class="tv-eyebrow">KURUCU ORTAK</span>
      <h3>Av. Hakan Karahan, LL.M.</h3>
      <p style="margin-bottom:14px;">İstanbul Barosu'na kayıtlı; 250'den fazla ticari sözleşme ve şirket devralma sürecine liderlik etmiştir.</p>
      <div class="tv-chip-row">
        <span class="tv-chip">18+ Yıl Tecrübe</span>
        <span class="tv-chip">Türkçe &amp; İngilizce</span>
        <span class="tv-chip">Gizlilik Taahhüdü</span>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="iletisim">
  <div class="tv-wrap">
    <div class="tv-cta-box">
      <h2 class="tv-h2">Gizlilik içinde ilk değerlendirme görüşmesi</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Levent / İstanbul ofisimizde veya çevrim içi toplantı ile durumunuzu değerlendirelim.</p>
      <a href="mailto:danisma@karahanhukuk.com" class="tv-btn">danisma@karahanhukuk.com →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Karahan Hukuk &amp; Danışmanlık</span>
    <span>Levent, İstanbul · +90 212 000 00 00</span>
  </div>
</footer>`,
  },
  {
    id: 'spor-fitness',
    name: 'Spor Salonu & Kişisel Antrenör',
    tag: 'Spor / Fitness',
    desc: 'Butik spor stüdyosu veya kişisel antrenör için program kartları, üyelik paketleri ve deneme dersi.',
    defaultRemix: 'matte-graphite',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">FORGE ATHLETICS</a>
    <nav class="tv-links">
      <a href="#programlar">Programlar</a>
      <a href="#paketler">Üyelik</a>
      <a href="#deneme" class="tv-btn">Ücretsiz Deneme</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">KİŞİSEL ANTRENMAN &amp; FONKSİYONEL STÜDYO</span>
      <h1 class="tv-h1">Ölçülebilir güç, disiplinli program ve birebir koçluk.</h1>
      <p class="tv-lead">Kalabalık salonlarda vakit kaybetmeyin. Vücut analizi, kişiye özel antrenman takvimi ve haftalık beslenme takibiyle hedeflerinize net ulaşın.</p>
      <div class="tv-actions">
        <a href="#deneme" class="tv-btn">İlk Seansı Planla →</a>
        <a href="#paketler" class="tv-btn-ghost">Paketleri İncele</a>
      </div>
    </div>
    <div style="text-align:center;">
      <img class="tv-avatar-lg" src="assets/images/templates/cv-portrait.webp" alt="Baş antrenör portresi">
    </div>
  </div>
</section>

<section class="tv-sec" id="programlar">
  <div class="tv-wrap">
    <h2 class="tv-h2">Antrenman Programları</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><h3>Birebir PT Koçluğu</h3><p>Haftada 3 gün tam odaklanmış teknik form düzeltme ve aşamalı yüklenme programı.</p></div>
      <div class="tv-card"><h3>Yağ Yakımı &amp; Kondisyon</h3><p>8 haftalık metabolik güç, kardiyo dengesi ve sürdürülebilir makro rehberliği.</p></div>
      <div class="tv-card"><h3>Uzaktan Online Takip</h3><p>Haftalık video form kontrolü, uygulama içi antrenman günlüğü ve WhatsApp destek.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="paketler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Üyelik Paketleri</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><h3>Online Koçluk</h3><div class="tv-price">₺1.800/ay</div><ul class="tv-list"><li>Kişiye özel program</li><li>Haftalık check-in</li><li>Beslenme kılavuzu</li></ul><a href="#deneme" class="tv-btn-ghost" style="width:100%;text-align:center;">Başvur</a></div>
      <div class="tv-card" style="border-color:var(--tv-accent);"><h3>Stüdyo Birebir PT</h3><div class="tv-price">₺6.400/ay</div><ul class="tv-list"><li>12 birebir özel ders</li><li>Aylık InBody analizi</li><li>Öncelikli saat seçimi</li></ul><a href="#deneme" class="tv-btn" style="width:100%;text-align:center;">Hemen Başla →</a></div>
      <div class="tv-card"><h3>İkili Duo Paket</h3><div class="tv-price">₺4.900/kişi</div><ul class="tv-list"><li>Arkadaşınla ortak PT</li><li>12 ortak seans</li><li>Tam performans takibi</li></ul><a href="#deneme" class="tv-btn-ghost" style="width:100%;text-align:center;">Bilgi Al</a></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="deneme">
  <div class="tv-wrap">
    <div class="tv-cta-box">
      <h2 class="tv-h2">Ücretsiz tanışma &amp; vücut analizi seansı</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">WhatsApp üzerinden uygun gün ve saatinizi seçin, 45 dakikalık başlangıç değerlendirmenizi ayıralım.</p>
      <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp ile Randevu Al →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Forge Athletics Studio</span>
    <span>Hafta içi 07:00 – 22:00</span>
  </div>
</footer>`,
  },
  {
    id: 'fotograf-studyo',
    name: 'Fotoğrafçı & Video Prodüksiyon',
    tag: 'Fotoğraf / Video',
    desc: 'Ticari ürün, portre ve düğün fotoğrafçıları için geniş görsel vitrini ve çekim paketleri.',
    defaultRemix: 'artisan-espresso',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">KADRAJ STÜDYO</a>
    <nav class="tv-links">
      <a href="#galeri">Seçki</a>
      <a href="#paketler">Çekim Paketleri</a>
      <a href="#rezervasyon" class="tv-btn">Tarih Sor</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">ÜRÜN · MİMARİ · PORTRE PRODÜKSİYON</span>
      <h1 class="tv-h1">Markanızın hikâyesini zamansız karelerle anlatıyoruz.</h1>
      <p class="tv-lead">Doğal ışık kontrollü stüdyomuzda e-ticaret ürün çekimi, kurumsal portre, mekân fotoğrafçılığı ve 4K tanıtım filmi üretimi.</p>
      <div class="tv-actions">
        <a href="#rezervasyon" class="tv-btn">Çekim Teklifi Al →</a>
        <a href="#galeri" class="tv-btn-ghost">Son Çalışmalar</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/boutique-product.webp" alt="Stüdyo ürün çekimi örneği">
    </div>
  </div>
</section>

<section class="tv-sec" id="galeri">
  <div class="tv-wrap">
    <h2 class="tv-h2">Seçilmiş Prodüksiyonlar</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><img class="tv-card-img" src="assets/images/templates/boutique-product.webp" alt="Seramik ürün çekimi"><h3>Butik Ürün Kataloğu</h3><p>Doğal dokulu stilize e-ticaret lookbook serisi.</p></div>
      <div class="tv-card"><img class="tv-card-img" src="assets/images/templates/culinary-dining.webp" alt="Restoran ve gastronomi çekimi"><h3>Mekân &amp; Gastronomi</h3><p>Restoran ve oteller için atmosferik menü fotoğrafçılığı.</p></div>
      <div class="tv-card"><img class="tv-card-img" src="assets/images/templates/architecture-interior.webp" alt="Mimari iç mekân"><h3>Mimari &amp; Ofis</h3><p>İç mimarlık projeleri için geniş açı ve detay çekimi.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="paketler">
  <div class="tv-wrap tv-grid-2">
    <div class="tv-card"><h3>Yarım Gün Stüdyo Paketi</h3><div class="tv-price">₺8.500</div><p>25 rötuşlu yüksek çözünürlüklü kare, stil danışmanlığı ve 48 saatte dijital teslim.</p></div>
    <div class="tv-card" style="border-color:var(--tv-accent);"><h3>Tam Gün Marka Prodüksiyonu</h3><div class="tv-price">₺16.900</div><p>60+ fotoğraf, 3 adet dikey Reels/Shorts 4K video ve ticari kullanım lisansı.</p></div>
  </div>
</section>

<section class="tv-sec" id="rezervasyon">
  <div class="tv-wrap">
    <div class="tv-cta-box">
      <h2 class="tv-h2">Çekim tarihinizi birlikte planlayalım</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Kısa briefinizi gönderin, aynı gün detaylı çekim planı ve bütçe iletelim.</p>
      <a href="mailto:booking@kadrajstudyo.com" class="tv-btn">booking@kadrajstudyo.com →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Kadraj Stüdyo</span>
    <span>Karaköy, İstanbul</span>
  </div>
</footer>`,
  },
  {
    id: 'dis-klinigi',
    name: 'Diş Kliniği & Estetik Merkezi',
    tag: 'Sağlık / Diş',
    desc: 'Diş hekimleri ve estetik klinikleri için güven veren tedavi kartları, hekim profili ve randevu.',
    defaultRemix: 'ocean-slate',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">NORD DENTAL KLİNİK</a>
    <nav class="tv-links">
      <a href="#tedaviler">Tedaviler</a>
      <a href="#surec">Süreç</a>
      <a href="#randevu" class="tv-btn">Hızlı Randevu</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">DİJİTAL GÜLÜŞ TASARIMI · AĞRISIZ TEDAVİ</span>
      <h1 class="tv-h1">Sağlıklı ve doğal gülüşünüz için modern diş hekimliği.</h1>
      <p class="tv-lead">3 boyutlu ağız içi tarama, dijital implant planlaması ve sakin klinik atmosferiyle her randevuyu konforlu hale getiriyoruz.</p>
      <div class="tv-actions">
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp Randevu →</a>
        <a href="#tedaviler" class="tv-btn-ghost">Tedavi Seçenekleri</a>
      </div>
    </div>
    <div style="text-align:center;">
      <img class="tv-avatar-lg" src="assets/images/templates/cv-portrait.webp" alt="Başhekim portresi">
      <p style="margin-top:8px;font-size:0.82rem;color:var(--tv-muted);">Dt. Kerem Arslan · Estetik &amp; İmplantoloji</p>
    </div>
  </div>
</section>

<section class="tv-sec" id="tedaviler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Öne Çıkan Tedaviler</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><h3>İmplant &amp; Protez</h3><p>3D tomografi destekli, ömür boyu garantili titanyum implant uygulamaları.</p></div>
      <div class="tv-card"><h3>Zirkonyum &amp; Lamine</h3><p>Doğal ışık geçirgenliğine sahip, minimum aşındırmalı porselen gülüş tasarımı.</p></div>
      <div class="tv-card"><h3>Şeffaf Plak (Ortodonti)</h3><p>Telsiz, çıkarılabilir şeffaf plaklarla öngörülebilir diş hizalama tedavisi.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="surec">
  <div class="tv-wrap tv-grid-3">
    <div class="tv-card"><span class="tv-eyebrow">01</span><h3>Dijital Tarama</h3><p>Ölçü kaşığı olmadan 3 dakikada 3B ağız içi modelleme.</p></div>
    <div class="tv-card"><span class="tv-eyebrow">02</span><h3>Şeffaf Plan &amp; Bütçe</h3><p>Tedavi süresi ve net ücretlendirme sürprizsiz paylaşılır.</p></div>
    <div class="tv-card"><span class="tv-eyebrow">03</span><h3>Konforlu Uygulama</h3><p>Ağrısız lokal anestezi ve tedavi sonrası düzenli kontrol.</p></div>
  </div>
</section>

<section class="tv-sec" id="randevu">
  <div class="tv-wrap">
    <div class="tv-cta-box">
      <h2 class="tv-h2">İlk muayene ve dijital tarama için randevu alın</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Pazartesi – Cumartesi 09:30 – 19:30 · Bağdat Caddesi, İstanbul</p>
      <a href="tel:+902160000000" class="tv-btn">+90 216 000 00 00 →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Nord Dental Klinik</span>
    <span>Sağlık Bakanlığı Ruhsatlı Klinik</span>
  </div>
</footer>`,
  },
  {
    id: 'oto-detailing',
    name: 'Oto Detailing & Seramik Stüdyosu',
    tag: 'Otomotiv',
    desc: 'PPF boya koruma, seramik kaplama ve oto bakım stüdyoları için paket ve hızlı teklif sayfası.',
    defaultRemix: 'midnight-brass',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">APEX DETAILING GARAGE</a>
    <nav class="tv-links">
      <a href="#hizmetler">Uygulamalar</a>
      <a href="#paketler">Fiyatlar</a>
      <a href="#teklif" class="tv-btn">Fiyat Al</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">PPF ŞEFFAF KORUMA · 9H SERAMİK KAPLAMA</span>
      <h1 class="tv-h1">Aracınız için showroom parlaklığı ve uzun ömürlü boya koruması.</h1>
      <p class="tv-lead">Tozsuz klimalı uygulama kabininde mikron boya ölçümü, çok aşamalı çizik giderme, 10 yıl garantili TPU PPF ve iç mekân ozon bakımı.</p>
      <div class="tv-actions">
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp Hızlı Teklif →</a>
        <a href="#paketler" class="tv-btn-ghost">Uygulama Paketleri</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/auto-detailing.webp" alt="Oto detailing stüdyo ve seramik parlaklığı">
    </div>
  </div>
</section>

<section class="tv-sec" id="hizmetler">
  <div class="tv-wrap tv-grid-3">
    <div class="tv-card"><h3>TPU PPF Şeffaf Kaplama</h3><p>Taş izi, sürtme ve UV sararmasına karşı kendi kendini yenileyen 190 mikron koruma.</p></div>
    <div class="tv-card"><h3>Çok Aşamalı Pasta &amp; Seramik</h3><p>Hologramsız çizik giderme sonrası 3 yıl hidrofobik seramik katman uygulaması.</p></div>
    <div class="tv-card"><h3>Detaylı İç Bakım &amp; Deri Koruma</h3><p>Buharlı sterilizasyon, mat deri besleme ve kumaş su itici koruma.</p></div>
  </div>
</section>

<section class="tv-sec" id="paketler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Popüler Uygulama Paketleri</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><h3>Detaylı İç + Dış Bakım</h3><div class="tv-price">₺4.500</div><p>Demir tozu temizliği, kil, motor bakımı ve detaylı iç hijyen.</p></div>
      <div class="tv-card" style="border-color:var(--tv-accent);"><h3>3 Yıl Seramik + Pasta</h3><div class="tv-price">₺14.500</div><p>3 kademe boya düzeltme + çift kat seramik + cam su itici.</p></div>
      <div class="tv-card"><h3>Tam Araç TPU PPF</h3><div class="tv-price">₺58.000</div><p>Bilgisayarlı kesim, falçatasız uygulama ve 10 yıl yazılı garanti.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="teklif">
  <div class="tv-wrap">
    <div class="tv-cta-box">
      <h2 class="tv-h2">Araç modelinizi yazın, 5 dakikada net fiyat alın</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Maslak Atatürk Oto Sanayi 2. Kısım · Randevulu Çalışma</p>
      <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp'tan Yaz →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Apex Detailing Garage</span>
    <span>Maslak, İstanbul</span>
  </div>
</footer>`,
  },
  {
    id: 'mobil-uygulama',
    name: 'Mobil Uygulama & AI Ürün Vitrini',
    tag: 'Uygulama / Teknoloji',
    desc: 'iOS/Android mobil uygulamalar ve dijital ürünler için indirme CTA, özellikler ve kullanıcı yorumları.',
    defaultRemix: 'swiss-paper',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">FOKUS APP</a>
    <nav class="tv-links">
      <a href="#ozellikler">Özellikler</a>
      <a href="#yorumlar">Yorumlar</a>
      <a href="#indir" class="tv-btn">Ücretsiz İndir</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">iOS &amp; ANDROID · 4.9 PUAN · 120.000+ KULLANICI</span>
      <h1 class="tv-h1">Günlük planlamanı, notlarını ve alışkanlıklarını tek sakin ekranda topla.</h1>
      <p class="tv-lead">Karmaşık bildirimler yok. Çevrimdışı çalışan, uçtan uca şifreli ve tüm cihazlarında milisaniyede senkronlanan üretkenlik uygulaması.</p>
      <div class="tv-actions">
        <a href="#indir" class="tv-btn">App Store'dan İndir →</a>
        <a href="#indir" class="tv-btn-ghost">Google Play</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/workspace-laptop.webp" alt="Fokus App arayüz önizlemesi">
    </div>
  </div>
</section>

<section class="tv-sec" id="ozellikler">
  <div class="tv-wrap tv-grid-3">
    <div class="tv-card"><h3>Sıfır Gecikmeli Senkron</h3><p>Telefon, tablet ve masaüstü arasında internetsiz çalışır, bağlanınca anında eşitler.</p></div>
    <div class="tv-card"><h3>Akıllı Odak Zamanlayıcı</h3><p>Derin çalışma bloklarını otomatik takvimine işler ve dikkat dağıtıcıları susturur.</p></div>
    <div class="tv-card"><h3>%100 Veri Gizliliği</h3><p>Notlarınız yalnızca kendi cihazlarınızda şifrelenir; reklam profili çıkarılmaz.</p></div>
  </div>
</section>

<section class="tv-sec" id="yorumlar">
  <div class="tv-wrap tv-grid-2">
    <div class="tv-card"><p style="font-size:1rem;color:var(--tv-ink);margin-bottom:10px;">"Üç farklı görev uygulamasını silip tek buna geçtim. Hızı ve sadeliği benzersiz."</p><small>— Selin K., Ürün Yöneticisi</small></div>
    <div class="tv-card"><p style="font-size:1rem;color:var(--tv-ink);margin-bottom:10px;">"Tıpkı kâğıt defter gibi sade ama takvim ve hatırlatıcı gücüyle çok daha verimli."</p><small>— Murat A., Yazılım Mimarı</small></div>
  </div>
</section>

<section class="tv-sec" id="indir">
  <div class="tv-wrap">
    <div class="tv-cta-box">
      <h2 class="tv-h2">Bugün ücretsiz deneyin — hesap açmak zorunlu değil</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">iOS 16+, Android 12+ ve Web tarayıcı desteği.</p>
      <div class="tv-actions" style="justify-content:center;">
        <a href="https://apps.apple.com" target="_blank" rel="noopener" class="tv-btn">App Store →</a>
        <a href="https://play.google.com" target="_blank" rel="noopener" class="tv-btn-ghost">Google Play</a>
      </div>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Fokus App</span>
    <span>Gizlilik · Destek</span>
  </div>
</footer>`,
  },
  {
    id: 'restoran-qr-menu',
    name: 'Restoran & Dijital QR Menü',
    tag: 'Yeme-İçme / QR',
    desc: 'Kategorili fiyatlı dijital QR menü, şefin imza tabakları, çalışma saatleri ve masa rezervasyonu.',
    defaultRemix: 'warm-terracotta',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">LOKANTA PERA</a>
    <nav class="tv-links">
      <a href="#menu">QR Menü</a>
      <a href="#imza">Şefin Seçkisi</a>
      <a href="#rezervasyon" class="tv-btn">Masa Ayırt</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">İSTANBUL · MEVSİMSEL AKDENİZ MUTFAĞI &amp; DİJİTAL QR MENÜ</span>
      <h1 class="tv-h1">Taze yerel malzemeler, odun fırını ve modern Akdeniz sofraları.</h1>
      <p class="tv-lead">Her sabah yerel üreticilerden seçilen ürünlerle hazırlanan günlük menümüzü masanızdan telefonla inceleyin veya hemen rezervasyon yapın.</p>
      <div class="tv-actions">
        <a href="#menu" class="tv-btn">Dijital Menüyü Aç →</a>
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn-ghost">WhatsApp Rezervasyon</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/culinary-dining.webp" alt="Akdeniz restoran masası ve şef tabakları">
    </div>
  </div>
</section>

<section class="tv-sec" id="menu">
  <div class="tv-wrap">
    <h2 class="tv-h2">Dijital QR Menü &amp; Güncel Fiyatlar</h2>
    <p class="tv-lead">Başlangıçlar, ana yemekler, tatlılar ve el yapımı içecekler.</p>
    <div class="tv-grid-3">
      <div class="tv-card">
        <span class="tv-eyebrow">BAŞLANGIÇLAR</span>
        <h3>Trüflü Humus &amp; Ekşi Maya</h3>
        <div class="tv-price">₺260</div>
        <p>Taş değirmen tahin, kavrulmuş nohut, sızma zeytinyağı ve sıcak ekşi maya.</p>
      </div>
      <div class="tv-card" style="border-color:var(--tv-accent);">
        <span class="tv-eyebrow">ŞEFİN İMZASI</span>
        <h3>Izgara Deniz Levreği</h3>
        <div class="tv-price">₺590</div>
        <p>Köz rezene, limon kabuğu sosu ve baharatlı bebek patates eşliğinde.</p>
      </div>
      <div class="tv-card">
        <span class="tv-eyebrow">TATLI &amp; KAHVE</span>
        <h3>Yanık San Sebastian</h3>
        <div class="tv-price">₺290</div>
        <p>Belçika bitter çikolata sosu ve günlük kavrulmuş filtre kahve ile.</p>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="imza">
  <div class="tv-wrap">
    <div class="tv-cta-box" id="rezervasyon">
      <h2 class="tv-h2">Akşam yemeği veya grup masası için rezervasyon</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Her gün 12:00 – 23:30 · Beyoğlu, İstanbul · Vale ve bahçe oturma alanı mevcuttur.</p>
      <div class="tv-actions" style="justify-content:center;">
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp ile Masa Ayırt →</a>
        <a href="tel:+905550000000" class="tv-btn-ghost">0555 000 00 00</a>
      </div>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Lokanta Pera · Dijital QR Menü</span>
    <a href="mailto:rezervasyon@lokantapera.com">rezervasyon@lokantapera.com</a>
  </div>
</footer>`,
  },
  {
    id: 'berber-kuafor',
    name: 'Berber, Kuaför & Güzellik Salonu',
    tag: 'Bakım / Salon',
    desc: 'Saç-sakal ve güzellik bakım fiyatları, stil galerisi, ekip ve tek tıkla WhatsApp randevu.',
    defaultRemix: 'artisan-espresso',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">ATÖLYE MAKAS</a>
    <nav class="tv-links">
      <a href="#fiyatlar">Fiyat Listesi</a>
      <a href="#ekip">Stilistler</a>
      <a href="#randevu" class="tv-btn">Randevu Al</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">İSTANBUL · KİŞİYE ÖZEL SAÇ TASARIM &amp; BAKIM STÜDYOSU</span>
      <h1 class="tv-h1">Yüz hattınıza özel kesim, modern renklendirme ve sakin salon deneyimi.</h1>
      <p class="tv-lead">Beklemeden, yalnızca randevuyla çalışan butik salonumuzda uluslararası bakım ürünleri ve deneyimli stilistlerle tanışın.</p>
      <div class="tv-actions">
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp Randevu →</a>
        <a href="#fiyatlar" class="tv-btn-ghost">Fiyat Listesi</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/boutique-product.webp" alt="Modern kuaför ve bakım stüdyosu ürünleri">
    </div>
  </div>
</section>

<section class="tv-sec" id="fiyatlar">
  <div class="tv-wrap">
    <h2 class="tv-h2">Hizmet &amp; Fiyat Listesi</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><h3>Anatomik Saç Kesimi</h3><div class="tv-price">₺750</div><p>Kişiye özel danışmanlık, saç yıkama, masaj ve fön şekillendirme dâhil.</p></div>
      <div class="tv-card" style="border-color:var(--tv-accent);"><h3>Kesim + Sakal / Bakım Paketi</h3><div class="tv-price">₺1.150</div><p>Sıcak havlu bakımı, buharlı cilt temizliği ve kişisel stil önerisi.</p></div>
      <div class="tv-card"><h3>Renklendirme &amp; Keratin Bakım</h3><div class="tv-price">₺2.400</div><p>Amonyaksız organik pigmentler ve parlaklık veren keratin koruma.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="ekip">
  <div class="tv-wrap tv-grid-2" style="align-items:center;">
    <div style="text-align:center;">
      <img class="tv-avatar-lg" src="assets/images/templates/cv-portrait.webp" alt="Baş stilist portresi">
    </div>
    <div class="tv-card" id="randevu">
      <span class="tv-eyebrow">ART DİREKTÖR</span>
      <h3>Kerem Soylu · 12+ Yıl Saç Tasarımı</h3>
      <p style="margin-bottom:14px;">Salı–Pazar 10:00–20:30 saatleri arasında yalnızca randevu ile hizmet veriyoruz.</p>
      <div class="tv-actions">
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">Randevu Saati Seç →</a>
        <a href="mailto:randevu@atolyemakas.com" class="tv-btn-ghost">E-posta</a>
      </div>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Atölye Makas · Nişantaşı, İstanbul</span>
    <a href="mailto:randevu@atolyemakas.com">randevu@atolyemakas.com</a>
  </div>
</footer>`,
  },
  {
    id: 'butik-otel',
    name: 'Butik Otel, Villa & Pansiyon',
    tag: 'Turizm / Konaklama',
    desc: 'Oda seçenekleri, gecelik fiyat kartları, kahvaltı & olanaklar ve komisyonsuz doğrudan rezervasyon.',
    defaultRemix: 'mediterranean-olive',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">ZEYTİN TAŞ EV</a>
    <nav class="tv-links">
      <a href="#odalar">Odalar</a>
      <a href="#olanaklar">Olanaklar</a>
      <a href="#rezervasyon" class="tv-btn">Oda Ayırt</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">URLA · DENİZE 4 DAKİKA · 14 ODALI BUTİK TAŞ OTEL</span>
      <h1 class="tv-h1">Zeytin ağaçları arasında dingin sabahlar ve doğal taş mimari.</h1>
      <p class="tv-lead">Aracı komisyonu olmadan doğrudan rezervasyon yapın; yöresel serpme kahvaltı, ısıtmalı avlu havuzu ve geç çıkış ayrıcalığı kazanın.</p>
      <div class="tv-actions">
        <a href="#rezervasyon" class="tv-btn">Müsaitlik &amp; Fiyat Sor →</a>
        <a href="#odalar" class="tv-btn-ghost">Odaları İncele</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/architecture-interior.webp" alt="Modern taş mimari butik otel iç mekân">
    </div>
  </div>
</section>

<section class="tv-sec" id="odalar">
  <div class="tv-wrap">
    <h2 class="tv-h2">Oda &amp; Süit Seçenekleri</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><img class="tv-card-img" src="assets/images/templates/architecture-interior.webp" alt="Avlu Deluxe Oda"><h3>Avlu Deluxe Oda</h3><div class="tv-price">₺4.800 / gece</div><p>28 m², özel taş teras, organik kahvaltı dâhil.</p></div>
      <div class="tv-card" style="border-color:var(--tv-accent);"><img class="tv-card-img" src="assets/images/templates/cafe-artisan.webp" alt="Bahçe Jakuzili Süit"><h3>Bahçe Jakuzili Süit</h3><div class="tv-price">₺6.900 / gece</div><p>44 m², özel bahçe veranda, şömine ve kahve barı.</p></div>
      <div class="tv-card"><img class="tv-card-img" src="assets/images/templates/culinary-dining.webp" alt="Aile Taş Villası"><h3>Özel Havuzlu Taş Villa</h3><div class="tv-price">₺11.500 / gece</div><p>85 m², 4 kişilik, tam donanımlı mutfak ve özel havuz.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="olanaklar">
  <div class="tv-wrap">
    <div class="tv-cta-box" id="rezervasyon">
      <h2 class="tv-h2">Doğrudan Rezervasyonda %15 Avantaj</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Giriş-çıkış tarihlerinizi WhatsApp veya e-posta ile iletin, 10 dakikada net fiyat sunalım.</p>
      <div class="tv-actions" style="justify-content:center;">
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp Müsaitlik Sor →</a>
        <a href="mailto:rezervasyon@zeytintasev.com" class="tv-btn-ghost">rezervasyon@zeytintasev.com</a>
      </div>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Zeytin Taş Ev · Urla, İzmir</span>
    <a href="mailto:rezervasyon@zeytintasev.com">rezervasyon@zeytintasev.com</a>
  </div>
</footer>`,
  },
  {
    id: 'psikolog-terapi',
    name: 'Psikolog & Online Terapi Ofisi',
    tag: 'Sağlık / Terapi',
    desc: 'Uzman psikolog profili, bireysel & çift terapisi alanları, online seans süreci ve gizlilik odaklı randevu.',
    defaultRemix: 'nordic-forest',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">UZM. PSK. SELİN KAYA</a>
    <nav class="tv-links">
      <a href="#alanlar">Çalışma Alanları</a>
      <a href="#sss">Süreç &amp; SSS</a>
      <a href="#randevu" class="tv-btn">Seans Planla</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">İSTANBUL &amp; ONLINE · KLİNİK PSİKOLOG · BDT &amp; ŞEMA TERAPİ</span>
      <h1 class="tv-h1">Güvenli, yargısız ve bilimsel temelli psikolojik destek alanı.</h1>
      <p class="tv-lead">Yetişkin bireysel terapi, kaygı yönetimi, tükenmişlik ve ilişki süreçlerinde yüz yüze ve çevrim içi düzenli görüşmeler sunuyorum.</p>
      <div class="tv-actions">
        <a href="#randevu" class="tv-btn">İlk Görüşme Planla →</a>
        <a href="#alanlar" class="tv-btn-ghost">Uzmanlık Alanları</a>
      </div>
    </div>
    <div style="text-align:center;">
      <img class="tv-avatar-lg" src="assets/images/templates/cv-portrait.webp" alt="Klinik psikolog profil fotoğrafı">
    </div>
  </div>
</section>

<section class="tv-sec" id="alanlar">
  <div class="tv-wrap">
    <h2 class="tv-h2">Çalışma Alanları</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><h3>Kaygı &amp; Stres Yönetimi</h3><p>Panik atak, sosyal kaygı, mükemmeliyetçilik ve uyku düzeni için yapılandırılmış BDT desteği.</p></div>
      <div class="tv-card"><h3>İlişki &amp; Çift Terapisi</h3><p>Sağlıklı iletişim sınırları, bağlanma örüntüleri ve çatışma çözüm becerileri.</p></div>
      <div class="tv-card"><h3>Online Video Seans</h3><p>Dünyanın her yerinden gizli, uçtan uca şifreli 50 dakikalık düzenli seanslar.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="sss">
  <div class="tv-wrap tv-grid-2">
    <div>
      <h2 class="tv-h2">Sıkça Sorulanlar</h2>
      <details class="tv-card" open style="margin-bottom:10px;"><summary style="font-weight:700;cursor:pointer;">Seanslar kaç dakika sürüyor?</summary><p style="margin-top:8px;">Bireysel ve online görüşmeler 50 dakika, çift görüşmeleri 60 dakika sürmektedir.</p></details>
      <details class="tv-card"><summary style="font-weight:700;cursor:pointer;">Gizlilik nasıl korunuyor?</summary><p style="margin-top:8px;">Türk Psikologlar Derneği Etik Yönetmeliği uyarınca tüm paylaşımlar kesin gizlilik altındadır.</p></details>
    </div>
    <div class="tv-card" id="randevu">
      <h3>Gizli Randevu Talebi</h3>
      <p style="margin-bottom:14px;">Uygun gün ve saatler için kısa bilgi bırakabilir veya doğrudan e-posta gönderebilirsiniz.</p>
      <a href="mailto:randevu@selinkayapsikoloji.com" class="tv-btn" style="width:100%;text-align:center;">randevu@selinkayapsikoloji.com →</a>
      <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn-ghost" style="width:100%;text-align:center;margin-top:10px;">WhatsApp Sekreterlik</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Uzm. Psk. Selin Kaya · Kadıköy &amp; Online</span>
    <a href="mailto:randevu@selinkayapsikoloji.com">randevu@selinkayapsikoloji.com</a>
  </div>
</footer>`,
  },
  {
    id: 'veteriner-klinik',
    name: 'Veteriner Kliniği & Pet Bakım',
    tag: 'Sağlık / Veteriner',
    desc: '7/24 acil veteriner hattı, koruyucu aşı takvimi, laboratuvar hizmetleri ve konum bilgisi.',
    defaultRemix: 'ocean-slate',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">PATİVET KLİNİK</a>
    <nav class="tv-links">
      <a href="#hizmetler">Hizmetler</a>
      <a href="#acil">7/24 Acil</a>
      <a href="tel:+905550000000" class="tv-btn">Acil Ara</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">İSTANBUL · TAM DONANIMLI VETERİNER TIP MERKEZİ · 7/24</span>
      <h1 class="tv-h1">Minik dostlarınız için sevgi dolu, şeffaf ve modern veteriner bakımı.</h1>
      <p class="tv-lead">Koruyucu aşı takibi, dijital röntgen, biyokimya laboratuvarı ve steril ameliyathanemizle kedi ve köpekleriniz güvende.</p>
      <div class="tv-actions">
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp Randevu →</a>
        <a href="tel:+905550000000" class="tv-btn-ghost">7/24 Acil: 0555 000 00 00</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/clinic-wellness.webp" alt="Modern veteriner muayene kliniği">
    </div>
  </div>
</section>

<section class="tv-sec" id="hizmetler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Klinik Hizmetlerimiz</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><h3>Muayene &amp; Aşı Takibi</h3><p>Dijital aşı hatırlatma sistemi, iç-dış parazit ve mikroçip uygulamaları.</p></div>
      <div class="tv-card"><h3>Laboratuvar &amp; Görüntüleme</h3><p>15 dakikada tam kan sayımı, biyokimya, dijital röntgen ve ultrason.</p></div>
      <div class="tv-card"><h3>Diş, Cerrahi &amp; Yatılı Bakım</h3><p>Gaz anestezili güvenli operasyonlar ve ısı kontrollü yoğun bakım ünitesi.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="acil">
  <div class="tv-wrap">
    <div class="tv-cta-box">
      <h2 class="tv-h2">Acil bir durum mu var? Nöbetçi hekimimiz hazır.</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Konumunuzu paylaşın veya yola çıkmadan hemen arayın, muayene odamızı hazırlayalım.</p>
      <a href="tel:+905550000000" class="tv-btn">Nöbetçi Hekimi Ara →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 PatiVet Veteriner Kliniği</span>
    <a href="mailto:bilgi@pativet.com">bilgi@pativet.com</a>
  </div>
</footer>`,
  },
  {
    id: 'dugun-organizasyon',
    name: 'Düğün, Davet & Organizasyon',
    tag: 'Etkinlik / Davet',
    desc: 'Kır düğünü, nişan ve kurumsal davet konseptleri, paket fiyatları ve tarih müsaitlik formu.',
    defaultRemix: 'rose-clay',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">ATÖLYE DAVET</a>
    <nav class="tv-links">
      <a href="#konseptler">Konseptler</a>
      <a href="#paketler">Paketler</a>
      <a href="#iletisim" class="tv-btn">Tarih Sor</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">İSTANBUL &amp; EGE · BUTİK DÜĞÜN, NİŞAN VE DAVET TASARIMI</span>
      <h1 class="tv-h1">En özel gününüz için zamansız çiçek, ışık ve sofra kurguları.</h1>
      <p class="tv-lead">Kır düğünlerinden samimi isteme sofralarına kadar tüm mekân tasarımını, ses-ışık koordinasyonunu ve gün içi akışı tek elden yönetiyoruz.</p>
      <div class="tv-actions">
        <a href="#iletisim" class="tv-btn">Tarih Müsaitliği Sor →</a>
        <a href="#konseptler" class="tv-btn-ghost">Konseptleri Gör</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/culinary-dining.webp" alt="Butik davet ve düğün masa tasarımı">
    </div>
  </div>
</section>

<section class="tv-sec" id="konseptler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Öne Çıkan Davet Paketleri</h2>
    <div class="tv-grid-3" id="paketler">
      <div class="tv-card"><h3>Söz &amp; Nişan Konsepti</h3><div class="tv-price">₺24.000</div><p>Özel arka fon, taze çiçek aranjmanı, masa süsleme ve karşılama panosu.</p></div>
      <div class="tv-card" style="border-color:var(--tv-accent);"><h3>Tam Kapsamlı Düğün</h3><div class="tv-price">₺78.000</div><p>Mekân dekorasyonu, gelin yolu, aydınlatma, DJ ve gün boyu planlama ekibi.</p></div>
      <div class="tv-card"><h3>Kurumsal Lansman</h3><div class="tv-price">Özel</div><p>Marka lansmanları, gala yemekleri ve VIP davet prodüksiyonu.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="iletisim">
  <div class="tv-wrap" style="max-width:640px;">
    <div class="tv-card">
      <h2 class="tv-h2">Tarihinizi Ayırtın</h2>
      <p style="margin-bottom:14px;">Etkinlik tarihinizi ve tahmini davetli sayısını paylaşın, size özel katalog ve teklif iletelim.</p>
      <div class="tv-actions">
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp Teklif Al →</a>
        <a href="mailto:davet@atolyedavet.com" class="tv-btn-ghost">davet@atolyedavet.com</a>
      </div>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Atölye Davet · İstanbul &amp; Bodrum</span>
    <a href="mailto:davet@atolyedavet.com">davet@atolyedavet.com</a>
  </div>
</footer>`,
  },
  {
    id: 'lojistik-nakliyat',
    name: 'Nakliyat, Lojistik & Taşıma',
    tag: 'İşletme / Lojistik',
    desc: 'Sigortalı evden eve & kurumsal nakliyat, 4 adım süreç, araç filosu ve hızlı fiyat teklifi.',
    defaultRemix: 'bauhaus-ochre',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">KUZEY LOJİSTİK</a>
    <nav class="tv-links">
      <a href="#hizmetler">Hizmetler</a>
      <a href="#surec">Süreç</a>
      <a href="#teklif" class="tv-btn">Hızlı Fiyat Al</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">81 İL · SİGORTALI, ASANSÖRLÜ &amp; SÖZLEŞMELİ TAŞIMACILIK</span>
      <h1 class="tv-h1">Eşyalarınız tam sigorta güvencesiyle söz verdiğimiz saatte yeni adresinde.</h1>
      <p class="tv-lead">Ücretsiz ekspertiz, darbe emici çok katmanlı ambalaj, marangozlu kurulum ve GPS takipli kapalı kasa araç filosu.</p>
      <div class="tv-actions">
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp Fiyat Al →</a>
        <a href="tel:+905550000000" class="tv-btn-ghost">0555 000 00 00</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/auto-detailing.webp" alt="Modern lojistik ve filo yönetimi">
    </div>
  </div>
</section>

<section class="tv-sec" id="hizmetler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Taşımacılık Çözümlerimiz</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><h3>Evden Eve &amp; Asansörlü</h3><p>Mobilya söküm-kurulum, beyaz eşya bağlantısı ve tam kasko eşya sigortası.</p></div>
      <div class="tv-card"><h3>Ofis &amp; Kurumsal Taşıma</h3><p>Hafta sonu iş kaybı olmadan IT ekipmanı, arşiv ve mobilya transferi.</p></div>
      <div class="tv-card"><h3>Şehirler Arası &amp; Depolama</h3><p>81 ile haftalık ekspres seferler ve 7/24 kameralı klimalı eşya depolama.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="surec">
  <div class="tv-wrap">
    <div class="tv-cta-box" id="teklif">
      <h2 class="tv-h2">3 Dakikada Sabit Fiyat Teklifi</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Taşınacak oda sayısını ve iki adresi yazın; gizli ek ücret olmadan net fiyatı hemen paylaşalım.</p>
      <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp'tan Fiyat İste →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Kuzey Lojistik · K3 Yetki Belgeli</span>
    <a href="mailto:teklif@kuzeylojistik.com">teklif@kuzeylojistik.com</a>
  </div>
</footer>`,
  },
  {
    id: 'emlak-danismani',
    name: 'Gayrimenkul & Emlak Portföyü',
    tag: 'Emlak / Portföy',
    desc: 'Satılık ve kiralık lüks konut portföy kartları, m² & oda etiketleri, danışman profili ve ekspertiz.',
    defaultRemix: 'midnight-brass',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">BOĞAZ GAYRİMENKUL</a>
    <nav class="tv-links">
      <a href="#portfoy">Portföyler</a>
      <a href="#danisman">Danışman</a>
      <a href="#iletisim" class="tv-btn">Değerleme Al</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">İSTANBUL · YETKİLİ GAYRİMENKUL &amp; YATIRIM DANIŞMANLIĞI</span>
      <h1 class="tv-h1">Doğru lokasyonda, yüksek değer artış potansiyelli seçkin portföyler.</h1>
      <p class="tv-lead">Konut, ticari mülk ve arsa yatırımlarında bölge verilerine dayalı ücretsiz ekspertiz ve uçtan uca tapu süreç yönetimi.</p>
      <div class="tv-actions">
        <a href="#portfoy" class="tv-btn">Güncel İlanları Gör →</a>
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn-ghost">WhatsApp Danışma</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/architecture-interior.webp" alt="Modern lüks konut iç mimari görünümü">
    </div>
  </div>
</section>

<section class="tv-sec" id="portfoy">
  <div class="tv-wrap">
    <h2 class="tv-h2">Öne Çıkan Portföyler</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><img class="tv-card-img" src="assets/images/templates/architecture-interior.webp" alt="Suadiye 3+1 Rezidans"><h3>Suadiye · 3+1 Teraslı Daire</h3><div class="tv-price">₺19.500.000</div><p>165 m² net · Kapalı otopark · Akıllı ev sistemi · Deniz manzaralı.</p></div>
      <div class="tv-card"><img class="tv-card-img" src="assets/images/templates/agency-studio.webp" alt="Levent Plaza Ofis"><h3>Levent · 240 m² Hazır Ofis</h3><div class="tv-price">₺145.000 / ay</div><p>Metro çıkışına 2 dk · Toplantı odalı · 4 araçlık otopark tahsisli.</p></div>
      <div class="tv-card"><img class="tv-card-img" src="assets/images/templates/boutique-product.webp" alt="Urla Müstakil Villa"><h3>Urla · 4+1 Müstakil Villa</h3><div class="tv-price">₺28.000.000</div><p>500 m² arsa · Özel havuz · Yerden ısıtma · Sıfır teslim.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="danisman">
  <div class="tv-wrap tv-grid-2" style="align-items:center;">
    <div style="text-align:center;">
      <img class="tv-avatar-lg" src="assets/images/templates/cv-portrait.webp" alt="Gayrimenkul danışmanı portre">
    </div>
    <div class="tv-card" id="iletisim">
      <span class="tv-eyebrow">TAŞINMAZ TİCARETİ YETKİ BELGELİ</span>
      <h3>Murat Demir · Kıdemli Yatırım Danışmanı</h3>
      <p style="margin-bottom:14px;">Mülkünüzün güncel piyasa değerini ücretsiz öğrenin veya aradığınız kriterleri paylaşın.</p>
      <div class="tv-actions">
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">Ücretsiz Ekspertiz →</a>
        <a href="mailto:portfoy@bogazgayrimenkul.com" class="tv-btn-ghost">E-posta</a>
      </div>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Boğaz Gayrimenkul Danışmanlık</span>
    <a href="mailto:portfoy@bogazgayrimenkul.com">portfoy@bogazgayrimenkul.com</a>
  </div>
</footer>`,
  },
  {
    id: 'diyetisyen-beslenme',
    name: 'Diyetisyen & Beslenme Kliniği',
    tag: 'Sağlık / Beslenme',
    desc: 'Kişiye özel beslenme programları, online diyet takibi, uzman profili ve WhatsApp randevu.',
    defaultRemix: 'nordic-forest',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">DYT. ZEYNEP ARSLAN</a>
    <nav class="tv-links">
      <a href="#programlar">Programlar</a>
      <a href="#uzman">Hakkımda</a>
      <a href="#randevu" class="tv-btn">Randevu Al</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">İSTANBUL &amp; ONLINE · SÜRDÜRÜLEBİLİR BESLENME KLİNİĞİ</span>
      <h1 class="tv-h1">Yasaklarla değil, yaşam tarzınıza uyan bilimsel beslenmeyle kalıcı sonuç.</h1>
      <p class="tv-lead">Kilo yönetimi, sporcu beslenmesi, gebelik ve hastalıklarda tıbbi beslenme için haftalık takipli yüz yüze ve online programlar.</p>
      <div class="tv-actions">
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">Online Diyet Başlat →</a>
        <a href="#programlar" class="tv-btn-ghost">Paketleri İncele</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/culinary-dining.webp" alt="Sağlıklı dengeli beslenme tabağı">
    </div>
  </div>
</section>

<section class="tv-sec" id="programlar">
  <div class="tv-wrap">
    <h2 class="tv-h2">Beslenme &amp; Takip Paketleri</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><h3>Online Aylık Takip</h3><div class="tv-price">₺2.400 / ay</div><p>Haftalık güncellenen liste, WhatsApp günlük öğün kontrolü ve pratik tarifler.</p></div>
      <div class="tv-card" style="border-color:var(--tv-accent);"><h3>Yüz Yüze Klinik + Analiz</h3><div class="tv-price">₺3.200 / ay</div><p>Profesyonel vücut analizi (kas-yağ-ödem), kan tahlili yorumu ve birebir görüşme.</p></div>
      <div class="tv-card"><h3>Sporcu &amp; Performans</h3><div class="tv-price">₺3.600 / ay</div><p>Antrenman periyoduna göre makro planlama, toparlanma ve takviye rehberliği.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="uzman">
  <div class="tv-wrap tv-grid-2" style="align-items:center;">
    <div style="text-align:center;"><img class="tv-avatar-lg" src="assets/images/templates/cv-portrait.webp" alt="Uzman diyetisyen portresi"></div>
    <div class="tv-card" id="randevu">
      <span class="tv-eyebrow">UZMAN DİYETİSYEN</span>
      <h3>Dyt. Zeynep Arslan · 1.500+ Danışan</h3>
      <p style="margin-bottom:14px;">Kan değerlerinize ve günlük rutininize göre sürdürülebilir beslenme alışkanlıkları kuruyoruz.</p>
      <a href="mailto:randevu@zeyneparslandiyet.com" class="tv-btn">Ön Görüşme Planla →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Dyt. Zeynep Arslan Beslenme Kliniği</span>
    <a href="mailto:randevu@zeyneparslandiyet.com">randevu@zeyneparslandiyet.com</a>
  </div>
</footer>`,
  },
  {
    id: 'cicekci-butik',
    name: 'Çiçekçi & Buket Tasarım Stüdyosu',
    tag: 'Butik / Çiçek',
    desc: 'Aynı gün teslimat özel buketler, fiyatlı aranjman vitrini, abonelik ve WhatsApp hızlı sipariş.',
    defaultRemix: 'rose-clay',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">FLORA ATÖLYE</a>
    <nav class="tv-links">
      <a href="#buketler">Buketler</a>
      <a href="#abonelik">Abonelik</a>
      <a href="#siparis" class="tv-btn">Hızlı Sipariş</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">İSTANBUL · AYNI GÜN KURYELİ MEVSİMLİK TASARIM BUKETLER</span>
      <h1 class="tv-h1">Mevsimin en taze çiçekleriyle elde bağlanan modern aranjmanlar.</h1>
      <p class="tv-lead">Her sabah çiçek mezatından seçilen taze şakayık, okaliptüs ve bahçe gülleriyle sevdiklerinize 2 saat içinde özenli teslimat.</p>
      <div class="tv-actions">
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp Hızlı Sipariş →</a>
        <a href="#buketler" class="tv-btn-ghost">Koleksiyonu Gör</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/boutique-product.webp" alt="Modern seramik vazo ve butik çiçek tasarımı">
    </div>
  </div>
</section>

<section class="tv-sec" id="buketler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Günün Tasarım Buketleri</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><img class="tv-card-img" src="assets/images/templates/boutique-product.webp" alt="Pastel Bahar Buketi"><h3>Pastel Bahar Buketi</h3><div class="tv-price">₺1.450</div><p>Pembe şakayık, beyaz lisyantus, okaliptüs ve keten kurdele.</p></div>
      <div class="tv-card" style="border-color:var(--tv-accent);"><img class="tv-card-img" src="assets/images/templates/cafe-artisan.webp" alt="Seramik Vazoda Aranjman"><h3>El Yapımı Vazoda Seçki</h3><div class="tv-price">₺2.150</div><p>Özel mat seramik vazo içinde uzun ömürlü mevsim çiçekleri.</p></div>
      <div class="tv-card"><img class="tv-card-img" src="assets/images/templates/culinary-dining.webp" alt="Özel Gün Kutusu"><h3>Kutu &amp; Çikolata Seti</h3><div class="tv-price">₺2.650</div><p>Taze gül kutusu, el yapımı pralin ve kişisel not kartı.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="abonelik">
  <div class="tv-wrap">
    <div class="tv-cta-box" id="siparis">
      <h2 class="tv-h2">Aynı Gün Teslimat veya Haftalık Ofis Aboneliği</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Beğendiğiniz buketi ve notunuzu WhatsApp'tan yazın; hazırlayıp fotoğraf onayınızla yola çıkaralım.</p>
      <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp'tan Sipariş Ver →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Flora Atölye · İstanbul</span>
    <a href="mailto:siparis@floraatolye.com">siparis@floraatolye.com</a>
  </div>
</footer>`,
  },
  {
    id: 'oto-galeri-kiralama',
    name: 'Rent a Car & Araç Kiralama',
    tag: 'Otomotiv / Filo',
    desc: 'Günlük kiralık araç filosu, şeffaf fiyatlar, tam kasko güvencesi ve havalimanı teslimat.',
    defaultRemix: 'matte-graphite',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">NOVA RENT A CAR</a>
    <nav class="tv-links">
      <a href="#filo">Araç Filosu</a>
      <a href="#kosullar">Koşullar</a>
      <a href="#rezervasyon" class="tv-btn">Araç Ayırt</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">HAVALİMANI &amp; ŞEHİR İÇİ · 2025–2026 MODEL TEMİZ FİLO</span>
      <h1 class="tv-h1">Gizli depozito olmadan, havalimanı kapısında anahtar teslim kiralama.</h1>
      <p class="tv-lead">Tam kasko, sınırsız 7/24 yol yardımı ve yeni model otomatik araç filomuzla iş veya tatil yolculuğunuza dakikalar içinde başlayın.</p>
      <div class="tv-actions">
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp Araç Ayırt →</a>
        <a href="#filo" class="tv-btn-ghost">Araçları Gör</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/auto-detailing.webp" alt="Modern spor ve lüks kiralık araç">
    </div>
  </div>
</section>

<section class="tv-sec" id="filo">
  <div class="tv-wrap">
    <h2 class="tv-h2">Popüler Kiralık Araçlarımız</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><img class="tv-card-img" src="assets/images/templates/auto-detailing.webp" alt="Ekonomik Otomatik"><h3>Ekonomik Hatchback</h3><div class="tv-price">₺1.650 / gün</div><p>Otomatik · Benzin/Hibrit · CarPlay · Tam kasko dâhil.</p></div>
      <div class="tv-card" style="border-color:var(--tv-accent);"><img class="tv-card-img" src="assets/images/templates/auto-detailing.webp" alt="Aile SUV"><h3>Konfor SUV · 2026</h3><div class="tv-price">₺2.450 / gün</div><p>Otomatik · Geniş bagaj · 360° kamera · Havalimanı teslim.</p></div>
      <div class="tv-card"><img class="tv-card-img" src="assets/images/templates/auto-detailing.webp" alt="VIP Executive"><h3>VIP Sedan / Şoförlü</h3><div class="tv-price">₺4.900 / gün</div><p>Premium segment · İsteğe bağlı özel şoför ve kurumsal fatura.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="kosullar">
  <div class="tv-wrap">
    <div class="tv-cta-box" id="rezervasyon">
      <h2 class="tv-h2">7/24 Havalimanı Karşılama &amp; Anında Onay</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Alış-dönüş tarihini yazın; araç müsaitliğini ve toplam tutarı 2 dakikada iletelim.</p>
      <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp Müsaitlik Sor →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Nova Rent a Car · IST &amp; SAW</span>
    <a href="mailto:filo@novarent.com">filo@novarent.com</a>
  </div>
</footer>`,
  },
  {
    id: 'yazilim-freelancer',
    name: 'Yazılım Geliştirici & Freelancer',
    tag: 'Yazılım / Portföy',
    desc: 'Full-stack geliştirici portföyü, açık kaynak / canlı projeler, teknoloji yığını ve freelance teklif.',
    defaultRemix: 'matte-graphite',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">KAAN.DEV</a>
    <nav class="tv-links">
      <a href="#projeler">Projeler</a>
      <a href="#yigin">Teknolojiler</a>
      <a href="#iletisim" class="tv-btn">Proje Konuşalım</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">FULL-STACK DEVELOPER · TYPESCRIPT · REACT · CLOUDFLARE</span>
      <h1 class="tv-h1">Hızlı, ölçeklenebilir SaaS ürünleri ve modern web uygulamaları geliştiriyorum.</h1>
      <p class="tv-lead">Girişimler ve ürün ekipleri için MVP'den canlı yüksek trafikli mimarilere kadar temiz, testli ve sürdürülebilir kod teslim ediyorum.</p>
      <div class="tv-actions">
        <a href="mailto:kaan@kaan.dev" class="tv-btn">Proje Teklifi Al →</a>
        <a href="https://github.com" target="_blank" rel="noopener" class="tv-btn-ghost">GitHub Profilim</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/workspace-laptop.webp" alt="Yazılım geliştirici çalışma masası">
    </div>
  </div>
</section>

<section class="tv-sec" id="projeler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Seçilmiş Canlı Projeler</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><span class="tv-eyebrow">SAAS · NEXT.JS</span><h3>PulseMetrics Analitik</h3><p>Günde 4M+ olayı gerçek zamanlı işleyen hafif web analitik platformu.</p></div>
      <div class="tv-card"><span class="tv-eyebrow">FİNTECH · NODE.JS</span><h3>KasaFlow Ödeme API</h3><p>Çoklu para birimi abonelik ve otomatik fatura entegrasyon motoru.</p></div>
      <div class="tv-card"><span class="tv-eyebrow">AÇIK KAYNAK · TS</span><h3>SnapForm Doğrulayıcı</h3><p>2.4K+ GitHub yıldızlı, sıfır bağımlılıklı form şema doğrulama kütüphanesi.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="yigin">
  <div class="tv-wrap">
    <div class="tv-cta-box" id="iletisim">
      <h2 class="tv-h2">Yeni bir MVP veya teknik danışmanlık mı gerekiyor?</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Kısa proje özetinizi gönderin; 24 saat içinde teknik yol haritası ve süre paylaşayım.</p>
      <a href="mailto:kaan@kaan.dev" class="tv-btn">kaan@kaan.dev →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Kaan Demir · Uzaktan &amp; İstanbul</span>
    <a href="mailto:kaan@kaan.dev">kaan@kaan.dev</a>
  </div>
</footer>`,
  },
  {
    id: 'oyun-espor-yayinci',
    name: 'Yayıncı, E-Spor & Oyun Topluluğu',
    tag: 'Oyun / Yayıncı',
    desc: 'Canlı yayın takvimi, Twitch/YouTube/Discord bağlantıları, ekipman listesi ve sponsorluk iletişimi.',
    defaultRemix: 'midnight-brass',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">VALKYRIE ESPORTS</a>
    <nav class="tv-links">
      <a href="#takvim">Yayın Takvimi</a>
      <a href="#ekipman">Ekipman</a>
      <a href="#sponsor" class="tv-btn">Sponsorluk</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">CANLI YAYIN · E-SPOR · 180K+ TOPLULUK</span>
      <h1 class="tv-h1">Haftada 5 gün yüksek tempolu canlı yayın, turnuva ve topluluk geceleri.</h1>
      <p class="tv-lead">Discord sunucumuza katıl, özel turnuva ödüllerini yakala ve tüm yayın takvimini tek sayfadan takip et.</p>
      <div class="tv-actions">
        <a href="https://youtube.com" target="_blank" rel="noopener" class="tv-btn">YouTube'da İzle →</a>
        <a href="https://discord.com" target="_blank" rel="noopener" class="tv-btn-ghost">Discord'a Katıl</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/editorial-grid.webp" alt="Modern oyun ve yayın stüdyosu kurulumu">
    </div>
  </div>
</section>

<section class="tv-sec" id="takvim">
  <div class="tv-wrap">
    <h2 class="tv-h2">Haftalık Canlı Yayın &amp; Turnuva Takvimi</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><span class="tv-eyebrow">PZT · ÇAR · CUM</span><h3>20:30 · Rekabetçi Ranked</h3><p>İzleyicilerle özel lobi maçları ve canlı analiz yayınları.</p></div>
      <div class="tv-card" style="border-color:var(--tv-accent);"><span class="tv-eyebrow">CUMARTESİ</span><h3>21:00 · Topluluk Turnuvası</h3><p>Ödüllü 5v5 Discord turnuvası ve canlı anlatım.</p></div>
      <div class="tv-card"><span class="tv-eyebrow">PAZAR</span><h3>19:00 · Yeni Oyun İnceleme</h3><p>Haftanın öne çıkan bağımsız oyunları ve sohbet yayını.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="ekipman">
  <div class="tv-wrap">
    <div class="tv-cta-box" id="sponsor">
      <h2 class="tv-h2">Marka İş Birliği &amp; Sponsorluk İletişimi</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Medya kiti, izlenme istatistikleri ve kampanya teklifleri için doğrudan e-posta gönderin.</p>
      <a href="mailto:business@valkyrie.gg" class="tv-btn">business@valkyrie.gg →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Valkyrie Esports &amp; Media</span>
    <a href="mailto:business@valkyrie.gg">business@valkyrie.gg</a>
  </div>
</footer>`,
  },
  {
    id: 'pastane-tatlici',
    name: 'Artizan Pastane & Çikolata Atölyesi',
    tag: 'Yeme-İçme / Pasta',
    desc: 'Özel tasarım doğum günü pastaları, günlük taze kruvasan & tatlı vitrini ve WhatsApp sipariş.',
    defaultRemix: 'warm-terracotta',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">ATÖLYE KREMA</a>
    <nav class="tv-links">
      <a href="#vitrin">Günlük Vitrin</a>
      <a href="#ozel-pasta">Özel Pasta</a>
      <a href="#siparis" class="tv-btn">Pasta Siparişi</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">İSTANBUL · GERÇEK TEREYAĞI, BELÇİKA ÇİKOLATASI &amp; ÖZEL PASTALAR</span>
      <h1 class="tv-h1">Her sabah fırından çıkan kat kat kruvasanlar ve butik kutlama pastaları.</h1>
      <p class="tv-lead">Hiçbir koruyucu ve margarin kullanmadan, günlük taze meyveler ve gerçek vanilya çubuğuyla hazırlanan tatlılarımızı keşfedin.</p>
      <div class="tv-actions">
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">Özel Pasta Siparişi →</a>
        <a href="#vitrin" class="tv-btn-ghost">Günün Tatlıları</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/cafe-artisan.webp" alt="Taze artizan kruvasan ve pastane kahvesi">
    </div>
  </div>
</section>

<section class="tv-sec" id="vitrin">
  <div class="tv-wrap">
    <h2 class="tv-h2">En Çok Tercih Edilen Tatlılarımız</h2>
    <div class="tv-grid-3" id="ozel-pasta">
      <div class="tv-card"><h3>Antep Fıstıklı Kruvasan</h3><div class="tv-price">₺195</div><p>72 saat soğuk mayalı tereyağlı hamur ve kavrulmuş fıstık kreması.</p></div>
      <div class="tv-card" style="border-color:var(--tv-accent);"><h3>Özel Tasarım Kutlama Pastası</h3><div class="tv-price">₺1.850+</div><p>8–20 kişilik; meyveli, ganajlı veya sade minimalist tasarım seçenekleri.</p></div>
      <div class="tv-card"><h3>El Yapımı Trüf Kutu (16'lı)</h3><div class="tv-price">₺780</div><p>Bitter, tuzlu karamel ve fındık pralinli özel hediye kutusu.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec">
  <div class="tv-wrap">
    <div class="tv-cta-box" id="siparis">
      <h2 class="tv-h2">Doğum Günü &amp; Davet Pastanızı 48 Saat Önceden Ayırtın</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Kişi sayısı, içerik tercihi ve teslimat gününü WhatsApp'tan iletin, hemen hazırlayalım.</p>
      <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp Sipariş Hattı →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Atölye Krema · Moda, Kadıköy</span>
    <a href="mailto:siparis@atolyekrema.com">siparis@atolyekrema.com</a>
  </div>
</footer>`,
  },
];

export const BLANK_PROJECT_TEMPLATE = {
  id: 'bos-proje',
  name: 'Sıfırdan Boş Proje',
  tag: 'Boş Tuval',
  desc: 'Sıfırdan sürükle-bırak ile kendi web sitenizi özgürce oluşturun.',
  defaultRemix: 'swiss-paper',
  html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">MARKAM</a>
    <nav class="tv-links">
      <a href="#ust">Ana Sayfa</a>
      <a href="#iletisim" class="tv-btn">İletişim</a>
    </nav>
  </div>
</header>
<section class="tv-hero" id="ust">
  <div class="tv-wrap">
    <span class="tv-eyebrow">SIFIRDAN ÖZGÜR TUVAL</span>
    <h1 class="tv-h1">Kendi web sitenizi sürükle-bırak ile inşa edin.</h1>
    <p class="tv-lead">Alttaki Figma araç çubuğundan veya soldaki 74+ bloktan tek tıkla ekleyin; <strong>Ctrl+V</strong> ile doğrudan fotoğraf yapıştırın, sağ panelden dilediğiniz gibi özelleştirin.</p>
    <div class="tv-actions">
      <a href="#iletisim" class="tv-btn">Hemen Başla →</a>
      <a href="mailto:merhaba@sitem.com" class="tv-btn-ghost">İletişime Geç</a>
    </div>
  </div>
</section>
<footer class="tv-footer" id="iletisim">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Markam</span>
    <a href="mailto:merhaba@sitem.com">merhaba@sitem.com</a>
  </div>
</footer>`,
};

// Recommended 4 quick-switch color palettes per template card
export const TEMPLATE_PALETTE_PRESETS = {
  'ajans-portfoy': ['swiss-paper', 'matte-graphite', 'bauhaus-ochre', 'monochrome-ink'],
  'kisisel-cv': ['nordic-forest', 'swiss-paper', 'ocean-slate', 'matte-graphite'],
  'kafe-restoran': ['warm-terracotta', 'artisan-espresso', 'mediterranean-olive', 'bauhaus-ochre'],
  'butik-magaza': ['rose-clay', 'mediterranean-olive', 'warm-terracotta', 'monochrome-ink'],
  'saas-urun': ['matte-graphite', 'swiss-paper', 'ocean-slate', 'midnight-brass'],
  'klinik-danismanlik': ['ocean-slate', 'nordic-forest', 'swiss-paper', 'rose-clay'],
  'mimarlik-emlak': ['monochrome-ink', 'bauhaus-ochre', 'warm-terracotta', 'midnight-brass'],
  'etkinlik-lansman': ['studio-vermilion', 'matte-graphite', 'swiss-paper', 'midnight-brass'],
  'kurs-egitim': ['artisan-espresso', 'swiss-paper', 'nordic-forest', 'ocean-slate'],
  'link-in-bio': ['matte-graphite', 'swiss-paper', 'rose-clay', 'nordic-forest'],
  'hukuk-finans': ['monochrome-ink', 'ocean-slate', 'midnight-brass', 'swiss-paper'],
  'spor-fitness': ['matte-graphite', 'studio-vermilion', 'midnight-brass', 'nordic-forest'],
  'fotograf-studyo': ['artisan-espresso', 'monochrome-ink', 'matte-graphite', 'warm-terracotta'],
  'dis-klinigi': ['ocean-slate', 'swiss-paper', 'nordic-forest', 'rose-clay'],
  'oto-detailing': ['midnight-brass', 'matte-graphite', 'studio-vermilion', 'monochrome-ink'],
  'mobil-uygulama': ['swiss-paper', 'matte-graphite', 'ocean-slate', 'nordic-forest'],
  'restoran-qr-menu': ['warm-terracotta', 'artisan-espresso', 'mediterranean-olive', 'studio-vermilion'],
  'berber-kuafor': ['artisan-espresso', 'monochrome-ink', 'matte-graphite', 'midnight-brass'],
  'butik-otel': ['mediterranean-olive', 'warm-terracotta', 'ocean-slate', 'bauhaus-ochre'],
  'psikolog-terapi': ['nordic-forest', 'ocean-slate', 'swiss-paper', 'rose-clay'],
  'veteriner-klinik': ['ocean-slate', 'nordic-forest', 'swiss-paper', 'warm-terracotta'],
  'dugun-organizasyon': ['rose-clay', 'warm-terracotta', 'monochrome-ink', 'mediterranean-olive'],
  'lojistik-nakliyat': ['bauhaus-ochre', 'swiss-paper', 'matte-graphite', 'ocean-slate'],
  'emlak-danismani': ['midnight-brass', 'monochrome-ink', 'matte-graphite', 'bauhaus-ochre'],
  'diyetisyen-beslenme': ['nordic-forest', 'mediterranean-olive', 'swiss-paper', 'ocean-slate'],
  'cicekci-butik': ['rose-clay', 'warm-terracotta', 'mediterranean-olive', 'swiss-paper'],
  'oto-galeri-kiralama': ['matte-graphite', 'midnight-brass', 'studio-vermilion', 'swiss-paper'],
  'yazilim-freelancer': ['matte-graphite', 'swiss-paper', 'ocean-slate', 'monochrome-ink'],
  'oyun-espor-yayinci': ['midnight-brass', 'matte-graphite', 'studio-vermilion', 'ocean-slate'],
  'pastane-tatlici': ['warm-terracotta', 'rose-clay', 'artisan-espresso', 'bauhaus-ochre'],
};

function sanitizePhoneDigits(raw = '') {
  const digits = String(raw || '').replace(/[^0-9]/g, '');
  if (!digits) return '905550000000';
  if (digits.startsWith('0') && digits.length === 11) return `9${digits}`;
  if (digits.length === 10) return `90${digits}`;
  return digits;
}

/**
 * Autonomous 0-Code Multi-Page Website Generator:
 * Generates 1 to 4 fully cross-linked, brand-personalized pages (Ana Sayfa, Hakkımızda, Hizmetler, İletişim)
 * with consistent navbar/footer, working mailto/tel/WhatsApp links, and 95-100/100 SEO hygiene.
 */
export function generateAutonomousMultiPageSite({
  tplId = 'ajans-portfoy',
  brand = 'Markam',
  city = 'İstanbul',
  headline = '',
  sub = '',
  cta = 'İletişime Geç →',
  email = '',
  phone = '',
  includePages = ['hakkimizda', 'hizmetler', 'iletisim'],
}) {
  const tpl =
    VISUAL_TEMPLATES.find((t) => t.id === tplId) ||
    (tplId === 'bos-proje' ? BLANK_PROJECT_TEMPLATE : VISUAL_TEMPLATES[0]);
  const cleanBrand = String(brand || tpl.name).trim();
  const cleanCity = String(city || 'İstanbul').trim();
  const cleanEmail = String(email || '').trim();
  const cleanPhone = String(phone || '').trim();
  const waDigits = sanitizePhoneDigits(cleanPhone);
  const contactHref = cleanEmail
    ? `mailto:${cleanEmail}`
    : cleanPhone
      ? `https://wa.me/${waDigits}`
      : includePages.includes('iletisim')
        ? 'iletisim.html'
        : '#iletisim';

  const navItems = [
    { filename: 'index.html', title: 'Ana Sayfa' },
    ...includePages
      .map((id) => EXTRA_PAGE_STARTERS.find((s) => s.id === id))
      .filter(Boolean)
      .map((s) => ({ filename: s.filename, title: s.title })),
  ];

  const navLinksHtml = navItems
    .map((item, idx) =>
      idx === navItems.length - 1 && navItems.length > 1
        ? `<a href="${item.filename}" class="tv-btn">${item.title}</a>`
        : `<a href="${item.filename}">${item.title}</a>`
    )
    .join('');

  const buildPersonalizedHtml = (rawHtml, isHome) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(`<div>${rawHtml}</div>`, 'text/html');
    const root = doc.body.firstElementChild;

    const logo = root.querySelector('.tv-logo');
    if (logo) {
      logo.textContent = cleanBrand.toLocaleUpperCase('tr-TR');
      logo.setAttribute('href', 'index.html');
    }

    const nav = root.querySelector('.tv-links');
    if (nav && navItems.length > 1) {
      nav.innerHTML = navLinksHtml;
    }

    if (isHome) {
      const eyebrow = root.querySelector('.tv-eyebrow');
      if (eyebrow && cleanCity) {
        eyebrow.textContent = `${cleanCity.toLocaleUpperCase('tr-TR')} · ${tpl.tag.toLocaleUpperCase('tr-TR')}`;
      }
      const h1 = root.querySelector('h1');
      if (h1 && headline) h1.textContent = headline.trim();
      const lead = root.querySelector('.tv-lead');
      if (lead && sub) lead.textContent = sub.trim();
      const heroBtn = root.querySelector('.tv-hero .tv-btn');
      if (heroBtn) {
        if (cta) heroBtn.textContent = cta.trim();
        heroBtn.setAttribute('href', contactHref);
      }
    }

    // Wire real mailto / tel / WhatsApp links everywhere
    root.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
      if (cleanEmail) {
        a.setAttribute('href', `mailto:${cleanEmail}`);
        if (a.textContent.includes('@')) a.textContent = `${cleanEmail} →`;
      }
    });
    root.querySelectorAll('a[href*="wa.me"]').forEach((a) => {
      if (cleanPhone) a.setAttribute('href', `https://wa.me/${waDigits}`);
    });
    root.querySelectorAll('a[href^="tel:"]').forEach((a) => {
      if (cleanPhone) {
        a.setAttribute('href', `tel:+${waDigits}`);
        a.textContent = `${cleanPhone} →`;
      }
    });

    const footerSpan = root.querySelector('.tv-footer span');
    if (footerSpan) {
      footerSpan.textContent = `© 2026 ${cleanBrand} · ${cleanCity}`;
    }

    return root.innerHTML;
  };

  const pages = [
    {
      id: 'index',
      title: 'Ana Sayfa',
      filename: 'index.html',
      html: buildPersonalizedHtml(tpl.html, true),
    },
  ];

  includePages.forEach((pid) => {
    const starter = EXTRA_PAGE_STARTERS.find((s) => s.id === pid);
    if (!starter) return;
    pages.push({
      id: starter.id,
      title: starter.title,
      filename: starter.filename,
      html: buildSmartSubPageHtml({
        starterId: starter.id,
        tplId: tpl.id,
        brand: cleanBrand,
        city: cleanCity,
        email: cleanEmail,
        phone: cleanPhone,
        navLinksHtml,
      }),
    });
  });

  return pages;
}

// ============================================================================
// TUVAL v9.4 — Context-Aware Smart Sub-Page Intelligence (All 16 Sectors!)
// Generates distinct, sector-tailored Hakkımızda, Hizmetler, İletişim & Custom
// pages (Galeri, Projeler, SSS, Ekibimiz) automatically matched to the user's
// active template, edited brand logo, city, email, WhatsApp & photography!
// ============================================================================
const SECTOR_SUBPAGE_PROFILES = {
  'ajans-portfoy': {
    photo: 'assets/images/templates/agency-studio.webp',
    altPhoto: 'assets/images/templates/workspace-laptop.webp',
    aboutEyebrow: 'HİKÂYEMİZ · BAĞIMSIZ DİJİTAL STÜDYO',
    aboutH1: 'Karmaşadan uzak, ölçülebilir sonuç üreten dijital ürünler tasarlıyoruz.',
    aboutLead: 'Markaların stratejisini, tasarım sistemini ve ön yüz mühendisliğini aynı çatı altında buluşturuyoruz. Hızlı iletişim, şeffaf süreç ve kalıcı kalite önceliğimizdir.',
    stats: [['6+ Yıl', 'Ürün ve marka deneyimi'], ['140+', 'Yayına alınan web projesi'], ['99/100', 'Ortalama hız ve SEO skoru']],
    pillars: [
      ['Strateji & Araştırma', 'Hedef kitlenizi ve dönüşüm hedeflerinizi netleştirmeden tek piksel çizmiyoruz.'],
      ['Tasarım Sistemleri', 'Her ekranda tutarlı, erişilebilir ve sürdürülebilir bileşen kütüphaneleri kuruyoruz.'],
      ['Hızlı Teslimat', 'Haftalık canlı önizlemelerle sürprizsiz ve şeffaf proje yönetimi sunuyoruz.'],
    ],
    servicesH1: 'Markanızı büyüten tasarım ve yazılım paketleri.',
    services: [
      ['Kurumsal Web & Kimlik', '₺18.000', 'Özgün tasarım sistemi, mobil uyumlu sayfalar ve tam Google SEO kurulumu.'],
      ['Ürün & SaaS Arayüzü', '₺34.000', 'Dashboard, tasarım tokenları, etkileşimli prototip ve temiz frontend teslimi.'],
      ['Aylık Tasarım Partnerliği', 'Özel', 'Büyüyen ekipler için sürekli arayüz geliştirme, A/B test ve performans optimizasyonu.'],
    ],
    contactH1: 'Yeni projenizi birlikte planlayalım.',
    contactLead: 'Kısa proje özetinizi paylaşın; 24 saat içinde kapsam, takvim ve net teklifle dönüş yapalım.',
    contactCta: 'Teklif Talebi Gönder →',
  },
  'kisisel-cv': {
    photo: 'assets/images/templates/cv-portrait.webp',
    isPortrait: true,
    altPhoto: 'assets/images/templates/workspace-laptop.webp',
    aboutEyebrow: 'HAKKIMDA · DENEYİM & ÇALIŞMA FELSEFESİ',
    aboutH1: 'Sade arayüzler, temiz kod ve ölçülebilir kullanıcı deneyimi üretiyorum.',
    aboutLead: 'Fikir aşamasından canlı yayına kadar ürün tasarımı, tasarım sistemleri ve modern frontend geliştirme süreçlerinde aktif sorumluluk alıyorum.',
    stats: [['6+ Yıl', 'Profesyonel ürün deneyimi'], ['35+', 'Tamamlanan canlı ürün'], ['TR / EN', 'İki dilde ekip iletişimi']],
    pillars: [
      ['Kullanıcı Odaklılık', 'Tasarım kararlarını sezgiden çok gerçek kullanıcı akışlarına ve verilere dayandırıyorum.'],
      ['Mühendislik Disiplini', 'Erişilebilir (WCAG), hızlı açılan ve bakımı kolay bileşenler yazıyorum.'],
      ['Takım Uyumu', 'Ürün yöneticileri ve mühendislerle asenkron veya hibrit ortamda verimli çalışıyorum.'],
    ],
    servicesH1: 'Danışmanlık ve freelance çalışma alanlarım.',
    services: [
      ['UI/UX Tasarım Sprinti', '₺12.000', 'Mevcut ürününüz veya yeni fikriniz için 1 haftalık arayüz yenileme ve prototip.'],
      ['Uçtan Uca Web Sitesi', '₺19.500', 'Tasarım + temiz kod geliştirme + SEO optimizasyonu dâhil anahtar teslim kurulum.'],
      ['Tasarım Sistemi & Denetim', 'Özel', 'Büyüyen ekipler için bileşen mimarisi, hız ve erişilebilirlik iyileştirmesi.'],
    ],
    contactH1: 'Yeni bir rol veya proje için tanışalım.',
    contactLead: 'Tam zamanlı fırsatlar, freelance iş birlikleri veya teknik danışmanlık için doğrudan ulaşabilirsiniz.',
    contactCta: 'Mesaj Gönder →',
  },
  'kafe-restoran': {
    photo: 'assets/images/templates/cafe-artisan.webp',
    altPhoto: 'assets/images/templates/boutique-product.webp',
    aboutEyebrow: 'HİKÂYEMİZ · ZANAAT KAVURMA & MUTFAK',
    aboutH1: 'Her sabah taze kavrulan çekirdekler ve günlük ekşi maya mutfak kültürü.',
    aboutLead: 'Seçilmiş tek kökenli kahveleri küçük partiler halinde kavuruyor, mevsimsel ve yerel üreticilerden gelen taze malzemelerle günlük lezzetler hazırlıyoruz.',
    stats: [['3. Nesil', 'Haftalık taze mikro kavurma'], ['%100', 'Doğal ekşi maya & yerel süt'], ['7 Gün', 'Her gün 08:00–23:00 açık']],
    pillars: [
      ['Nitelikli Çekirdek', 'Etiyopya, Kolombiya ve Guatemala çiftliklerinden mevsimlik hasat çekirdekler.'],
      ['Günlük Fırın', 'Sabahın ilk ışıklarında çıkan kruvasan, tarçınlı rulo ve ekşi maya sandviçler.'],
      ['Sakin Atmosfer', 'Çalışmak, sohbet etmek ve keyifli mola vermek için özenle kurgulanmış mekân.'],
    ],
    servicesH1: 'Menü seçkisi, özel etkinlik ve catering hizmetlerimiz.',
    services: [
      ['Özel Kahve & Tadım', '₺140+', 'V60, Chemex, Cold Brew ve imza espresso bazlı mevsimlik içecekler.'],
      ['Sabah Kahvaltı & Fırın', '₺280+', 'Ekşi maya tabaklar, avokadolu tostlar ve taze günlük kruvasan çeşitleri.'],
      ['Ofis & Etkinlik Catering', 'Özel', 'Toplantı ve davetleriniz için taze kahve barı ve artizan ikram kutuları.'],
    ],
    contactH1: 'Masa ayırtın veya bizi ziyaret edin.',
    contactLead: 'Grup rezervasyonları, özel gün organizasyonları veya toptan çekirdek siparişi için hemen yazabilirsiniz.',
    contactCta: 'Rezervasyon İste →',
  },
  'butik-magaza': {
    photo: 'assets/images/templates/boutique-product.webp',
    altPhoto: 'assets/images/templates/cafe-artisan.webp',
    aboutEyebrow: 'ATÖLYE HİKÂYEMİZ · EL YAPIMI KOLEKSİYON',
    aboutH1: 'Doğal malzemelerle sınırlı sayıda üretilen zamansız tasarım objeleri.',
    aboutLead: 'Seri üretim yerine zanaatkârlığı merkeze alıyor; her parçayı doğal dokular, dayanıklı işçilik ve sürdürülebilir ambalaj anlayışıyla hazırlıyoruz.',
    stats: [['%100', 'El yapımı yerel atölye üretimi'], ['48 Saat', 'Özenli korumalı kargo çıkışı'], ['14 Gün', 'Koşulsuz değişim & iade']],
    pillars: [
      ['Doğal Hammaddeler', 'Geri dönüştürülebilir seramik, keten ve masif ahşap malzeme seçimi.'],
      ['Sınırlı Seri', 'Her koleksiyon belirli adetlerde numaralı olarak atölyemizde üretilir.'],
      ['Hızlı Sipariş Desteği', 'WhatsApp üzerinden ürün ölçüsü, renk ve kişiselleştirme desteği.'],
    ],
    servicesH1: 'Koleksiyon kategorileri ve kurumsal hediye seçenekleri.',
    services: [
      ['Ev & Sofra Seramikleri', '₺650+', 'El tornasında şekillendirilmiş fincan, kase ve servis tabağı serileri.'],
      ['Dekoratif Obje & Vazo', '₺950+', 'Mat sırlı, doğal taş dokulu salon ve çalışma masası objeleri.'],
      ['Kurumsal Hediye Kutusu', 'Özel', 'Markanıza özel logolu, el yapımı sürdürülebilir kurumsal hediye setleri.'],
    ],
    contactH1: 'Sipariş, stok veya özel tasarım için yazın.',
    contactLead: 'Toptan alım, kurumsal hediye veya özel ölçü taleplerinizde aynı gün geri dönüş sağlıyoruz.',
    contactCta: 'Sipariş Bilgisi Al →',
  },
  'saas-urun': {
    photo: 'assets/images/templates/workspace-laptop.webp',
    altPhoto: 'assets/images/templates/editorial-grid.webp',
    aboutEyebrow: 'HAKKIMIZDA · ÜRÜN VİZYONU & MİSYON',
    aboutH1: 'Ekiplerin karmaşık iş akışlarını saniyelere indiren modern bulut altyapısı.',
    aboutLead: 'Gereksiz karmaşadan arınmış, milisaniyeler içinde yanıt veren ve güvenliği varsayılan olarak sunan yazılım araçları geliştirmek için yola çıktık.',
    stats: [['99.98%', 'Kesintisiz çalışma (Uptime)'], ['12.000+', 'Aktif ekip ve şirket'], ['<50ms', 'Küresel kenar yanıt süresi']],
    pillars: [
      ['Hız Öncelikli Mimari', 'Bekleme ekranlarını ortadan kaldıran gerçek zamanlı senkronizasyon.'],
      ['Kurumsal Güvenlik', 'Uçtan uca şifreleme, rol bazlı yetkilendirme ve şeffaf veri kontrolü.'],
      ['Müşteri Odaklı Yol Haritası', 'Her yeni özellik doğrudan kullanıcı geri bildirimleriyle şekillenir.'],
    ],
    servicesH1: 'Esnek abonelik planları ve kurumsal çözümler.',
    services: [
      ['Başlangıç', '₺0 / ay', 'Bireysel kullanıcılar ve küçük projeler için temel özellikler ücretsiz.'],
      ['Profesyonel Ekip', '₺590 / ay', 'Sınırsız proje, ekip yetkilendirmesi, API erişimi ve öncelikli destek.'],
      ['Kurumsal (Enterprise)', 'Özel', 'Özel SLA, SSO entegrasyonu, özel sunucu bölgesi ve hesap yöneticisi.'],
    ],
    contactH1: 'Canlı demo planlayın veya ekibimize yazın.',
    contactLead: 'Kurumsal geçiş, özel entegrasyon veya teknik sorularınız için ürün uzmanlarımızla görüşün.',
    contactCta: 'Demo Talep Et →',
  },
  'klinik-danismanlik': {
    photo: 'assets/images/templates/cv-portrait.webp',
    isPortrait: true,
    altPhoto: 'assets/images/templates/agency-studio.webp',
    aboutEyebrow: 'KLİNİĞİMİZ · BİLİMSEL & GÜVENİLİR YAKLAŞIM',
    aboutH1: 'Kanıta dayalı uzmanlık, mahremiyet ve kişiye özel takip süreci.',
    aboutLead: 'Danışanlarımızın ihtiyaçlarını bütüncül biçimde dinliyor; güncel bilimsel protokoller ışığında şeffaf, sakin ve ulaşılabilir danışmanlık hizmeti sunuyoruz.',
    stats: [['10+ Yıl', 'Uzmanlık & saha tecrübesi'], ['2.400+', 'Bireysel danışmanlık süreci'], ['Yüz Yüze / Online', 'Esnek randevu seçeneği']],
    pillars: [
      ['Etik & Gizlilik', 'Tüm görüşme ve kayıtlar tam mesleki gizlilik ilkeleriyle korunur.'],
      ['Kişiye Özel Plan', 'Standart kalıplar yerine yaşam düzeninize uyumlu sürdürülebilir yol haritası.'],
      ['Düzenli Takip', 'Seanslar arası net hedefler ve ölçülebilir ilerleme değerlendirmesi.'],
    ],
    servicesH1: 'Uzmanlık alanları ve danışmanlık seansları.',
    services: [
      ['İlk Değerlendirme Görüşmesi', '45 Dk', 'Mevcut durum analizi, hedeflerin belirlenmesi ve kişisel süreç planı.'],
      ['Düzenli Bireysel Takip', 'Haftalık', 'Yüz yüze veya görüntülü görüşmelerle aşamalı rehberlik ve destek.'],
      ['Kurumsal Seminer & Eğitim', 'Özel', 'Şirket ve okullar için özel farkındalık ve uzmanlık oturumları.'],
    ],
    contactH1: 'Randevu veya ön bilgi için iletişime geçin.',
    contactLead: 'Uygun gün ve saatleri öğrenmek için WhatsApp veya form üzerinden kolayca ulaşabilirsiniz.',
    contactCta: 'Randevu Talep Et →',
  },
  'mimarlik-emlak': {
    photo: 'assets/images/templates/architecture-interior.webp',
    altPhoto: 'assets/images/templates/agency-studio.webp',
    aboutEyebrow: 'STÜDYO HAKKINDA · MİMARİ YAKLAŞIM',
    aboutH1: 'Doğal ışık, işlevsel hacim ve zamansız malzemeyle kalıcı mekânlar.',
    aboutLead: 'Konut, ofis, butik otel ve ticari projelerde konsept tasarımdan ruhsat ve anahtar teslim şantiye yönetimine kadar bütüncül mimarlık hizmeti veriyoruz.',
    stats: [['85+', 'Tamamlanan mimari proje'], ['42.000 m²', 'Tasarlanan & uygulanan alan'], ['A+ Kalite', 'Malzeme & şantiye denetimi']],
    pillars: [
      ['Bağlama Saygı', 'Her yapıyı bulunduğu iklim, ışık yönü ve şehir dokusuna göre kurguluyoruz.'],
      ['3D Görselleştirme', 'Uygulamaya geçmeden önce tüm detayları fotogerçekçi modellerle onaylıyorsunuz.'],
      ['Bütçe & Takvim Disiplini', 'Keşiften teslimata şeffaf metraj, net maliyet ve zamanında teslim.'],
    ],
    servicesH1: 'Mimari tasarım, iç mimarlık ve uygulama hizmetleri.',
    services: [
      ['Konsept & 3D Tasarım', 'm² Bazlı', 'Kat planı yerleşimi, malzeme seçimi ve fotogerçekçi 3B görselleştirme.'],
      ['Anahtar Teslim Uygulama', 'Proje Bazlı', 'Tüm tadilat, mobilya imalatı, aydınlatma ve şantiye kontrolü.'],
      ['Yatırım & Portföy Danışmanlığı', 'Özel', 'Nitelikli gayrimenkul değerleme, dönüşüm fizibilitesi ve proje geliştirme.'],
    ],
    contactH1: 'Mekânınız için ücretsiz ilk keşif görüşmesi.',
    contactLead: 'Arsa, konut veya ticari alan bilgilerinizi paylaşın; mimar ekibimizle tanışma toplantısı planlayalım.',
    contactCta: 'Keşif Randevusu Al →',
  },
  'etkinlik-lansman': {
    photo: 'assets/images/templates/workspace-laptop.webp',
    altPhoto: 'assets/images/templates/editorial-grid.webp',
    aboutEyebrow: 'ETKİNLİK HAKKINDA · TOPLULUK & VİZYON',
    aboutH1: 'Sektörün öncü üreticilerini, tasarımcılarını ve mühendislerini bir araya getiriyoruz.',
    aboutLead: 'İlham verici sahne konuşmalarının ötesinde uygulamalı atölyeler, gerçek vaka analizleri ve nitelikli networking fırsatlarıyla dolu tam günlük bir deneyim.',
    stats: [['800+', 'Seçilmiş katılımcı'], ['12 Konuşmacı', 'Alanında öncü liderler'], ['4 Atölye', 'Canlı uygulamalı oturum']],
    pillars: [
      ['Gerçek Deneyim Paylaşımı', 'Teorik sunumlar yerine sahadan gerçek rakamlar ve dersler.'],
      ['Uygulamalı Atölyeler', 'Kendi bilgisayarınızla katılabileceğiniz canlı tasarım ve kod oturumları.'],
      ['Güçlü Ağ (Networking)', 'Kahve araları ve akşam buluşmasında sektör profesyonelleriyle doğrudan tanışma.'],
    ],
    servicesH1: 'Bilet kategorileri ve sponsorluk paketleri.',
    services: [
      ['Öğrenci & Erken Kayıt', '₺450', 'Tüm ana sahne oturumları, kahve ikramları ve dijital katılım sertifikası.'],
      ['Pro + Atölye Bileti', '₺950', 'Ana sahne + uygulamalı atölyeler + konuşmacı networking alanı erişimi.'],
      ['Kurumsal Ekip & Sponsorluk', 'Özel', '5+ kişilik ekip indirimi, fuaye standı ve marka görünürlük paketleri.'],
    ],
    contactH1: 'Sponsorluk, grup bileti veya konuşmacı başvurusu.',
    contactLead: 'Organizasyon ekibimizle doğrudan iletişime geçin; tüm sorularınıza aynı gün yanıt verelim.',
    contactCta: 'Organizasyona Yaz →',
  },
  'kurs-egitim': {
    photo: 'assets/images/templates/workspace-laptop.webp',
    altPhoto: 'assets/images/templates/cv-portrait.webp',
    aboutEyebrow: 'AKADEMİ HAKKINDA · EĞİTİM MODELİMİZ',
    aboutH1: 'Sadece izleyerek değil, gerçek projeler üreterek öğrenme metodolojisi.',
    aboutLead: 'Güncel sektör beklentilerine göre hazırlanmış pratik dersler, canlı geri bildirimler ve ömür boyu güncellenen müfredatla kariyerinizde somut sıçrama yapın.',
    stats: [['3.500+', 'Mezun öğrenci'], ['42 Ders', 'Adım adım uygulamalı içerik'], ['%98', 'Öğrenci memnuniyet puanı']],
    pillars: [
      ['Proje Temelli Eğitim', 'Her modül sonunda portföyünüze ekleyebileceğiniz gerçek bir proje üretirsiniz.'],
      ['Sürekli Güncel Müfredat', 'Yeni araç ve sürümler çıktıkça dersler ek ücret olmadan güncellenir.'],
      ['Topluluk & Mentorluk', 'Takıldığınız her noktada eğitmen ve mezun topluluğundan hızlı destek.'],
    ],
    servicesH1: 'Eğitim paketleri ve kurumsal atölyeler.',
    services: [
      ['Kendi Hızında Video Eğitim', '₺690', '42 video ders, tüm kaynak dosyalar ve ömür boyu erişim.'],
      ['Canlı Mentorluklu Program', '₺1.850', 'Video eğitim + haftalık canlı proje inceleme + birebir portföy geri bildirimi.'],
      ['Şirket İçi Özel Eğitim', 'Özel', 'Ekipleriniz için özelleştirilmiş 2 günlük uygulamalı workshop programı.'],
    ],
    contactH1: 'Müfredat veya kayıt hakkında sorunuz mu var?',
    contactLead: 'Eğitim danışmanımıza yazın; seviyenize en uygun programı birlikte belirleyelim.',
    contactCta: 'Eğitim Bilgisi İste →',
  },
  'link-in-bio': {
    photo: 'assets/images/templates/cv-portrait.webp',
    isPortrait: true,
    altPhoto: 'assets/images/templates/agency-studio.webp',
    aboutEyebrow: 'BEN KİMİM? · İÇERİK & İŞ BİRLİĞİ',
    aboutH1: 'Dijital içerikler, açık projeler ve yaratıcı marka iş birlikleri.',
    aboutLead: 'Sosyal medya kanallarımda her hafta teknoloji, tasarım ve üretkenlik odaklı içerikler paylaşıyor; seçilmiş markalarla özgün kampanyalar üretiyorum.',
    stats: [['120K+', 'Toplam topluluk erişimi'], ['50+', 'Marka iş birliği'], ['Haftalık', 'Yeni video & bülten']],
    pillars: [
      ['Özgün İçerik', 'Takipçilere gerçek fayda sağlayan samimi ve net anlatım.'],
      ['Çoklu Platform', 'YouTube, Instagram, X ve haftalık bülten üzerinden düzenli erişim.'],
      ['Şeffaf İş Birliği', 'Yalnızca gerçekten kullandığım ve güvendiğim ürünlerle iş ortaklığı.'],
    ],
    servicesH1: 'İş birliği, sponsorluk ve danışmanlık seçenekleri.',
    services: [
      ['Video & Reels Entegrasyonu', 'Teklif', 'Markanızın ürününü gerçek kullanım senaryosuyla anlatan özgün video içerik.'],
      ['Bülten & Topluluk Sponsorluğu', 'Teklif', 'Yüksek açılma oranlı haftalık bültende özel marka tanıtımı.'],
      ['Konuşma & Atölye', 'Özel', 'Üniversite ve kurumsal etkinliklerde davetli konuşmacı / moderatör.'],
    ],
    contactH1: 'İş birliği ve basın talepleri için ulaşın.',
    contactLead: 'Marka kampanyaları, etkinlik davetleri veya proje fikirleri için doğrudan mesaj bırakabilirsiniz.',
    contactCta: 'İş Birliği Mesajı →',
  },
  'hukuk-finans': {
    photo: 'assets/images/templates/agency-studio.webp',
    altPhoto: 'assets/images/templates/cv-portrait.webp',
    aboutEyebrow: 'BÜROMUZ HAKKINDA · KURUMSAL İLKELER',
    aboutH1: 'Önleyici hukuk yaklaşımı, yüksek gizlilik ve şeffaf temsil.',
    aboutLead: '18 yılı aşkın kurumsal tecrübemizle ticari uyuşmazlıklar doğmadan önce riskleri yönetiyor, müvekkillerimize sade ve uygulanabilir hukuki çözümler üretiyoruz.',
    stats: [['18+ Yıl', 'Kurumsal hukuk tecrübesi'], ['250+', 'Şirket & sözleşme danışmanlığı'], ['%100', 'Mesleki gizlilik taahhüdü']],
    pillars: [
      ['Önleyici Danışmanlık', 'Sözleşme ve uyum süreçlerini baştan sağlam kurarak olası riskleri azaltıyoruz.'],
      ['Sektörel Uzmanlık', 'Teknoloji, e-ticaret, sanayi ve finans alanlarında güncel mevzuat takibi.'],
      ['Doğrudan İletişim', 'Tüm süreçlerde sorumlu ortak avukatlarla net ve hızlı bilgilendirme.'],
    ],
    servicesH1: 'Başlıca hukuk ve mali danışmanlık alanlarımız.',
    services: [
      ['Şirketler & Ticaret Hukuku', 'Aylık / Proje', 'Kuruluş, genel kurul, pay sahipleri sözleşmeleri ve ticari sözleşme denetimi.'],
      ['KVKK & Bilişim Hukuku', 'Proje Bazlı', 'Veri envanteri, aydınlatma metinleri, SaaS/lisans sözleşmeleri ve uyum.'],
      ['Dava & Arabuluculuk', 'Dosya Bazlı', 'Ticari davalar, iş hukuku arabuluculuğu ve alternatif uyuşmazlık çözümü.'],
    ],
    contactH1: 'Gizlilik içinde ön görüşme talep edin.',
    contactLead: 'Ofisimizde yüz yüze veya çevrim içi toplantı ile hukuki ihtiyaçlarınızı değerlendirelim.',
    contactCta: 'Randevu Talep Et →',
  },
  'spor-fitness': {
    photo: 'assets/images/templates/fitness-studio.webp',
    altPhoto: 'assets/images/templates/team-creative.webp',
    aboutEyebrow: 'STÜDYO & ANTRENÖR · METODOLOJİ',
    aboutH1: 'Bilimsel antrenman, doğru teknik ve sürdürülebilir yaşam alışkanlığı.',
    aboutLead: 'Geçici şok diyetler veya rastgele hareketler yerine; vücut analizinize, postürünüze ve günlük temponuza göre planlanmış ölçülebilir gelişim sunuyoruz.',
    stats: [['500+', 'Başarılı dönüşüm hikâyesi'], ['1:1', 'Tam odaklı birebir koçluk'], ['07:00–22:00', 'Esnek seans saatleri']],
    pillars: [
      ['Ölçülebilir İlerleme', 'Her 4 haftada bir kapsamlı vücut analizi ve kuvvet takibi.'],
      ['Sakatlık Önleyici Form', 'Tüm egzersizlerde eklem sağlığını koruyan birebir teknik gözetim.'],
      ['Gerçekçi Beslenme', 'Sosyal hayatınızdan kopmadan sürdürebileceğiniz pratik makro kılavuzu.'],
    ],
    servicesH1: 'Birebir PT, duo ve uzaktan koçluk paketleri.',
    services: [
      ['Uzaktan Online Koçluk', '₺1.800/ay', 'Kişiye özel antrenman programı, haftalık video form kontrolü ve makro takibi.'],
      ['Stüdyo Birebir PT (12 Ders)', '₺6.400/ay', 'Özel stüdyoda birebir antrenör eşliğinde 12 seans + InBody analizi.'],
      ['İkili Duo PT Paketi', '₺4.900/kişi', 'Arkadaşınızla birlikte yüksek motivasyonlu ortak özel antrenman.'],
    ],
    contactH1: 'Ücretsiz tanışma ve vücut analizi seansı ayırtın.',
    contactLead: 'Hedefinizi ve uygun günlerinizi yazın; 45 dakikalık başlangıç değerlendirmenizi hemen planlayalım.',
    contactCta: 'Deneme Seansı İste →',
  },
  'fotograf-studyo': {
    photo: 'assets/images/templates/boutique-product.webp',
    altPhoto: 'assets/images/templates/agency-studio.webp',
    aboutEyebrow: 'STÜDYO HAKKINDA · GÖRSEL ANLATIM',
    aboutH1: 'Işık, kompozisyon ve renk disipliniyle markanıza özgün görsel dil.',
    aboutLead: 'Doğal gün ışığı alan yüksek tavanlı stüdyomuzda e-ticaret ürün çekimi, kurumsal portre, mimari mekân ve 4K reklam videosu prodüksiyonları gerçekleştiriyoruz.',
    stats: [['400+', 'Marka & katalog çekimi'], ['48 Saat', 'Hızlı seçki ve rötuş teslimi'], ['4K RAW', 'Sinema sınıfı ekipman']],
    pillars: [
      ['Sanat Yönetimi', 'Çekim öncesi moodboard, fon, aksesuar ve stil planlaması.'],
      ['Tutarlı Renk İşleme', 'Web, katalog ve sosyal medya için kalibre edilmiş profesyonel renk düzenleme.'],
      ['Anahtar Teslim Prodüksiyon', 'Fotoğraf + dikey video (Reels/Shorts) aynı çekim gününde eksiksiz teslim.'],
    ],
    servicesH1: 'Fotoğraf ve video prodüksiyon paketlerimiz.',
    services: [
      ['Yarım Gün Ürün / Portre', '₺8.500', '25 yüksek çözünürlüklü rötuşlu fotoğraf, stüdyo ışığı ve 48 saatte teslim.'],
      ['Tam Gün Marka Prodüksiyonu', '₺16.900', '60+ fotoğraf + 3 adet 4K dikey tanıtım videosu + ticari lisans.'],
      ['Mekân & Mimari Çekim', 'Özel', 'Otel, restoran, klinik ve mimari projeler için yerinde gün ışığı/akşam çekimi.'],
    ],
    contactH1: 'Çekim tarihinizi ve bütçenizi planlayalım.',
    contactLead: 'Ürün sayınızı veya çekim konseptinizi yazın; aynı gün detaylı prodüksiyon teklifi gönderelim.',
    contactCta: 'Çekim Teklifi Al →',
  },
  'dis-klinigi': {
    photo: 'assets/images/templates/clinic-wellness.webp',
    altPhoto: 'assets/images/templates/cv-portrait.webp',
    aboutEyebrow: 'KLİNİĞİMİZ HAKKINDA · DİJİTAL DİŞ HEKİMLİĞİ',
    aboutH1: 'Ağrısız protokoller, 3D dijital tarama ve doğal estetik gülüşler.',
    aboutLead: 'Modern sterilizasyon standartlarına sahip sakin kliniğimizde; dijital ağız içi tarayıcılar ve mikroskobik hassasiyetle uzun ömürlü diş hekimliği tedavileri uyguluyoruz.',
    stats: [['14+ Yıl', 'Klinik & estetik tecrübe'], ['3D Tarama', 'Ölçü kaşıksız dijital model'], ['%100', 'Uluslararası sterilizasyon']],
    pillars: [
      ['Dijital Gülüş Tasarımı', 'Tedaviye başlamadan önce yeni gülüşünüzün dijital provasını görürsünüz.'],
      ['Konforlu & Ağrısız Süreç', 'Modern lokal anestezi teknikleriyle kaygısız muayene deneyimi.'],
      ['Şeffaf Tedavi Planı', 'Süre, malzeme markası ve net bütçe tedavi öncesi yazılı paylaşılır.'],
    ],
    servicesH1: 'Başlıca estetik ve koruyucu diş tedavilerimiz.',
    services: [
      ['Dijital Muayene & Tarama', 'Ön Değerlendirme', '3D ağız içi tarama, panoramik inceleme ve kişiye özel tedavi planı.'],
      ['İmplant & Zirkonyum', 'Uzman Ekip', '3D tomografi rehberliğinde titanyum implant ve doğal ışık geçirgenli kaplama.'],
      ['Şeffaf Plak & Beyazlatma', 'Estetik', 'Telsiz ortodonti şeffaf plakları ve klinik tipi hassasiyet korumalı beyazlatma.'],
    ],
    contactH1: 'İlk muayene randevunuzu hemen oluşturun.',
    contactLead: 'WhatsApp veya telefon üzerinden aynı hafta içinde uygun muayene saatinizi kolayca ayırtabilirsiniz.',
    contactCta: 'Randevu Al →',
  },
  'oto-detailing': {
    photo: 'assets/images/templates/auto-detailing.webp',
    altPhoto: 'assets/images/templates/editorial-grid.webp',
    aboutEyebrow: 'STÜDYOMUZ HAKKINDA · MİKRON HASSASİYET',
    aboutH1: 'Tozsuz klimalı kabin, mikron boya ölçümü ve yazılı garanti standartı.',
    aboutLead: 'Aracınızın fabrika boya değerini koruyarak çok aşamalı çizik giderme, bilgisayarlı kesim TPU PPF ve 9H seramik kaplama uygulamalarını randevulu sistemle gerçekleştiriyoruz.',
    stats: [['1.800+', 'Korunan & yenilenen araç'], ['10 Yıl', 'Yazılı TPU PPF garantisi'], ['0 Falçata', 'Bilgisayarlı plotter kesim']],
    pillars: [
      ['Bilgisayarlı Kesim (Plotter)', 'Aracınızın kaportasına asla bıçak/falçata değmeden milimetrik PPF kesimi.'],
      ['Sertifikalı Ürünler', 'UV sararmasına dirençli, kendi kendini yenileyen uluslararası markalar.'],
      ['Fotoğraflı Süreç Raporu', 'Uygulamanın her aşamasını WhatsApp üzerinden canlı fotoğraflarla takip edin.'],
    ],
    servicesH1: 'Boya koruma, seramik kaplama ve detaylı bakım paketleri.',
    services: [
      ['Detaylı İç + Dış Bakım', '₺4.500', 'Demir tozu temizliği, kil, motor bakımı ve buharlı iç hijyen.'],
      ['3 Yıl Seramik + 3 Kademe Pasta', '₺14.500', 'Hologramsız çizik giderme, çift kat 9H seramik ve cam su itici.'],
      ['Tam Araç TPU PPF Kaplama', '₺58.000', '190 mikron şeffaf kendini yenileyen film + 10 yıl yazılı garanti.'],
    ],
    contactH1: 'Araç modelinizi yazın, 5 dakikada net fiyat alın.',
    contactLead: 'Randevulu çalışma sistemimizle aracınıza özel süre ve fiyat bilgisini hemen paylaşalım.',
    contactCta: 'Hızlı Fiyat Al →',
  },
  'mobil-uygulama': {
    photo: 'assets/images/templates/workspace-laptop.webp',
    altPhoto: 'assets/images/templates/editorial-grid.webp',
    aboutEyebrow: 'HİKÂYEMİZ · SAKİN TEKNOLOJİ',
    aboutH1: 'Dikkatinizi dağıtan değil, odağınızı koruyan akıllı mobil deneyimler.',
    aboutLead: 'Sürekli bildirimlerle yoran uygulamalar yerine; çevrimdışı çalışan, hızlı açılan ve verilerinizi cihazınızda şifreleyen sade üretkenlik araçları geliştiriyoruz.',
    stats: [['120K+', 'Aktif mobil kullanıcı'], ['4.9 / 5', 'App Store & Google Play puanı'], ['%100', 'Reklamsız ve şifreli gizlilik']],
    pillars: [
      ['Çevrimdışı Öncelikli', 'Uçakta veya internetsiz ortamda bile anında çalışır, bağlanınca eşitler.'],
      ['Sıfır Reklam Profili', 'Verileriniz satılmaz; yalnızca sizin cihazlarınız arasında şifreli senkronlanır.'],
      ['Sürekli Gelişim', 'Her ay topluluk önerileriyle daha hızlı ve sade güncellemeler.'],
    ],
    servicesH1: 'Ücretsiz sürüm ve Pro avantajları.',
    services: [
      ['Ücretsiz Temel', '₺0', 'Sınırsız günlük görev, odak zamanlayıcı ve yerel cihaz yedeklemesi.'],
      ['Pro Senkron', '₺79 / ay', 'Tüm cihazlarda anlık bulut senkronu, sınırsız etiket ve takvim entegrasyonu.'],
      ['Takım Paketi', '₺199 / ay', 'Paylaşılan çalışma alanları, ortak hedefler ve öncelikli destek.'],
    ],
    contactH1: 'Destek, basın veya ekip lisansı için ulaşın.',
    contactLead: 'Özellik önerileriniz, teknik sorularınız veya kurumsal ekip lisansları için doğrudan yazın.',
    contactCta: 'Ekibe Yaz →',
  },
  'restoran-qr-menu': {
    photo: 'assets/images/templates/culinary-dining.webp',
    altPhoto: 'assets/images/templates/cafe-artisan.webp',
    aboutEyebrow: 'MUTFAĞIMIZ · MEVSİMSEL AKDENİZ LEZZETLERİ',
    aboutH1: 'Yerel üreticilerden sofranıza ulaşan dürüst ve taze mutfak.',
    aboutLead: 'Menümüzü mevsimin en taze ürünlerine göre yeniliyor, odun fırını ve ağır ateş teknikleriyle samimi bir akşam yemeği deneyimi sunuyoruz.',
    stats: [['100%', 'Yerel & mevsimsel tedarik'], ['45+', 'Özel yemek & içecek seçeneği'], ['4.9 / 5', 'Misafir memnuniyeti']],
    pillars: [
      ['Günlük Taze Mutfak', 'Hiçbir dondurulmuş ürün kullanmadan her sabah sıfırdan hazırlık.'],
      ['Hızlı QR Menü', 'Masadan telefona anında açılan güncel fiyatlı ve alerjen bilgili menü.'],
      ['Özel Davet & Grup', 'Doğum günü ve şirket yemekleri için kişiye özel tadım menüleri.'],
    ],
    servicesH1: 'Mevsimlik menü kategorileri ve özel davet organizasyonları.',
    services: [
      ['Öğle & Akşam Menüsü', '₺320+', 'Odun fırını başlangıçlar, ızgara deniz ürünleri ve şef tabakları.'],
      ['Şefin Tadım Menüsü', '₺1.150', '5 aşamalı özel eşleşmeli mevsimlik gastronomi deneyimi.'],
      ['Grup & Kurumsal Yemek', 'Özel', '15–60 kişilik özel bahçe rezervasyonu ve sabit menü planlaması.'],
    ],
    contactH1: 'Masanızı saniyeler içinde ayırtın.',
    contactLead: 'Akşam yemeği, özel kutlama veya grup rezervasyonu için hemen ulaşın.',
    contactCta: 'Masa Rezervasyonu →',
  },
  'berber-kuafor': {
    photo: 'assets/images/templates/boutique-product.webp',
    altPhoto: 'assets/images/templates/cv-portrait.webp',
    aboutEyebrow: 'STÜDYOMUZ · KİŞİSEL STİL VE BAKIM',
    aboutH1: 'Beklemeden, sakin atmosferde kişiye özel saç ve bakım sanatı.',
    aboutLead: 'Her misafirimize yeterli zamanı ayırabilmek için yalnızca randevulu çalışıyor, saç yapınıza uygun sürdürülebilir kesimler tasarlıyoruz.',
    stats: [['12+ Yıl', 'Uluslararası salon deneyimi'], ['%100', 'Randevulu & beklemesiz hizmet'], ['4.9 / 5', 'Google müşteri puanı']],
    pillars: [
      ['Anatomik Kesim', 'Yüz şekli ve günlük bakım alışkanlığınıza uyumlu doğal formlar.'],
      ['Organik Ürünler', 'Saç derisini yormayan sertifikalı, sülfatsız bakım serileri.'],
      ['Hijyen Standardı', 'Her misafir sonrası tam sterilizasyon ve kişiye özel ekipman.'],
    ],
    servicesH1: 'Saç kesimi, renklendirme ve kişisel bakım paketleri.',
    services: [
      ['Anatomik Kesim & Fön', '₺750', 'Danışmanlık, masajlı yıkama ve yüz hattına özel kesim.'],
      ['Tam Bakım Paketi', '₺1.150', 'Kesim + sakal/kaş tasarımı + buharlı cilt temizliği.'],
      ['Renklendirme & Keratin', '₺2.400', 'Doğal ton geçişleri ve onarıcı bakım uygulaması.'],
    ],
    contactH1: 'Size uygun randevu saatini hemen seçin.',
    contactLead: 'WhatsApp veya telefonla dakikalar içinde randevunuzu kesinleştirebilirsiniz.',
    contactCta: 'Randevu Oluştur →',
  },
  'butik-otel': {
    photo: 'assets/images/templates/architecture-interior.webp',
    altPhoto: 'assets/images/templates/culinary-dining.webp',
    aboutEyebrow: 'HİKÂYEMİZ · DOĞAL TAŞ MİMARİ & DİNGİNLİK',
    aboutH1: 'Şehrin gürültüsünden uzak, samimi ve özenli butik konaklama.',
    aboutLead: 'Doğal taş işçiliğini modern konforla birleştiren odalarımız, bahçemizden gelen serpme kahvaltımız ve sıcak misafirperverliğimizle sizi bekliyoruz.',
    stats: [['14 Oda', 'Sakin ve kalabalıksız atmosfer'], ['4 Dakika', 'Plaja ve sahile yürüyüş mesafesi'], ['9.6 / 10', 'Misafir değerlendirme puanı']],
    pillars: [
      ['Yöresel Kahvaltı', 'Bahçe domatesi, ev yapımı reçeller ve taş fırın ekmeği her sabah dâhil.'],
      ['Doğrudan Fiyat Avantajı', 'Aracı portal komisyonu olmadan en iyi fiyat garantisi.'],
      ['Esnek Check-in', 'Müsaitliğe göre erken giriş ve geç çıkış ayrıcalığı.'],
    ],
    servicesH1: 'Oda, süit ve özel havuzlu villa seçenekleri.',
    services: [
      ['Avlu Deluxe Oda', '₺4.800 / gece', '28 m², özel teras, yüksek hızlı Wi-Fi ve kahvaltı dâhil.'],
      ['Bahçe Jakuzili Süit', '₺6.900 / gece', '44 m², özel bahçe veranda, şömine ve espresso barı.'],
      ['Özel Havuzlu Villa', '₺11.500 / gece', '4 kişilik tam bağımsız taş villa ve özel yüzme havuzu.'],
    ],
    contactH1: 'Tarihinizi yazın, en iyi fiyatı hemen paylaşalım.',
    contactLead: 'Hafta sonu kaçamakları, balayı veya uzun konaklamalar için doğrudan ulaşın.',
    contactCta: 'Müsaitlik Sor →',
  },
  'psikolog-terapi': {
    photo: 'assets/images/templates/cv-portrait.webp',
    isPortrait: true,
    altPhoto: 'assets/images/templates/clinic-wellness.webp',
    aboutEyebrow: 'HAKKIMDA · EĞİTİM & TERAPİ YAKLAŞIMIM',
    aboutH1: 'Bilimsel yöntemler ve etik gizlilikle yanınızdayım.',
    aboutLead: 'Klinik psikoloji yüksek lisans eğitiminin ardından Bilişsel Davranışçı Terapi ve Şema Terapi alanlarında süpervizyonlu yüz yüze ve online seanslar yürütüyorum.',
    stats: [['9+ Yıl', 'Klinik uygulama tecrübesi'], ['2.800+', 'Tamamlanan terapi seansı'], ['%100', 'Etik gizlilik güvencesi']],
    pillars: [
      ['Kanıta Dayalı Terapi', 'Bilimsel etkinliği kanıtlanmış BDT ve Şema Terapi protokolleri.'],
      ['Kesin Gizlilik', 'Tüm görüşme kayıtları ve kimlik bilgileri kesin gizlilik altındadır.'],
      ['Esnek Online Erişim', 'Yurt içi ve yurt dışından düzenli görüntülü terapi desteği.'],
    ],
    servicesH1: 'Bireysel, çift ve çevrim içi terapi görüşmeleri.',
    services: [
      ['Bireysel Terapi (50 dk)', '₺2.200', 'Kaygı, depresyon, stres ve yaşam geçişleri için yüz yüze destek.'],
      ['Online Video Terapi', '₺2.000', 'Şifreli görüntülü görüşme ile her yerden düzenli terapi.'],
      ['Çift & İlişki Danışmanlığı', '₺2.800', '60 dakikalık iletişim, güven ve sınır çalışmaları.'],
    ],
    contactH1: 'İlk görüşme için güvenle iletişime geçin.',
    contactLead: 'Süreç, seans günleri ve müsaitlik hakkında gizlilik içinde bilgi alabilirsiniz.',
    contactCta: 'Görüşme Planla →',
  },
  'veteriner-klinik': {
    photo: 'assets/images/templates/clinic-wellness.webp',
    altPhoto: 'assets/images/templates/team-creative.webp',
    aboutEyebrow: 'KLİNİĞİMİZ · 7/24 SEVGİ DOLU VETERİNER TIP',
    aboutH1: 'Dostlarınızın sağlığı için modern tanı ve şefkatli hekimlik.',
    aboutLead: 'Stres azaltıcı kedi ve köpek ayrı bekleme alanları, hızlı klinik laboratuvar ve nöbetçi hekim kadromuzla her an yanınızdayız.',
    stats: [['7/24', 'Acil veteriner & yoğun bakım'], ['15 dk', 'Hızlı kan & biyokimya sonucu'], ['6.500+', 'Sağlığına kavuşan dost']],
    pillars: [
      ['Ayrı Muayene Odaları', 'Kedi ve köpekler için korkusuz, sakin muayene protokolü.'],
      ['Hızlı Tanı Teknolojisi', 'Dijital röntgen, ultrason ve tam otomatik kan analiz cihazları.'],
      ['Şeffaf Bilgilendirme', 'Her işlem öncesi net tedavi planı ve maliyet paylaşımı.'],
    ],
    servicesH1: 'Koruyucu hekimlik, tanı, cerrahi ve pet bakım hizmetleri.',
    services: [
      ['Genel Muayene & Aşı', '₺950+', 'Detaylı check-up, dijital aşı karnesi ve parazit koruması.'],
      ['Laboratuvar & Röntgen', '₺1.400+', '15 dakikada hemogram, biyokimya ve dijital görüntüleme.'],
      ['Cerrahi & Yatılı Bakım', 'Özel', 'Gaz anestezili güvenli operasyon ve 24 saat hekim gözetimi.'],
    ],
    contactH1: 'Randevu veya acil destek için hemen ulaşın.',
    contactLead: 'Muayene randevusu alabilir veya acil durumlarda nöbetçi hattımızı arayabilirsiniz.',
    contactCta: 'Kliniğe Ulaş →',
  },
  'dugun-organizasyon': {
    photo: 'assets/images/templates/culinary-dining.webp',
    altPhoto: 'assets/images/templates/boutique-product.webp',
    aboutEyebrow: 'HİKÂYEMİZ · BUTİK DAVET & TASARIM ATÖLYESİ',
    aboutH1: 'Her detayı incelikle düşünülmüş, zahmetsiz kutlamalar.',
    aboutLead: 'Sizin yalnızca anın tadını çıkarmanız için çiçek tasarımından ışık kurgusuna, müzikten zaman planına kadar her adımı profesyonelce yönetiyoruz.',
    stats: [['220+', 'Gerçekleşen düğün & davet'], ['15 Kişi', 'Alanında uzman prodüksiyon ekibi'], ['%100', 'Zamanında kusursuz kurulum']],
    pillars: [
      ['Kişiye Özel Konsept', 'Kopya dekorlar yerine çiftin hikâyesine özel renk ve çiçek dili.'],
      ['Tek Noktadan Yönetim', 'Çiçek, ses-ışık, fotoğraf, ikram ve akış koordinasyonu tek ekipte.'],
      ['Şeffaf Bütçe Planı', 'Sürpriz masraflar olmadan kalem kalem sözleşmeli teklif.'],
    ],
    servicesH1: 'Söz, nişan, kır düğünü ve kurumsal davet paketleri.',
    services: [
      ['Söz & Nişan Paketi', '₺24.000', 'Özel arka fon, taze çiçekler, masa tasarımı ve karşılama panosu.'],
      ['Tam Kapsamlı Düğün', '₺78.000', 'Mekân dekoru, ışık tüneli, DJ ve tam gün davet koordinasyonu.'],
      ['Kurumsal Gala & Lansman', 'Özel', 'Markanıza özel sahne, catering ve VIP misafir yönetimi.'],
    ],
    contactH1: 'Davet tarihiniz için müsaitlik ve katalog isteyin.',
    contactLead: 'Tarih, şehir ve davetli sayınızı iletin; 24 saatte size özel sunum hazırlayalım.',
    contactCta: 'Tarih Müsaitliği Sor →',
  },
  'lojistik-nakliyat': {
    photo: 'assets/images/templates/auto-detailing.webp',
    altPhoto: 'assets/images/templates/team-creative.webp',
    aboutEyebrow: 'HAKKIMIZDA · SİGORTALI & SÖZLEŞMELİ TAŞIMA',
    aboutH1: 'Zamanında teslimat, tam sigorta ve eğitimli kadro.',
    aboutLead: 'K3 yetki belgeli kapalı çelik kasa araç filomuz ve sigortalı kadromuzla ev, ofis ve kurumsal lojistik süreçlerinizi sorunsuz tamamlıyoruz.',
    stats: [['81 İl', 'Türkiye geneli ekspres sefer'], ['14.000+', 'Hasarsız tamamlanan taşıma'], ['%100', 'Sözleşmeli & kaskolu güvence']],
    pillars: [
      ['Çok Katmanlı Ambalaj', 'Mobilya ve kırılacak eşyalar için kraft, balonlu naylon ve özel askılı kutular.'],
      ['Sabit Fiyat Sözleşmesi', 'Taşınma günü sürpriz ücret çıkarmayan yazılı ön anlaşma.'],
      ['Kendi Marangoz Ekibimiz', 'Gardırop, yatak ve beyaz eşya söküm-montajı dâhil teslimat.'],
    ],
    servicesH1: 'Evden eve, ofis taşıma ve depolama çözümleri.',
    services: [
      ['Şehir İçi Evden Eve', '₺14.500+', 'Asansörlü, ambalajlı, marangozlu ve sigortalı anahtar teslim taşıma.'],
      ['Ofis & Şirket Transferi', 'Özel', 'Hafta sonu mesai kaybı olmadan IT ve mobilya kurulumu.'],
      ['Şehirler Arası & Depo', 'Özel', 'GPS takipli ekspres taşıma ve 7/24 kameralı eşya depolama.'],
    ],
    contactH1: 'Ücretsiz ekspertiz ve sabit fiyat teklifi alın.',
    contactLead: 'Oda sayısı ve taşınma tarihini yazın, 3 dakikada net fiyat sunalım.',
    contactCta: 'Hızlı Fiyat Al →',
  },
  'emlak-danismani': {
    photo: 'assets/images/templates/architecture-interior.webp',
    altPhoto: 'assets/images/templates/agency-studio.webp',
    aboutEyebrow: 'HAKKIMIZDA · VERİ ODAKLI GAYRİMENKUL DANIŞMANLIĞI',
    aboutH1: 'Doğru değerleme, şeffaf pazarlama ve hızlı tapu kapanışı.',
    aboutLead: 'Taşınmaz Ticareti Yetki Belgeli ekibimizle lüks konut, ticari plazalar ve arsa yatırımlarında alıcı ve satıcıya güvenli danışmanlık sunuyoruz.',
    stats: [['₺1.8B+', 'Tamamlanan işlem hacmi'], ['28 Gün', 'Ortalama satış kapanış süresi'], ['%98', 'Tekrar çalışma ve tavsiye oranı']],
    pillars: [
      ['Gerçek Bölge Verisi', 'Emsal satış analizleriyle ne eksik ne fazla, gerçek piyasa değerlemesi.'],
      ['Profesyonel Pazarlama', 'Mimari fotoğraf, drone çekimi ve seçilmiş yatırımcı ağına sunum.'],
      ['Hukuki & Tapu Takibi', 'Sözleşme, ekspertiz ve tapu devri boyunca birebir refakat.'],
    ],
    servicesH1: 'Satış, kiralama ve yatırım danışmanlığı hizmetlerimiz.',
    services: [
      ['Ücretsiz Mülk Ekspertizi', 'Ücretsiz', 'Bölge emsal raporu ve optimum satış/kira fiyat analizi.'],
      ['Özel Portföy Pazarlama', 'Yetkili', 'Profesyonel çekim, dijital reklam ve nitelikli alıcı filtreleme.'],
      ['Yatırım & Ticari Portföy', 'Özel', 'Yüksek kira getirili ofis, mağaza ve arsa portföy danışmanlığı.'],
    ],
    contactH1: 'Mülkünüzü değerlendirin veya aradığınız evi bulun.',
    contactLead: 'Kriterlerinizi ya da satmak istediğiniz mülkü paylaşın, aynı gün dönüş yapalım.',
    contactCta: 'Ücretsiz Değerleme Al →',
  },
  'diyetisyen-beslenme': {
    photo: 'assets/images/templates/culinary-dining.webp',
    altPhoto: 'assets/images/templates/cv-portrait.webp',
    aboutEyebrow: 'HAKKIMDA · BİLİMSEL & SÜRDÜRÜLEBİLİR BESLENME',
    aboutH1: 'Şok diyetler yerine hayat boyu sürecek dengeli alışkanlıklar.',
    aboutLead: 'Beslenme ve Diyetetik lisans ve klinik uzmanlık eğitimimin ardından 1.500+ danışanın kan değerleri ve yaşam ritmine uygun sağlıklı beslenme yolculuğuna eşlik ettim.',
    stats: [['1.500+', 'Mutlu yüz yüze & online danışan'], ['%94', 'Programı sürdürme başarısı'], ['Haftalık', 'Birebir kontrol & liste güncelleme']],
    pillars: [
      ['Kişiye Özel Liste', 'Sevmediğiniz besinleri zorlamayan, bütçe ve mesai saatlerinize uygun plan.'],
      ['Kan Tahlili Odaklı', 'İnsülin direnci, tiroit ve vitamin dengelerini gözeten bilimsel yaklaşım.'],
      ['Yakın WhatsApp Desteği', 'Restoran seçimi ve günlük sorularınız için ulaşılabilir diyetisyen takibi.'],
    ],
    servicesH1: 'Online diyet, klinik takip ve kurumsal beslenme hizmetleri.',
    services: [
      ['Online Aylık Takip', '₺2.400 / ay', '4 haftalık özel program, görüntülü görüşme ve günlük mesaj desteği.'],
      ['Yüz Yüze Klinik + Analiz', '₺3.200 / ay', 'Profesyonel cihazla yağ-kas ölçümü ve yüz yüze haftalık kontrol.'],
      ['Sporcu & Özel Durumlar', '₺3.600 / ay', 'Maraton, fitness, gebelik veya kronik hastalıklarda tıbbi beslenme.'],
    ],
    contactH1: 'Hedefinizi paylaşın, size en uygun programı seçelim.',
    contactLead: 'İlk ön görüşme veya paket detayları için WhatsApp ya da e-posta ile ulaşın.',
    contactCta: 'Randevu Planla →',
  },
  'cicekci-butik': {
    photo: 'assets/images/templates/boutique-product.webp',
    altPhoto: 'assets/images/templates/cafe-artisan.webp',
    aboutEyebrow: 'ATÖLYEMİZ · MEVSİMSEL ÇİÇEK TASARIMI',
    aboutH1: 'Her buketi özgün bir sanat objesi özeniyle elde bağlıyoruz.',
    aboutLead: 'Sabahın ilk ışıklarında seçtiğimiz taze çiçekleri doğal keten, el yapımı seramik ve sürdürülebilir ambalajlarla bir araya getiriyoruz.',
    stats: [['2 Saat', 'Şehir içi aynı gün hızlı teslim'], ['%100', 'Günlük mezat taze çiçek garantisi'], ['500+', 'Düzenli kurumsal & bireysel müşteri']],
    pillars: [
      ['Fotoğraflı Onay', 'Buketiniz yola çıkmadan önce fotoğrafını WhatsApp üzerinden paylaşıyoruz.'],
      ['Uzun Ömürlü Bakım', 'Her siparişle birlikte tazeliği uzatan çiçek besini ve bakım kartı.'],
      ['Kurumsal Abonelik', 'Ofis, otel ve restoranlar için haftalık yenilenen taze aranjmanlar.'],
    ],
    servicesH1: 'Özel buketler, seramik vazolar ve kurumsal çiçek aboneliği.',
    services: [
      ['Tasarım Buketler', '₺1.450+', 'Mevsimin en canlı çiçekleriyle elde bağlanan modern buketler.'],
      ['Vazolu & Kutulu Seçkiler', '₺2.150+', 'Özel seramik vazo veya hediye kutusu içinde kalıcı sunumlar.'],
      ['Haftalık Ofis Aboneliği', 'Özel', 'Karşılama bankosu ve toplantı odaları için taze haftalık yenileme.'],
    ],
    contactH1: 'Bugün sevdiklerinize taze bir sürpriz gönderin.',
    contactLead: 'Özel renk tercihi, teslimat saati veya kurumsal sipariş için hemen yazın.',
    contactCta: 'Hızlı Sipariş Ver →',
  },
  'oto-galeri-kiralama': {
    photo: 'assets/images/templates/auto-detailing.webp',
    altPhoto: 'assets/images/templates/editorial-grid.webp',
    aboutEyebrow: 'FİLOMUZ · ŞEFFAF & GÜVENLİ ARAÇ KİRALAMA',
    aboutH1: 'Yeni model bakımlı araçlar, net fiyat ve 7/24 kesintisiz destek.',
    aboutLead: 'Her teslimat öncesi detaylı ozon temizliğinden ve yetkili servis kontrolünden geçen araçlarımızla güvenli ve konforlu sürüş sağlıyoruz.',
    stats: [['120+', '2025–2026 model genç araç filosu'], ['7/24', 'Havalimanı teslim & yol yardımı'], ['0 Sürpriz', 'Şeffaf sözleşme & tam kasko']],
    pillars: [
      ['Havalimanında Karşılama', 'Uçağınız indiğinde kapıda beklemeden 5 dakikada anahtar teslimi.'],
      ['Tam Kasko Güvencesi', 'Lastik, cam, far ve mini hasar seçenekleriyle stressiz yolculuk.'],
      ['Kurumsal Filo', 'Şirketler için aylık ve yıllık faturalı esnek filo kiralama.'],
    ],
    servicesH1: 'Günlük, haftalık ve kurumsal araç kiralama seçenekleri.',
    services: [
      ['Ekonomik Sınıf', '₺1.650 / gün', 'Düşük yakıt tüketimli yeni model otomatik şehir içi araçlar.'],
      ['SUV & Aile Segmenti', '₺2.450 / gün', 'Geniş bagaj hacmi, ileri sürüş destek sistemleri ve tam konfor.'],
      ['VIP & Şoförlü Transfer', '₺4.900 / gün', 'Havalimanı VIP karşılama ve günlük özel şoförlü lüks sedan.'],
    ],
    contactH1: 'Tarihinizi yazın, aracınızı 2 dakikada ayırtalım.',
    contactLead: 'Havalimanı veya adrese teslim araç müsaitliği için hemen ulaşın.',
    contactCta: 'Araç Rezerve Et →',
  },
  'yazilim-freelancer': {
    photo: 'assets/images/templates/workspace-laptop.webp',
    altPhoto: 'assets/images/templates/team-creative.webp',
    aboutEyebrow: 'HAKKIMDA · FULL-STACK MÜHENDİSLİK',
    aboutH1: 'Karmaşık iş problemlerini temiz, hızlı ve ölçeklenebilir yazılıma dönüştürüyorum.',
    aboutLead: '8+ yıllık üretim deneyimimle erken aşama girişimlerden büyüyen teknoloji şirketlerine kadar uçtan uca web uygulaması, API ve performans mimarisi kuruyorum.',
    stats: [['8+ Yıl', 'Full-stack ürün mühendisliği'], ['45+', 'Canlıya alınan web & SaaS ürünü'], ['99/100', 'Core Web Vitals standartı']],
    pillars: [
      ['Temiz & Testli Kod', 'TypeScript, otomatik testler ve okunaklı dokümantasyonla devredilebilir mimari.'],
      ['Hızlı İterasyon', 'Haftalık canlı demo ve şeffaf GitHub ilerleme takibi.'],
      ['Doğrudan İletişim', 'Aracı olmadan doğrudan geliştiriciyle net teknik kararlar.'],
    ],
    servicesH1: 'MVP geliştirme, frontend mimarisi ve teknik danışmanlık.',
    services: [
      ['Hızlı MVP Sprint (2 Hafta)', '₺45.000', 'Fikrinizi canlı kullanıcılarla test edebileceğiniz çalışan v1 web ürünü.'],
      ['Tam Kapsamlı Web / SaaS', '₺85.000+', 'Kimlik doğrulama, ödeme, panel ve API dâhil uçtan uca teslim.'],
      ['Kod Denetimi & Danışmanlık', 'Özel', 'Performans iyileştirme, mimari geçiş ve ekip mentorluğu.'],
    ],
    contactH1: 'Bir sonraki yazılım projenizi birlikte hayata geçirelim.',
    contactLead: 'Proje özetinizi veya takviminizi paylaşın, 24 saatte dönüş yapayım.',
    contactCta: 'Teknik Görüşme Al →',
  },
  'oyun-espor-yayinci': {
    photo: 'assets/images/templates/editorial-grid.webp',
    altPhoto: 'assets/images/templates/workspace-laptop.webp',
    aboutEyebrow: 'TOPLULUĞUMUZ · YAYIN & E-SPOR KÜLTÜRÜ',
    aboutH1: 'Eğlence, rekabet ve pozitif oyun topluluğu tek çatı altında.',
    aboutLead: '2021’den bu yana canlı yayınlar, haftalık ödüllü topluluk turnuvaları ve özgün oyun içerikleriyle 180.000+ kişilik aktif bir topluluk büyütüyoruz.',
    stats: [['180K+', 'YouTube, Twitch & Discord takipçi'], ['1.2M+', 'Aylık ortalama video & yayın izlenme'], ['5 Gün', 'Haftalık düzenli canlı yayın']],
    pillars: [
      ['Aktif Discord Topluluğu', 'Takım arkadaşı bulma, özel etkinlikler ve güvenli moderasyon.'],
      ['Ödüllü Turnuvalar', 'Her hafta sonu izleyicilere açık 5v5 rekabetçi ligler.'],
      ['Özgün Marka Entegrasyonu', 'İzleyiciyi sıkmayan, doğal ve yüksek etkileşimli sponsorluk kurguları.'],
    ],
    servicesH1: 'Marka iş birlikleri, sponsorluk ve topluluk etkinlikleri.',
    services: [
      ['Canlı Yayın Entegrasyonu', 'Özel', 'Yayın içi ürün tanıtımı, sabit banner ve topluluk çekilişi.'],
      ['Özel YouTube İçeriği', 'Özel', 'Ürüne özel kurgulanmış yüksek izlenmeli tanıtım veya inceleme videosu.'],
      ['Turnuva İsim Sponsorluğu', 'Özel', 'Marka adına özel ödüllü topluluk turnuvası ve sosyal medya kapsamı.'],
    ],
    contactH1: 'Sponsorluk, basın veya topluluk iş birliği için yazın.',
    contactLead: 'Güncel medya kitimizi ve kampanya müsaitliğini talep edebilirsiniz.',
    contactCta: 'Medya Kiti İste →',
  },
  'pastane-tatlici': {
    photo: 'assets/images/templates/cafe-artisan.webp',
    altPhoto: 'assets/images/templates/culinary-dining.webp',
    aboutEyebrow: 'ATÖLYEMİZ · GERÇEK MALZEME & EL İŞÇİLİĞİ',
    aboutH1: 'Tereyağı, Belçika çikolatası ve sabırla mayalanan artizan tatlılar.',
    aboutLead: 'Hazır karışımlar ve yapay aromalar olmadan; her sabah küçük partiler hâlinde taze kruvasan, tart ve kişiye özel kutlama pastaları üretiyoruz.',
    stats: [['72 Saat', 'Soğuk fermantasyon kruvasan hamuru'], ['%100', 'Gerçek tereyağı & Belçika çikolatası'], ['48 Saat', 'Özel tasarım pasta hazırlık süresi']],
    pillars: [
      ['Günlük Taze Üretim', 'Vitrinimizdeki her ürün o sabah atölyemizde taze pişer.'],
      ['Kişiye Özel Tasarım', 'Doğum günü, baby shower ve nişan için zevkinize özel pasta süsleme.'],
      ['Kurumsal İkram Kutuları', 'Ofis toplantıları ve lansmanlar için şık tatlı & kahve kutuları.'],
    ],
    servicesH1: 'Özel kutlama pastaları, hediye kutuları ve kurumsal ikramlar.',
    services: [
      ['Günlük Vitrin & Kruvasan', '₺195+', 'Fıstıklı, çikolatalı ve bademli taze kruvasan ve tart çeşitleri.'],
      ['Özel Kutlama Pastası', '₺1.850+', '8–20 kişilik taze meyveli, ganajlı ve minimalist tasarım pastalar.'],
      ['Kurumsal İkram & Hediye', 'Özel', 'Logolu kurumsal çikolata kutuları ve etkinlik tatlı masası.'],
    ],
    contactH1: 'Özel pastanız veya ikram kutunuz için hemen yazın.',
    contactLead: 'Teslimat tarihi, kişi sayısı ve aroma tercihinizi paylaşın; hemen planlayalım.',
    contactCta: 'Sipariş Oluştur →',
  },
};

export function buildSmartSubPageHtml({
  starterId = 'hakkimizda',
  customTitle = '',
  tplId = 'ajans-portfoy',
  brand = 'MARKA',
  city = 'İstanbul',
  email = '',
  phone = '',
  navLinksHtml = '',
}) {
  const profile = SECTOR_SUBPAGE_PROFILES[tplId] || SECTOR_SUBPAGE_PROFILES['ajans-portfoy'];
  const cleanBrand = String(brand || 'MARKA').trim().toLocaleUpperCase('tr-TR');
  const cleanCity = String(city || 'İstanbul').trim();
  const cleanEmail = String(email || '').trim();
  const cleanPhone = String(phone || '').trim();
  const waDigits = sanitizePhoneDigits(cleanPhone);
  const safeEmailHref = cleanEmail ? `mailto:${cleanEmail}` : 'mailto:merhaba@sitem.com';
  const safeEmailText = cleanEmail || 'merhaba@sitem.com';
  const safeWaHref = `https://wa.me/${waDigits}`;
  const navInner =
    navLinksHtml ||
    `<a href="index.html">Ana Sayfa</a><a href="hakkimizda.html">Hakkımızda</a><a href="iletisim.html" class="tv-btn">İletişim</a>`;
  const header = `<header class="tv-nav"><div class="tv-wrap tv-nav-in"><a class="tv-logo" href="index.html">${cleanBrand}</a><nav class="tv-links">${navInner}</nav></div></header>`;
  const footer = `<footer class="tv-footer"><div class="tv-wrap tv-nav-in"><span>© 2026 ${cleanBrand} · ${cleanCity}</span><div class="tv-footer-links"><a href="${safeEmailHref}">${safeEmailText}</a><a href="index.html">Ana Sayfaya Dön ↑</a></div></div></footer>`;
  const imgTag = profile.isPortrait
    ? `<div style="text-align:center;"><img class="tv-avatar-lg" src="${profile.photo}" alt="${cleanBrand} görseli"></div>`
    : `<div><img class="tv-photo" src="${profile.photo}" alt="${cleanBrand} görseli"></div>`;

  // 1. HAKKIMIZDA (Context-Aware About Page!)
  if (starterId === 'hakkimizda') {
    const statsHtml = profile.stats
      .map(([num, lbl]) => `<div class="tv-card"><div class="tv-price" style="margin:0 0 4px;">${num}</div><p>${lbl}</p></div>`)
      .join('');
    const pillarsHtml = profile.pillars
      .map(([t, d], i) => `<div class="tv-card"><span class="tv-eyebrow">0${i + 1}</span><h3>${t}</h3><p>${d}</p></div>`)
      .join('');
    return `${header}
<section class="tv-hero">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">${profile.aboutEyebrow}</span>
      <h1 class="tv-h1">${profile.aboutH1}</h1>
      <p class="tv-lead">${profile.aboutLead}</p>
      <div class="tv-actions">
        <a href="${cleanPhone ? safeWaHref : safeEmailHref}" class="tv-btn">${profile.contactCta}</a>
        <a href="index.html" class="tv-btn-ghost">Ana Sayfaya Dön</a>
      </div>
    </div>
    ${imgTag}
  </div>
</section>
<section class="tv-sec">
  <div class="tv-wrap">
    <h2 class="tv-h2">Rakamlarla ${cleanBrand}</h2>
    <div class="tv-grid-3">${statsHtml}</div>
  </div>
</section>
<section class="tv-sec">
  <div class="tv-wrap">
    <h2 class="tv-h2">Çalışma İlkelerimiz</h2>
    <div class="tv-grid-3">${pillarsHtml}</div>
  </div>
</section>
${footer}`;
  }

  // 2. HİZMETLER (Context-Aware Services / Menu / Packages Page!)
  if (starterId === 'hizmetler') {
    const cardsHtml = profile.services
      .map(
        ([name, price, desc], idx) =>
          `<div class="tv-card"${idx === 1 ? ' style="border-color:var(--tv-accent);"' : ''}><h3>${name}</h3><div class="tv-price">${price}</div><p>${desc}</p><a href="iletisim.html" class="${idx === 1 ? 'tv-btn' : 'tv-btn-ghost'}" style="margin-top:16px;width:100%;text-align:center;">${idx === 1 ? profile.contactCta : 'Detay Al'}</a></div>`
      )
      .join('');
    return `${header}
<section class="tv-hero">
  <div class="tv-wrap">
    <span class="tv-eyebrow">${cleanBrand} · HİZMETLER &amp; PAKETLER</span>
    <h1 class="tv-h1">${profile.servicesH1}</h1>
    <p class="tv-lead">Tüm paketler ihtiyacınıza göre esnek şekilde uyarlanabilir. Hızlı bilgi almak için doğrudan iletişime geçebilirsiniz.</p>
  </div>
</section>
<section class="tv-sec">
  <div class="tv-wrap tv-grid-3">${cardsHtml}</div>
</section>
<section class="tv-sec">
  <div class="tv-wrap">
    <div class="tv-cta-box">
      <h2 class="tv-h2">Size özel bir kapsam mı gerekiyor?</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Kısa bilgi bırakın, aynı gün net takvim ve bütçe paylaşalım.</p>
      <a href="${cleanPhone ? safeWaHref : 'iletisim.html'}" class="tv-btn">${profile.contactCta}</a>
    </div>
  </div>
</section>
${footer}`;
  }

  // 3. İLETİŞİM (Context-Aware Contact Page!)
  if (starterId === 'iletisim') {
    return `${header}
<section class="tv-hero">
  <div class="tv-wrap tv-grid-2" style="align-items:start;">
    <div>
      <span class="tv-eyebrow">BİZE ULAŞIN · ${cleanCity.toLocaleUpperCase('tr-TR')}</span>
      <h1 class="tv-h1">${profile.contactH1}</h1>
      <p class="tv-lead">${profile.contactLead}</p>
      <div class="tv-actions">
        <a href="${safeEmailHref}" class="tv-btn">${safeEmailText} →</a>
        <a href="${safeWaHref}" target="_blank" rel="noopener" class="tv-btn-ghost">WhatsApp ile Yaz</a>
      </div>
      <div class="tv-chip-row" style="margin-top:18px;">
        <span class="tv-chip">${cleanCity}</span>
        ${cleanPhone ? `<span class="tv-chip">${cleanPhone}</span>` : ''}
        <span class="tv-chip">Aynı Gün Dönüş</span>
      </div>
    </div>
    <div class="tv-card">
      <h3>Hızlı Mesaj Formu</h3>
      <form onsubmit="event.preventDefault();alert('Mesajınız ${cleanBrand} ekibine iletildi!');">
        <input class="tv-input" type="text" placeholder="Adınız Soyadınız" required>
        <input class="tv-input" type="email" placeholder="E-posta Adresiniz" required>
        <textarea class="tv-input" rows="4" placeholder="Kısa mesajınız veya talebiniz..."></textarea>
        <button type="submit" class="tv-btn" style="width:100%;">${profile.contactCta}</button>
      </form>
    </div>
  </div>
</section>
${footer}`;
  }

  // 4. SMART CUSTOM PAGE (Automatically detects Galeri/Projeler, SSS, Ekibimiz, Blog, or tailored Blank!)
  const titleText = String(customTitle || 'Yeni Sayfa').trim();
  const low = titleText.toLocaleLowerCase('tr-TR');

  if (/(galeri|proje|portf|referans|çalışma|calisma|ürün|urun|menü|menu)/.test(low)) {
    return `${header}
<section class="tv-hero">
  <div class="tv-wrap">
    <span class="tv-eyebrow">${cleanBrand} · ${titleText.toLocaleUpperCase('tr-TR')}</span>
    <h1 class="tv-h1">Seçilmiş ${titleText} vitrinimiz.</h1>
    <p class="tv-lead">Her görsele veya başlığa tıklayarak sağ panelden kendi çalışmalarınızı ve bağlantılarınızı ekleyebilirsiniz.</p>
  </div>
</section>
<section class="tv-sec">
  <div class="tv-wrap">
    <h2 class="tv-h2">Öne Çıkan Seçkiler</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><img class="tv-card-img" src="${profile.photo}" alt="${titleText} 1"><h3>Seçki 01</h3><p>${profile.pillars[0][1]}</p></div>
      <div class="tv-card"><img class="tv-card-img" src="${profile.altPhoto}" alt="${titleText} 2"><h3>Seçki 02</h3><p>${profile.pillars[1][1]}</p></div>
      <div class="tv-card"><img class="tv-card-img" src="assets/images/templates/agency-studio.webp" alt="${titleText} 3"><h3>Seçki 03</h3><p>${profile.pillars[2][1]}</p></div>
    </div>
  </div>
</section>
<section class="tv-sec">
  <div class="tv-wrap">
    <div class="tv-cta-box">
      <h2 class="tv-h2">Benzer bir çalışma mı planlıyorsunuz?</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Kısa bir mesaj bırakın, sizin için en uygun kapsamı birlikte oluşturalım.</p>
      <a href="${cleanPhone ? safeWaHref : safeEmailHref}" class="tv-btn">${profile.contactCta}</a>
    </div>
  </div>
</section>
${footer}`;
  }

  if (/(sss|soru|yardım|yardim|destek)/.test(low)) {
    return `${header}
<section class="tv-hero">
  <div class="tv-wrap">
    <span class="tv-eyebrow">${cleanBrand} · MERAK EDİLENLER</span>
    <h1 class="tv-h1">Sıkça Sorulan Sorular</h1>
    <p class="tv-lead">Süreç, fiyatlandırma ve iletişim hakkında en çok sorulan soruların net yanıtları.</p>
  </div>
</section>
<section class="tv-sec">
  <div class="tv-wrap" style="display:flex;flex-direction:column;gap:12px;">
    <details class="tv-card" open><summary style="font-weight:700;cursor:pointer;">Süreç nasıl başlıyor ve ne kadar sürüyor?</summary><p style="margin-top:8px;">İlk görüşmenin ardından ihtiyaçlarınızı netleştiriyor, aynı gün takvim ve kapsam planını paylaşıyoruz.</p></details>
    <details class="tv-card"><summary style="font-weight:700;cursor:pointer;">Ücretlendirme ve ödeme koşulları nedir?</summary><p style="margin-top:8px;">Tüm paketlerimizde şeffaf ve sabit fiyat sunuyoruz; sürpriz ek maliyet oluşmaz.</p></details>
    <details class="tv-card"><summary style="font-weight:700;cursor:pointer;">Size en hızlı nasıl ulaşabilirim?</summary><p style="margin-top:8px;">İletişim sayfamızdan, e-posta veya WhatsApp üzerinden hafta içi her gün doğrudan ulaşabilirsiniz.</p></details>
  </div>
</section>
${footer}`;
  }

  if (/(ekip|takım|takim|kadromuz|uzman)/.test(low)) {
    return `${header}
<section class="tv-hero">
  <div class="tv-wrap">
    <span class="tv-eyebrow">${cleanBrand} · EKİBİMİZ</span>
    <h1 class="tv-h1">Alanında uzman ve ulaşılabilir ekibimizle tanışın.</h1>
    <p class="tv-lead">Her projede doğrudan deneyimli uzmanlarla çalışırsınız.</p>
  </div>
</section>
<section class="tv-sec">
  <div class="tv-wrap tv-grid-3">
    <div class="tv-card" style="text-align:center;"><img class="tv-avatar" src="assets/images/templates/cv-portrait.webp" alt="Ekip üyesi 1" style="margin:0 auto 12px;"><h3>Kurucu &amp; Lider</h3><p>Strateji, kalite kontrol ve müşteri iletişimi.</p></div>
    <div class="tv-card" style="text-align:center;"><img class="tv-avatar" src="assets/images/templates/cv-portrait.webp" alt="Ekip üyesi 2" style="margin:0 auto 12px;"><h3>Tasarım Uzmanı</h3><p>Görsel kimlik, deneyim ve detay yönetimi.</p></div>
    <div class="tv-card" style="text-align:center;"><img class="tv-avatar" src="assets/images/templates/cv-portrait.webp" alt="Ekip üyesi 3" style="margin:0 auto 12px;"><h3>Operasyon &amp; Destek</h3><p>Hızlı teslimat, takip ve sürekli iyileştirme.</p></div>
  </div>
</section>
${footer}`;
  }

  return `${header}
<section class="tv-hero">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">${cleanBrand} · ${titleText.toLocaleUpperCase('tr-TR')}</span>
      <h1 class="tv-h1">${titleText}</h1>
      <p class="tv-lead">${profile.aboutLead}</p>
      <div class="tv-actions">
        <a href="iletisim.html" class="tv-btn">${profile.contactCta}</a>
        <a href="index.html" class="tv-btn-ghost">Ana Sayfaya Dön</a>
      </div>
    </div>
    ${imgTag}
  </div>
</section>
<section class="tv-sec">
  <div class="tv-wrap tv-grid-3">
    ${profile.pillars.map(([t, d]) => `<div class="tv-card"><h3>${t}</h3><p>${d}</p></div>`).join('')}
  </div>
</section>
${footer}`;
}
