// Automatic Design Token Extractor (Colors, Typography, Radii, Shadows -> CSS Vars / Tailwind / W3C JSON)

export function initTokensPanel({ onInjectCss, showToast, onRefresh }) {
  const host = document.getElementById('tokens-panel-body');
  const refreshBtn = document.getElementById('tokens-refresh-btn');
  if (!host) return { update: () => {} };

  let lastTokens = null;

  const toCssVars = (t) => {
    const lines = [':root {'];
    (t.colors || []).forEach((c, i) => lines.push(`  --hk-color-${i + 1}: ${c.hex};`));
    (t.radii || []).forEach((r, i) => lines.push(`  --hk-radius-${i + 1}: ${r};`));
    if (t.fonts?.[0]) lines.push(`  --hk-font-primary: '${t.fonts[0]}', system-ui, sans-serif;`);
    lines.push('}');
    return lines.join('\n');
  };

  const toTailwind = (t) => {
    const colors = {};
    (t.colors || []).forEach((c, i) => {
      colors[`brand-${i + 1}`] = c.hex;
    });
    return JSON.stringify(
      {
        theme: {
          extend: {
            colors,
            fontFamily: t.fonts?.[0] ? { display: [t.fonts[0], 'sans-serif'] } : {},
            borderRadius: Object.fromEntries((t.radii || []).map((r, i) => [`r${i + 1}`, r])),
          },
        },
      },
      null,
      2
    );
  };

  const toW3cJson = (t) => {
    const colorGroup = {};
    (t.colors || []).forEach((c, i) => {
      colorGroup[`color-${i + 1}`] = { $value: c.hex, $type: 'color', $extensions: { usageCount: c.count } };
    });
    const radiusGroup = {};
    (t.radii || []).forEach((r, i) => {
      radiusGroup[`radius-${i + 1}`] = { $value: r, $type: 'dimension' };
    });
    return JSON.stringify(
      {
        color: colorGroup,
        radius: radiusGroup,
        typography: {
          families: (t.fonts || []).map((f) => ({ $value: f, $type: 'fontFamily' })),
          sizes: (t.fontSizes || []).map((s) => ({ $value: s, $type: 'dimension' })),
        },
      },
      null,
      2
    );
  };

  const update = (tokens) => {
    lastTokens = tokens;
    if (!tokens || (!tokens.colors?.length && !tokens.fonts?.length)) {
      host.innerHTML =
        '<small style="color:var(--ink-muted);">Önizleme derlendikten sonra renkler, fontlar ve yarıçap token\'ları burada otomatik çıkarılır.</small>';
      return;
    }

    const swatches = (tokens.colors || [])
      .map(
        (c) => `
      <button type="button" class="token-swatch" data-copy-hex="${c.hex}" title="${c.hex} (${c.count} kullanım) — Kopyalamak için tıkla">
        <span class="token-chip" style="background:${c.hex};"></span>
        <span>${c.hex}</span>
      </button>`
      )
      .join('');

    const fontPills = (tokens.fonts || []).map((f) => `<span class="comp-tag">${f}</span>`).join(' ');
    const sizePills = (tokens.fontSizes || []).map((s) => `<span class="kbd">${s}</span>`).join(' ');
    const radPills = (tokens.radii || []).map((r) => `<span class="kbd">${r}</span>`).join(' ');

    host.innerHTML = `
      <div class="explorer-section-lbl" style="margin-top:0;border-top:0;">Çıkarılan Renk Paleti (${tokens.colors?.length || 0})</div>
      <div class="token-swatch-grid">${swatches}</div>

      <div class="explorer-section-lbl">Tipografi &amp; Boyut Ölçeği</div>
      <div style="display:flex;flex-wrap:wrap;gap:5px;">${fontPills || '<small>—</small>'}</div>
      <div style="display:flex;flex-wrap:wrap;gap:4px;">${sizePills || ''}</div>

      <div class="explorer-section-lbl">Köşe Yarıçapları</div>
      <div style="display:flex;flex-wrap:wrap;gap:4px;">${radPills || '<small style="color:var(--ink-muted);">0px</small>'}</div>

      <div class="explorer-section-lbl">Tasarım Sistemi Dışa Aktar</div>
      <div class="comp-actions">
        <button type="button" class="tbtn tbtn-cyan tbtn-xs" id="tok-inject-css">+ :root CSS'e Yaz</button>
        <button type="button" class="tbtn tbtn-xs" id="tok-copy-tw">Tailwind JSON</button>
        <button type="button" class="tbtn tbtn-xs" id="tok-dl-w3c">W3C .JSON İndir</button>
      </div>
      <pre class="lab-code-out" id="tok-preview-out">${toCssVars(tokens)}</pre>
    `;

    host.querySelectorAll('[data-copy-hex]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copyHex);
          showToast(`${btn.dataset.copyHex} kopyalandı ✓`);
        } catch {}
      });
    });

    document.getElementById('tok-inject-css')?.addEventListener('click', () => {
      onInjectCss?.(toCssVars(lastTokens));
    });

    document.getElementById('tok-copy-tw')?.addEventListener('click', async () => {
      const tw = toTailwind(lastTokens);
      const out = document.getElementById('tok-preview-out');
      if (out) out.textContent = tw;
      try {
        await navigator.clipboard.writeText(tw);
        showToast('Tailwind theme.extend JSON kopyalandı ✓');
      } catch {}
    });

    document.getElementById('tok-dl-w3c')?.addEventListener('click', () => {
      const json = toW3cJson(lastTokens);
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'design-tokens-w3c.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('W3C Design Tokens JSON indirildi ✓');
    });
  };

  refreshBtn?.addEventListener('click', () => {
    onRefresh?.();
    showToast('Tasarım token\'ları canlı DOM üzerinden yeniden tarandı ✓');
  });

  return { update };
}
