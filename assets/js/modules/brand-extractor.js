// TUVAL v14.0 — Client-Side Photo/Logo to WCAG Brand Color Palette Extractor (Zero API / 100% Private)

function rgbToHex(r, g, b) {
  const h = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${h(r)}${h(g)}${h(b)}`;
}

function rgbToHsl(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h /= 6;
  }
  return { h: h * 360, s, l };
}

function colorDist(a, b) {
  const dr = a.r - b.r;
  const dg = a.g - b.g;
  const db = a.b - b.b;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Görsel okunamadı'));
    img.src = src;
  });
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Dosya okunamadı'));
    reader.readAsDataURL(file);
  });
}

/**
 * Extracts 5 distinct dominant & vibrant brand colors from any uploaded File or image URL.
 * Also suggests the optimal surface mode ('light' | 'warm' | 'dark') based on average luminance & hue.
 */
export async function extractBrandPaletteFromImage(source) {
  const src = source instanceof File || source instanceof Blob ? await fileToDataUrl(source) : String(source || '');
  if (!src) throw new Error('Geçersiz görsel kaynağı');

  const img = await loadImage(src);
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, size, size);

  const { data } = ctx.getImageData(0, 0, size, size);
  const buckets = new Map();
  let lumSum = 0;
  let warmVotes = 0;
  let totalValid = 0;

  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 140) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const { h, s, l } = rgbToHsl(r, g, b);
    lumSum += l;
    if (h < 65 || h > 330) warmVotes++;
    totalValid++;

    // Quantize into 24-step perceptual RGB bins
    const qr = Math.round(r / 24) * 24;
    const qg = Math.round(g / 24) * 24;
    const qb = Math.round(b / 24) * 24;
    const key = `${qr},${qg},${qb}`;
    const entry = buckets.get(key) || { rSum: 0, gSum: 0, bSum: 0, count: 0 };
    entry.rSum += r;
    entry.gSum += g;
    entry.bSum += b;
    entry.count++;
    buckets.set(key, entry);
  }

  const avgLum = totalValid ? lumSum / totalValid : 0.5;
  const isWarm = totalValid ? warmVotes / totalValid > 0.45 : false;
  const suggestedSurface = avgLum < 0.36 ? 'dark' : isWarm ? 'warm' : 'light';

  const candidates = [...buckets.values()]
    .map((e) => {
      const r = e.rSum / e.count;
      const g = e.gSum / e.count;
      const b = e.bSum / e.count;
      const { s, l } = rgbToHsl(r, g, b);
      // Favor saturated, mid-lightness accent colors over pure white/black background pixels
      const lightnessBonus = 1 - Math.abs(l - 0.46) * 1.45;
      const vibrancy = (0.35 + s * 2.4) * Math.max(0.15, lightnessBonus);
      const score = Math.sqrt(e.count) * vibrancy;
      return { r, g, b, s, l, count: e.count, score, hex: rgbToHex(r, g, b) };
    })
    .filter((c) => c.l > 0.1 && c.l < 0.88)
    .sort((a, b) => b.score - a.score);

  const picked = [];
  for (const cand of candidates) {
    if (picked.length >= 5) break;
    if (picked.every((p) => colorDist(p, cand) >= 48)) {
      picked.push(cand);
    }
  }

  if (!picked.length) {
    picked.push({ hex: '#2450e6' }, { hex: '#c84b24' }, { hex: '#1b6e4c' });
  }

  return {
    primaryAccent: picked[0].hex,
    swatches: picked.map((p) => p.hex),
    suggestedSurface,
  };
}
