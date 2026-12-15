// Kresba dosky Waveshare ESP32-C6-GEEK podla rozmerov vyrobcu (mm).
// Telo 45 x 24,5 x 9 mm; aktivna plocha displeja 24,91 x 14,86 mm,
// jej pravy okraj 9,60 mm od konca tela (vykres "Outline dimensions").
// USB-A konektor 12 mm siroky, 4,5 mm vysoky, vycnieva ~12 mm.
(function () {
  const L = 45, W = 24.5, H = 9;
  const PLUG = 12, PW = 12, PH = 4.5;
  const AW = 24.91, AH = 14.86;
  const AX = L - 9.6 - AW, AY = (W - AH) / 2;
  let uid = 0;

  function top(screen) {
    const u = 'b' + (uid++);
    const wx = AX - 1.7, wy = AY - 1.7, ww = AW + 3.4, wh = AH + 3.4;
    const px = AX - 0.55, py = AY - 0.55, pw = AW + 1.1, ph = AH + 1.1;
    const grooves = [4.1, 4.9, L - 4.9, L - 4.1].map(x =>
      `<line x1="${x}" y1="0.25" x2="${x}" y2="${W - 0.25}" stroke="#d6d6db" stroke-width="0.16"/>` +
      `<line x1="${x + 0.18}" y1="0.25" x2="${x + 0.18}" y2="${W - 0.25}" stroke="#fff" stroke-width="0.14"/>`).join('');
    return `
<svg viewBox="${-PLUG - 1.5} -2.5 ${PLUG + L + 3} ${W + 7}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${u}body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f6f6f7"/><stop offset="1" stop-color="#e4e4e8"/>
    </linearGradient>
    <linearGradient id="${u}win" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e3e3e7"/><stop offset="1" stop-color="#f7f7f8"/>
    </linearGradient>
    <linearGradient id="${u}metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9a9da3"/><stop offset=".18" stop-color="#e9eaec"/>
      <stop offset=".5" stop-color="#cfd1d5"/><stop offset=".82" stop-color="#f3f4f5"/><stop offset="1" stop-color="#8e9197"/>
    </linearGradient>
    <linearGradient id="${u}glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset=".45" stop-color="#fff" stop-opacity=".03"/>
      <stop offset=".46" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <filter id="${u}sh" x="-20%" y="-30%" width="140%" height="180%"><feGaussianBlur stdDeviation="1.3"/></filter>
  </defs>
  <rect x="-${PLUG - 1}" y="${(W - PW) / 2 + 2}" width="${L + PLUG - 2}" height="${PW + 1}" rx="3" fill="#000" opacity=".16" filter="url(#${u}sh)"/>
  <rect x="1" y="2.2" width="${L - 2}" height="${W}" rx="3" fill="#000" opacity=".20" filter="url(#${u}sh)"/>
  <g>
    <rect x="-${PLUG}" y="${(W - PW) / 2}" width="${PLUG + 1}" height="${PW}" rx=".35" fill="url(#${u}metal)" stroke="#8a8d93" stroke-width=".1"/>
    <rect x="-${PLUG - 2.1}" y="${(W - PW) / 2 + 2.0}" width="2.6" height="2.2" rx=".2" fill="#55585e"/>
    <rect x="-${PLUG - 2.1}" y="${(W + PW) / 2 - 4.2}" width="2.6" height="2.2" rx=".2" fill="#55585e"/>
  </g>
  <rect x="0" y="0" width="${L}" height="${W}" rx="2.4" fill="url(#${u}body)" stroke="#d2d2d7" stroke-width=".14"/>
  ${grooves}
  <rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="1.1" fill="url(#${u}win)" stroke="#d0d0d6" stroke-width=".14"/>
  <rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx=".45" fill="#070708"/>
  <image href="${screen}" x="${AX}" y="${AY}" width="${AW}" height="${AH}" preserveAspectRatio="none" style="image-rendering:pixelated"/>
  <rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx=".45" fill="url(#${u}glass)"/>
</svg>`;
  }

  function side() {
    const u = 'b' + (uid++);
    const hdr = [[9.5, 4.4], [16.3, 4.4], [23.1, 5.6]].map(([x, w]) =>
      `<rect x="${x}" y="3.6" width="${w}" height="3.4" rx=".3" fill="#f2f2f4" stroke="#c9c9cf" stroke-width=".12"/>` +
      `<rect x="${x + 0.6}" y="4.3" width="${w - 1.2}" height="1.9" rx=".2" fill="#3a3b3f"/>`).join('');
    return `
<svg viewBox="${-PLUG - 1.5} -2 ${PLUG + L + 3} ${H + 5}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${u}body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e2e2e6"/>
    </linearGradient>
    <linearGradient id="${u}metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eceef0"/><stop offset=".5" stop-color="#c9cbcf"/><stop offset="1" stop-color="#9a9da3"/>
    </linearGradient>
    <filter id="${u}sh" x="-20%" y="-50%" width="140%" height="250%"><feGaussianBlur stdDeviation=".9"/></filter>
  </defs>
  <ellipse cx="${(L - PLUG) / 2}" cy="${H + 0.9}" rx="${(L + PLUG) / 2}" ry="1" fill="#000" opacity=".22" filter="url(#${u}sh)"/>
  <rect x="-${PLUG}" y="${(H - PH) / 2}" width="${PLUG + 1}" height="${PH}" rx=".3" fill="url(#${u}metal)" stroke="#8a8d93" stroke-width=".1"/>
  <rect x="0" y="0" width="${L}" height="${H}" rx="1.6" fill="url(#${u}body)" stroke="#d2d2d7" stroke-width=".14"/>
  <line x1="0.4" y1="1.3" x2="${L - 0.4}" y2="1.3" stroke="#dcdce1" stroke-width=".12"/>
  ${hdr}
  <rect x="35.2" y="3.2" width="4.6" height="3.6" rx=".6" fill="#ececef" stroke="#c4c4ca" stroke-width=".14"/>
</svg>`;
  }

  // na stranke: kresba nahradi zalozny obrazok <img> vo vnutri [data-board]
  document.querySelectorAll('[data-board]').forEach(el => {
    const alt = el.querySelector('img').alt;
    el.innerHTML = top(el.dataset.board);
    const svg = el.querySelector('svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', alt);
  });
})();
