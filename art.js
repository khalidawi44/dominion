/* Dominion Empire : illustrations originales (figurines, drapeaux, icônes) */
(function () {
  // ---------- uniformes par pays ----------
  const UNI = {
    FR: { u: '#3e5c94', p: '#b0302a', h: 'kepi', hc: '#b0302a', hb: '#2c3f66' },
    DE: { u: '#7c816d', p: '#6a6e5c', h: 'pickel', hc: '#2a2a28' },
    GB: { u: '#8b7b4d', p: '#7d6e43', h: 'brodie', hc: '#6b6a45' },
    AH: { u: '#8d9ba6', p: '#7c8995', h: 'cap', hc: '#6f7d88' },
    RU: { u: '#8a8a5a', p: '#5c5e3a', h: 'cap', hc: '#6a6c40' },
    IT: { u: '#7e8b6d', p: '#6c785c', h: 'adrian', hc: '#5f6b51' },
    OT: { u: '#9d8a5b', p: '#8a784d', h: 'kabalak', hc: '#a88f5c' },
    US: { u: '#706a3f', p: '#625c35', h: 'brodie', hc: '#5a5634' },
    JP: { u: '#9b8b5b', p: '#8a7b4f', h: 'cap', hc: '#7a6c43' },
    ES: { u: '#6f7f8c', p: '#5d6b77', h: 'cap', hc: '#4f5c66' },
    BE: { u: '#3f4b5c', p: '#3a4452', h: 'cap', hc: '#2f3845' },
    RS: { u: '#7d7a55', p: '#6a6747', h: 'cap', hc: '#5d5a3e' },
    GR: { u: '#8f8460', p: '#7c7253', h: 'cap', hc: '#6e6549' },
    BG: { u: '#6f7058', p: '#5f604b', h: 'cap', hc: '#53543f' },
    RO: { u: '#848c6c', p: '#727a5c', h: 'adrian', hc: '#646b50' }
  };
  function uni(c, col) {
    if (UNI[c]) return UNI[c];
    // pays mineurs : kaki teinté de la couleur nationale
    return { u: mix(col, '#7f7650', .55), p: mix(col, '#5d5638', .7), h: 'cap', hc: mix(col, '#4a4630', .6) };
  }
  function hx(c) { const n = parseInt(c.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
  function mix(a, b, t) { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(v * (1 - t) + B[i] * t).toString(16).padStart(2, '0')).join(''); }

  // ---------- drapeaux de 1914 (viewBox 0 0 30 20) ----------
  const tri = (a, b, c, v) => v
    ? `<rect width="10" height="20" fill="${a}"/><rect x="10" width="10" height="20" fill="${b}"/><rect x="20" width="10" height="20" fill="${c}"/>`
    : `<rect width="30" height="6.67" fill="${a}"/><rect y="6.67" width="30" height="6.67" fill="${b}"/><rect y="13.33" width="30" height="6.67" fill="${c}"/>`;
  const nordic = (bg, cr, inner) => `<rect width="30" height="20" fill="${bg}"/><rect x="8" width="5" height="20" fill="${cr}"/><rect y="7.5" width="30" height="5" fill="${cr}"/>${inner ? `<rect x="9.25" width="2.5" height="20" fill="${inner}"/><rect y="8.75" width="30" height="2.5" fill="${inner}"/>` : ''}`;
  const star = (x, y, r, f) => { let d = ''; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(2) + ',' + (y + Math.sin(a) * rr).toFixed(2); } return `<path d="${d}Z" fill="${f}"/>`; };
  const crescent = (x, y, r, f, bg) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/><circle cx="${x + r * .3}" cy="${y}" r="${r * .82}" fill="${bg}"/>`;
  const F = {
    FR: tri('#21468b', '#fff', '#c8102e', 1),
    GB: `<rect width="30" height="20" fill="#012169"/><path d="M0,0L30,20M30,0L0,20" stroke="#fff" stroke-width="4"/><path d="M0,0L30,20M30,0L0,20" stroke="#c8102e" stroke-width="1.4"/><path d="M15,0V20M0,10H30" stroke="#fff" stroke-width="6"/><path d="M15,0V20M0,10H30" stroke="#c8102e" stroke-width="3.4"/>`,
    DE: tri('#111', '#fff', '#d0101e'),
    AH: `<rect width="30" height="20" fill="#fff"/><rect width="15" height="6.67" fill="#c8102e"/><rect y="13.33" width="15" height="6.67" fill="#c8102e"/><rect x="15" width="15" height="6.67" fill="#c8102e"/><rect x="15" y="13.33" width="15" height="6.67" fill="#2e7d32"/><rect x="15" y="6.67" width="15" height="6.67" fill="#fff"/><circle cx="15" cy="10" r="3.2" fill="#e8c44a" stroke="#7a5a12" stroke-width=".5"/>`,
    RU: tri('#fff', '#1c57a5', '#d52b1e'),
    IT: tri('#009246', '#fff', '#ce2b37', 1) + `<rect x="12.6" y="7" width="4.8" height="6" rx="1" fill="#ce2b37" stroke="#1c57a5" stroke-width=".6"/><path d="M15,7.8V12.2M13.4,10H16.6" stroke="#fff" stroke-width="1"/>`,
    OT: `<rect width="30" height="20" fill="#d21f26"/>` + crescent(12.5, 10, 5, '#fff', '#d21f26') + star(18.2, 10, 2.6, '#fff'),
    ES: `<rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/><rect x="7" y="7" width="3.5" height="6" fill="#aa151b" opacity=".8"/>`,
    PT: `<rect width="30" height="20" fill="#da291c"/><rect width="12" height="20" fill="#046a38"/><circle cx="12" cy="10" r="4" fill="#ffe900" stroke="#7a5a12" stroke-width=".5"/><rect x="10.5" y="8" width="3" height="4" fill="#fff" stroke="#da291c" stroke-width=".5"/>`,
    BE: tri('#111', '#fdda24', '#ef3340', 1),
    NL: tri('#ae1c28', '#fff', '#21468b'),
    CH: `<rect width="30" height="20" fill="#d52b1e"/><path d="M15,4.5V15.5M9.5,10H20.5" stroke="#fff" stroke-width="3.6"/>`,
    DK: nordic('#c8102e', '#fff'),
    NO: nordic('#ba0c2f', '#fff', '#00205b'),
    SE: `<rect width="30" height="20" fill="#2b5fae"/><rect width="30" height="20" fill="#006aa7"/><rect x="8" width="4" height="20" fill="#fecc00"/><rect y="8" width="30" height="4" fill="#fecc00"/>`,
    RO: tri('#002b7f', '#fcd116', '#ce1126', 1),
    BG: tri('#fff', '#00966e', '#d62612'),
    RS: tri('#c6363c', '#0c4076', '#fff') + `<rect x="9" y="5" width="5" height="7" rx="1" fill="#c6363c" stroke="#e8c44a" stroke-width=".6"/><path d="M11.5,6V11M9.8,8.5H13.2" stroke="#fff" stroke-width=".9"/>`,
    GR: `<rect width="30" height="20" fill="#0d5eaf"/>${[1, 3, 5, 7].map(i => `<rect y="${i * 2.22}" width="30" height="2.22" fill="#fff"/>`).join('')}<rect width="11.1" height="11.1" fill="#0d5eaf"/><path d="M5.55,0V11.1M0,5.55H11.1" stroke="#fff" stroke-width="2.2"/>`,
    AL: `<rect width="30" height="20" fill="#e41e20"/><path d="M15,4l2,2 3-1-1,3 3,1-3,1 1,3-3-1-2,4-2-4-3,1 1-3-3-1 3-1-1-3 3,1z" fill="#111"/>`,
    ME: `<rect width="30" height="20" fill="#c40308"/><rect x="1" y="1" width="28" height="18" fill="none" stroke="#d4af37" stroke-width="1.2"/><path d="M15,5l2,3 3,-1-1,3 2,2-3,0-1,3-2,-2-2,2-1,-3-3,0 2,-2-1,-3 3,1z" fill="#d4af37"/>`,
    PE: tri('#239f40', '#fff', '#da0000') + `<circle cx="15" cy="10" r="2.6" fill="#e8b33a"/><path d="M12.2,11.8h5.6v.8h-5.6z" fill="#7a5a12"/>`,
    US: `<rect width="30" height="20" fill="#fff"/>${Array.from({ length: 7 }, (_, i) => `<rect y="${i * 2 * 20 / 13}" width="30" height="${20 / 13}" fill="#b22234"/>`).join('')}<rect width="12" height="10.77" fill="#3c3b6e"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${1.2 + (i % 6) * 1.9}" cy="${1.1 + Math.floor(i / 6) * 2.1}" r=".45" fill="#fff"/>`).join('')}`,
    JP: `<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/>`,
    CN: ['#de2910', '#ffde00', '#4a7fd4', '#fff', '#111'].map((c, i) => `<rect y="${i * 4}" width="30" height="4" fill="${c}"/>`).join(''),
    BR: `<rect width="30" height="20" fill="#009c3b"/><path d="M15,2.5L27.5,10L15,17.5L2.5,10Z" fill="#ffdf00"/><circle cx="15" cy="10" r="4.2" fill="#002776"/><path d="M11,9.4Q15,8.4 19,10.6" stroke="#fff" stroke-width=".7" fill="none"/>`,
    AR: tri('#74acdf', '#fff', '#74acdf') + `<circle cx="15" cy="10" r="2.2" fill="#f6b40e"/>`,
    MX: tri('#006847', '#fff', '#ce1126', 1) + `<circle cx="15" cy="10" r="2.4" fill="#8a5a2b"/>`,
    CL: `<rect width="30" height="20" fill="#fff"/><rect y="10" width="30" height="10" fill="#d52b1e"/><rect width="10" height="10" fill="#0039a6"/>` + star(5, 5, 2.6, '#fff'),
    PU: tri('#d91023', '#fff', '#d91023', 1),
    CO: `<rect width="30" height="10" fill="#fcd116"/><rect y="10" width="30" height="5" fill="#003893"/><rect y="15" width="30" height="5" fill="#ce1126"/>`,
    SI: `<rect width="30" height="20" fill="#c8102e"/><path d="M8,13h3v-3c0-2 2-4 5-4h3c2,0 3,1 3,3v1h1v3h-2v-2h-2v3h-2v-3h-4v3h-2v-2h-2z" fill="#fff"/>`,
    ET: tri('#078930', '#fcdd09', '#da121a'),
    AF: `<rect width="30" height="20" fill="#111"/><circle cx="15" cy="10" r="4.5" fill="none" stroke="#fff" stroke-width="1"/><path d="M12.5,11h5v1.5h-5z M13.5,8.5h3v2h-3z" fill="#fff"/>`,
    NJ: `<rect width="30" height="20" fill="#006c35"/><path d="M6,13.5H22l2,-1H6z" fill="#fff"/><path d="M8,7.5h14" stroke="#fff" stroke-width="1.2" stroke-dasharray="1.5 1"/>`
  };
  function flag(code, w = 30, h = 20, cls = '') {
    const body = F[code] || `<rect width="30" height="20" fill="#888"/>`;
    return `<svg class="flg ${cls}" width="${w}" height="${h}" viewBox="0 0 30 20" preserveAspectRatio="none" aria-hidden="true">${body}<rect width="30" height="20" fill="url(#flagShade)"/></svg>`;
  }

  // ---------- figurines (pieds en 0,0 ; hauteur ~48) ----------
  const shadow = (rx = 11) => `<ellipse cx="0" cy="0" rx="${rx}" ry="2.6" fill="rgba(0,0,0,.35)"/>`;
  const HEAD = {
    kepi: `<path d="M-4.2,-37.5 L-3.6,-43 L3.8,-43.6 L4.4,-37.5Z" fill="var(--hc)"/><path d="M-3.6,-43 L3.8,-43.6 L3.9,-42.2 L-3.6,-41.6Z" fill="rgba(0,0,0,.25)"/><path d="M-4.6,-37.8 L6.6,-37.2 L5.6,-36 L-4.4,-36.6Z" fill="#1d1d1d"/><rect x="-4.3" y="-39.4" width="8.6" height="1.9" fill="var(--hb,#2c3f66)"/>`,
    pickel: `<path d="M-4.8,-37.2 Q-4.8,-43.6 0,-43.8 Q4.8,-43.6 4.8,-37.2Z" fill="var(--hc)"/><path d="M-5.5,-37.4 L6.8,-36.8 L6,-35.8 L-5.2,-36.2Z" fill="#1a1a1a"/><path d="M-0.7,-43.6 L0,-49 L0.7,-43.6Z" fill="#c9a54a"/><circle cx="0" cy="-49" r=".8" fill="#e6c77d"/><path d="M-1.6,-41.8 L1.6,-41.8 L1,-39 L-1,-39Z" fill="#c9a54a"/><path d="M2.4,-43 Q4.6,-41 4.6,-37.4" stroke="rgba(255,255,255,.25)" stroke-width=".7" fill="none"/>`,
    brodie: `<ellipse cx="0.4" cy="-38.2" rx="7.4" ry="1.7" fill="var(--hc)"/><path d="M-4.2,-38.4 Q0.3,-44.6 4.8,-38.4Z" fill="var(--hc)"/><path d="M-4.2,-38.4 Q0.3,-44.6 4.8,-38.4" stroke="rgba(0,0,0,.35)" stroke-width=".6" fill="none"/><path d="M1.6,-42.6 Q3.8,-41.2 4.2,-39" stroke="rgba(255,255,255,.3)" stroke-width=".7" fill="none"/>`,
    adrian: `<path d="M-5.2,-37.6 Q-5,-43.6 0,-43.8 Q5,-43.6 5.2,-37.6Z" fill="var(--hc)"/><path d="M-1,-43.8 Q0,-46.4 1,-43.8Z" fill="var(--hc)"/><path d="M-6,-37.8 L7,-37.2 L6.2,-36 L-5.6,-36.4Z" fill="var(--hc)" stroke="rgba(0,0,0,.35)" stroke-width=".5"/><path d="M2.2,-43 Q4.6,-41 4.8,-38" stroke="rgba(255,255,255,.3)" stroke-width=".7" fill="none"/>`,
    cap: `<path d="M-4.6,-37.6 L-4.8,-41.6 Q0,-44.2 5.2,-41.8 L4.8,-37.6Z" fill="var(--hc)"/><path d="M-4.8,-41.6 Q0,-44.2 5.2,-41.8 Q0,-42.6 -4.8,-41.6Z" fill="rgba(0,0,0,.25)"/><path d="M-4.4,-37.8 L7,-37.4 L6,-36.2 L-4.2,-36.6Z" fill="#1d1d1d"/><circle cx="1.2" cy="-39.8" r=".9" fill="#c9a54a"/>`,
    kabalak: `<path d="M-4.6,-37.4 Q-5.4,-43.4 0,-44 Q5.4,-43.4 4.6,-37.4Z" fill="var(--hc)"/><path d="M-4.6,-40.4 Q0,-42 4.6,-40.4 M-4.8,-38.8 Q0,-40.2 4.8,-38.8" stroke="rgba(0,0,0,.3)" stroke-width=".6" fill="none"/>`
  };
  // fantassin : capote, fusil à l'épaule, havresac
  const soldierBody = `
   <path d="M-5.6,-29.6 L-9.2,-28 L-9,-17 L-5.8,-18Z" fill="#5a4630"/>
   <path d="M-4.8,-13.5 L-6,-2.4 L-2.2,-2.4 L-1.1,-12Z" fill="var(--p)"/>
   <path d="M1,-12 L2.6,-2.4 L6.4,-2.4 L4.6,-13.5Z" fill="var(--p)"/>
   <path d="M-4.8,-13.5 L-6,-2.4 L-4.6,-2.4 L-3.6,-12.6Z" fill="rgba(0,0,0,.18)"/>
   <rect x="-6.2" y="-6.4" width="4.2" height="4.2" rx=".6" fill="#6e6248"/>
   <rect x="2.4" y="-6.4" width="4.2" height="4.2" rx=".6" fill="#6e6248"/>
   <path d="M-6.8,-2.6 L-1.8,-2.6 L-1.6,0 L-7.6,0Z" fill="#1c1712"/>
   <path d="M2.2,-2.6 L7.2,-2.6 L8.6,0 L2.2,0Z" fill="#1c1712"/>
   <path d="M-6.8,-30.2 Q-8.4,-20 -7.8,-11.6 L-0.2,-10.6 L8,-11.6 Q8.6,-20 7,-30.2 Q0,-33 -6.8,-30.2Z" fill="var(--u)"/>
   <path d="M0.4,-32 Q5,-31.6 7,-30.2 Q8.6,-20 8,-11.6 L2.6,-11Z" fill="rgba(0,0,0,.2)"/>
   <path d="M-0.2,-31 L-0.2,-11" stroke="rgba(0,0,0,.25)" stroke-width=".6"/>
   <circle cx="-1.2" cy="-27" r=".55" fill="#c9a54a"/><circle cx="-1.2" cy="-23.6" r=".55" fill="#c9a54a"/><circle cx="1.6" cy="-27" r=".55" fill="#c9a54a"/><circle cx="1.6" cy="-23.6" r=".55" fill="#c9a54a"/>
   <rect x="-7.9" y="-20.6" width="16" height="2.2" fill="#4a3522"/>
   <rect x="-5.6" y="-20.4" width="2.6" height="1.8" fill="#6b4f33"/><rect x="2.6" y="-20.4" width="2.6" height="1.8" fill="#6b4f33"/>
   <rect x="-0.9" y="-20.8" width="1.8" height="2.6" fill="#c9a54a"/>
   <path d="M-6.4,-29.4 Q-8.6,-24 -7.4,-17.6 L-4.8,-17.8 Q-5.4,-23.4 -4,-28.4Z" fill="var(--u)" stroke="rgba(0,0,0,.25)" stroke-width=".5"/>
   <circle cx="-6.1" cy="-17.4" r="1.6" fill="#d9a87c"/>
   <path d="M-8.6,-13 L4.6,-45.6" stroke="#5b3a1e" stroke-width="2"/><path d="M-1.2,-31 L4.6,-45.6" stroke="#2a2a2a" stroke-width="1"/><path d="M4.6,-45.6 L5.2,-48.4" stroke="#bfc4c8" stroke-width=".7"/>
   <path d="M6.4,-29.4 Q8.6,-25 6.8,-22 L3.4,-26.4 Q4.6,-28 4.4,-29.6Z" fill="var(--u)" stroke="rgba(0,0,0,.25)" stroke-width=".5"/>
   <circle cx="3.6" cy="-25.6" r="1.6" fill="#d9a87c"/>
   <path d="M-3.8,-31.6 L4,-31.8 L3.4,-29.6 L-3.2,-29.4Z" fill="rgba(0,0,0,.25)"/>
   <rect x="-1.6" y="-34" width="3.2" height="2.6" fill="#c99872"/>
   <ellipse cx="0.2" cy="-36.6" rx="4.1" ry="4.3" fill="#e0b48a"/>
   <path d="M2.6,-36.8 Q4.6,-36.2 4.2,-34.8 Q3.2,-34.6 2.8,-35.6Z" fill="#c99872"/>
   <circle cx="2.2" cy="-37.4" r=".55" fill="#2a1d14"/>
   <path d="M0.4,-34.6 Q2.4,-34 3.6,-34.8" stroke="#5a3a22" stroke-width=".7" fill="none"/>`;
  function infantry(hd) { return shadow(11) + soldierBody + (HEAD[hd] || HEAD.cap); }

  const horse = `
   <path d="M-14,-17 Q-19,-14 -18,-6" stroke="#2e1f14" stroke-width="2.6" fill="none" stroke-linecap="round"/>
   <path d="M-11,-12 L-12.6,-1 L-10.4,-1 L-8.6,-11Z M-6.6,-12 L-6.4,-1 L-4.2,-1 L-4.2,-11Z M7,-12 L8.8,-1 L11,-1 L10,-12.4Z M3,-12 L3,-1 L5.2,-1 L5.6,-11.4Z" fill="#5a3b24"/>
   <path d="M-12.6,-1h2.6v1.2h-3z M-6.6,-1h2.6v1.2h-2.8z M8.6,-1h2.6v1.2h-2.6z M2.8,-1h2.6v1.2h-2.6z" fill="#1a120c"/>
   <path d="M-15,-14 Q-15.6,-21.6 -8,-21.8 L6,-22 Q11.6,-22 12.4,-17 Q12,-11.4 6,-11.2 L-10,-11Q-14.4,-11 -15,-14Z" fill="#7a5235"/>
   <path d="M-15,-14 Q-15,-12 -10,-11 L6,-11.2 Q11,-11.4 12.2,-15 Q5,-13 -15,-14Z" fill="rgba(0,0,0,.22)"/>
   <path d="M7.6,-20.4 L12.6,-31 Q14.6,-33.6 17.4,-32 L20.2,-27.6 Q20.6,-25.6 18.6,-25.6 L15.6,-26.8 L12.4,-17.4Z" fill="#7a5235"/>
   <path d="M12.6,-31 L9.4,-24 L8,-21 L11,-23Z" fill="#3a2516"/>
   <circle cx="16.2" cy="-29.6" r=".7" fill="#120c08"/>
   <path d="M14.6,-32.6 L15.2,-35 L16.4,-32.4Z" fill="#5a3b24"/>`;
  function cavalry(hd) {
    return shadow(16) + horse + `<g transform="translate(-1.6,-6) scale(.86)">
   <path d="M-3,-14 L-6.8,-4.6 L-3.6,-3.6 L-0.4,-12Z" fill="var(--p)"/>
   <path d="M-7.6,-5.4 L-3.6,-3.6 L-4,-1.2 L-8.4,-2.6Z" fill="#1c1712"/>
   <path d="M-6.8,-30.2 Q-8,-20 -6.6,-12.6 L7,-12.6 Q8.4,-20 7,-30.2 Q0,-33 -6.8,-30.2Z" fill="var(--u)"/>
   <path d="M0.4,-32 Q5,-31.6 7,-30.2 Q8.4,-20 7,-12.6 L2.6,-12.6Z" fill="rgba(0,0,0,.2)"/>
   <rect x="-7" y="-20.6" width="14.2" height="2" fill="#4a3522"/>
   <path d="M5.4,-29 Q10,-27 12.4,-25 L11.2,-23.6 Q8,-25 4.6,-26.6Z" fill="var(--u)"/>
   <circle cx="12.2" cy="-24.2" r="1.5" fill="#d9a87c"/>
   <path d="M12.2,-24.2 L21,-38.4" stroke="#d6dadd" stroke-width="1.1" stroke-linecap="round"/><path d="M11.2,-25 L13.2,-23.4" stroke="#c9a54a" stroke-width="1.2"/>
   <rect x="-1.6" y="-34" width="3.2" height="2.6" fill="#c99872"/>
   <ellipse cx="0.2" cy="-36.6" rx="4.1" ry="4.3" fill="#e0b48a"/>
   <circle cx="2.2" cy="-37.4" r=".55" fill="#2a1d14"/>
   ${HEAD[hd] || HEAD.cap}</g>`;
  }
  const artillery = `${shadow(17)}
   <path d="M-16,-3 L-2,-9 L-1,-7 L-15,-1Z" fill="#4a3522"/>
   <path d="M-3,-15.2 L19,-20.6 L19.6,-18.2 L-2.4,-12.6Z" fill="#3b4038"/><path d="M-3,-15.2 L19,-20.6 L19.2,-19.8 L-2.8,-14.4Z" fill="rgba(255,255,255,.18)"/>
   <rect x="18.8" y="-21.6" width="2.2" height="4" rx=".5" fill="#2a2d27"/>
   <path d="M-4,-24 L3,-25.2 L4,-8 L-3.4,-6.6Z" fill="#596052" stroke="#2c3029" stroke-width=".6"/>
   <path d="M-4,-24 L3,-25.2 L3.2,-22.6 L-3.8,-21.4Z" fill="rgba(255,255,255,.15)"/>
   <rect x="-6" y="-15.6" width="9" height="5.4" rx="1" fill="#454b3f"/>
   <circle cx="-1" cy="-7.2" r="7" fill="none" stroke="#5b3a1e" stroke-width="1.8"/>
   <g stroke="#5b3a1e" stroke-width="1">${[0, 30, 60, 90, 120, 150].map(a => `<path d="M${(-1 + Math.cos(a * Math.PI / 180) * 6.4).toFixed(2)},${(-7.2 + Math.sin(a * Math.PI / 180) * 6.4).toFixed(2)} L${(-1 - Math.cos(a * Math.PI / 180) * 6.4).toFixed(2)},${(-7.2 - Math.sin(a * Math.PI / 180) * 6.4).toFixed(2)}"/>`).join('')}</g>
   <circle cx="-1" cy="-7.2" r="7.8" fill="none" stroke="#2a2018" stroke-width=".9"/>
   <circle cx="-1" cy="-7.2" r="1.6" fill="#2a2018"/>
   <g transform="translate(-13,0) scale(.72)">${soldierBody}${'HEADX'}</g>`;
  const tank = (big) => {
    const s = big ? 1.18 : 1;
    return `${shadow(18 * s)}<g transform="scale(${s})">
   <path d="M-17,-2 Q-21,-2 -20,-8 L-14,-19 L13,-19 L20,-9 Q21,-2 16,-2Z" fill="#3a3d32"/>
   <path d="M-17,-3.6 Q-19.6,-3.6 -18.8,-8 L-13.4,-17.4 L12.4,-17.4 L18.6,-8.8 Q19.4,-3.6 15.6,-3.6Z" fill="var(--t)"/>
   <path d="M-13.4,-17.4 L12.4,-17.4 L13.6,-15.6 L-14.4,-15.6Z" fill="rgba(255,255,255,.2)"/>
   ${Array.from({ length: 9 }, (_, i) => `<circle cx="${-14 + i * 3.6}" cy="-5.8" r="1.5" fill="#2a2c24"/>`).join('')}
   <path d="M-16,-3 L16,-3" stroke="#22241e" stroke-width="1.2" stroke-dasharray="1.6 1"/>
   <path d="M-8,-12.6 L8,-12.6 L8,-9.6 L-8,-9.6Z" fill="rgba(0,0,0,.22)"/>
   ${[-6, -2, 2, 6].map(x => `<circle cx="${x}" cy="-14.4" r=".55" fill="#1c1d18"/>`).join('')}
   ${big ? `<path d="M-6,-19 L-5,-25 L6,-25 L7,-19Z" fill="var(--t)" stroke="#2a2c24" stroke-width=".6"/><path d="M6,-23 L18,-24.4 L18,-22.8 L6,-21.6Z" fill="#2a2c24"/>` : `<path d="M-3,-19 L-2.4,-23 L5,-23 L5.6,-19Z" fill="var(--t)" stroke="#2a2c24" stroke-width=".6"/><path d="M5,-21.6 L13,-22.6 L13,-21 L5,-20.2Z" fill="#2a2c24"/>`}
   <rect x="-2" y="-11.6" width="5" height="3" rx=".6" fill="var(--fl)" opacity=".9"/></g>`;
  };
  const plane = (bomber) => bomber
    ? `<ellipse cx="0" cy="2" rx="18" ry="3" fill="rgba(0,0,0,.25)"/>
   <g transform="translate(0,-26)"><rect x="-22" y="-4.6" width="44" height="6" rx="2" fill="var(--t)" stroke="#2a2c24" stroke-width=".6"/><rect x="-22" y="-4.6" width="44" height="1.6" rx="1" fill="rgba(255,255,255,.25)"/>
   <path d="M-2.4,-14 L2.4,-14 L3.2,14 L-3.2,14Z" fill="#6b6650" stroke="#2a2c24" stroke-width=".6"/>
   <rect x="-9" y="10" width="18" height="4" rx="1.4" fill="var(--t)" stroke="#2a2c24" stroke-width=".5"/>
   <ellipse cx="-9" cy="-5.6" rx="2.2" ry="3.6" fill="#3a3a33"/><ellipse cx="9" cy="-5.6" rx="2.2" ry="3.6" fill="#3a3a33"/>
   <path d="M-13,-9.6 L-5,-9.6 M5,-9.6 L13,-9.6" stroke="#9a9a90" stroke-width=".8"/>
   <circle cx="-16" cy="-1.6" r="2.4" fill="var(--fl)" stroke="#fff" stroke-width=".7"/><circle cx="16" cy="-1.6" r="2.4" fill="var(--fl)" stroke="#fff" stroke-width=".7"/></g>`
    : `<ellipse cx="0" cy="2" rx="13" ry="2.6" fill="rgba(0,0,0,.25)"/>
   <g transform="translate(0,-26)"><rect x="-16" y="-3.6" width="32" height="5" rx="2" fill="var(--t)" stroke="#2a2c24" stroke-width=".6"/><rect x="-16" y="-3.6" width="32" height="1.4" rx="1" fill="rgba(255,255,255,.25)"/>
   <rect x="-13" y="2" width="26" height="3.6" rx="1.6" fill="var(--t)" stroke="#2a2c24" stroke-width=".5" opacity=".9"/>
   <path d="M-2,-10 L2,-10 L2.4,12 L-2.4,12Z" fill="#6b6650" stroke="#2a2c24" stroke-width=".6"/>
   <rect x="-6" y="9" width="12" height="3.4" rx="1.2" fill="var(--t)" stroke="#2a2c24" stroke-width=".5"/>
   <path d="M-5,-10.6 L5,-10.6" stroke="#9a9a90" stroke-width="1"/><circle cx="0" cy="-10.4" r="1" fill="#3a3a33"/>
   <circle cx="-11.4" cy="-1" r="2.1" fill="var(--fl)" stroke="#fff" stroke-width=".7"/><circle cx="11.4" cy="-1" r="2.1" fill="var(--fl)" stroke="#fff" stroke-width=".7"/></g>`;
  const water = (w) => `<path d="M${-w},0 q4,-2 8,0 t8,0 t8,0 t8,0 t8,0 t8,0" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1"/>`;
  const ship = (kind) => {
    if (kind === 'sub') return `<ellipse cx="0" cy="0" rx="16" ry="2" fill="rgba(0,0,0,.28)"/>
   <path d="M-18,-3 Q-16,-7 -8,-7 L12,-7 Q19,-7 20,-3Z" fill="#3c4247"/><path d="M-18,-3 Q-16,-7 -8,-7 L12,-7 Q19,-7 20,-3Z" fill="none" stroke="#1d2124" stroke-width=".6"/>
   <path d="M-3,-7 L-2,-13 L5,-13 L6,-7Z" fill="#4a5157"/><path d="M1,-13 L1,-17" stroke="#2a2e31" stroke-width=".8"/>
   <path d="M-18,-3 L20,-3" stroke="rgba(255,255,255,.5)" stroke-width=".8"/>${water(20)}`;
    const big = kind === 'cuir';
    const L = big ? 24 : 19;
    return `<ellipse cx="0" cy="0" rx="${L}" ry="2.4" fill="rgba(0,0,0,.28)"/>
   <path d="M${-L},-6 L${L + 3},-6 L${L - 2},-1 L${-L + 3},-1Z" fill="#59616a"/><path d="M${-L},-6 L${L + 3},-6 L${L + 2},-4.6 L${-L + .6},-4.6Z" fill="rgba(255,255,255,.2)"/>
   <path d="M${-L + 3},-1 L${L - 2},-1" stroke="#7a3226" stroke-width="1.2"/>
   <rect x="-7" y="-11" width="12" height="5" fill="#6c757e" stroke="#3a4046" stroke-width=".5"/>
   <rect x="-2" y="-15" width="5" height="4" fill="#7b848c" stroke="#3a4046" stroke-width=".5"/>
   <rect x="-5.6" y="-18" width="2.6" height="7" fill="#3a3f44"/><rect x="${big ? 6 : 6}" y="-17" width="2.6" height="6" fill="#3a3f44"/>${big ? `<rect x="-11" y="-16" width="2.6" height="5" fill="#3a3f44"/>` : ''}
   <path d="M0,-15 L0,-25 M-3,-22 L3,-22" stroke="#2a2e31" stroke-width=".7"/>
   <rect x="${-L + 4}" y="-8.6" width="${big ? 6 : 4}" height="2.6" rx="1" fill="#4c535a"/><path d="M${-L + 4},-7.6 L${-L - 2},-8.2" stroke="#2a2e31" stroke-width="1.2"/>
   <rect x="${L - 9}" y="-8.6" width="${big ? 6 : 4}" height="2.6" rx="1" fill="#4c535a"/><path d="M${L - 3},-7.6 L${L + 3},-8.2" stroke="#2a2e31" stroke-width="1.2"/>
   ${big ? `<rect x="${-L + 11}" y="-8.4" width="4" height="2.4" rx="1" fill="#4c535a"/><rect x="${L - 15}" y="-8.4" width="4" height="2.4" rx="1" fill="#4c535a"/>` : ''}
   <rect x="${L - 6}" y="-27" width="5" height="3.4" fill="var(--fl)" stroke="#2a2e31" stroke-width=".3"/><path d="M${L - 6},-27 L${L - 6},-6" stroke="#2a2e31" stroke-width=".5"/>
   ${water(L + 4)}`;
  };

  // drapeau de couleur principale (pour cocardes et fanions)
  const FL = { FR: '#21468b', GB: '#c8102e', DE: '#111', AH: '#c8102e', RU: '#1c57a5', IT: '#009246', OT: '#d21f26', US: '#3c3b6e', JP: '#bc002d' };
  const TANKC = { FR: '#7a7a5c', GB: '#6f6448', DE: '#6a6c5c', US: '#5f5a3a', RU: '#5f6342' };

  function sprite(kind, code, col) {
    const U = uni(code, col);
    const fl = FL[code] || col;
    const style = `--u:${U.u};--p:${U.p};--hc:${U.hc};--hb:${U.hb || '#222'};--t:${TANKC[code] || mix(col, '#6a6a50', .6)};--fl:${fl}`;
    let body;
    switch (kind) {
      case 'inf': body = infantry(U.h); break;
      case 'cav': body = cavalry(U.h); break;
      case 'art': body = artillery.replace("'HEADX'", '').replace('HEADX', HEAD[U.h] || HEAD.cap); break;
      case 'tank': body = tank(false); break;
      case 'heavy': body = tank(true); break;
      case 'chas': body = plane(false); break;
      case 'bomb': body = plane(true); break;
      case 'sub': case 'crois': case 'cuir': body = ship(kind); break;
      default: body = infantry(U.h);
    }
    return { style, body };
  }

  // ---------- icônes de ressources ----------
  const RESI = {
    arg: `<circle cx="12" cy="14" r="7.5" fill="#a8843c"/><circle cx="12" cy="12.4" r="7.5" fill="#d9b45a"/><circle cx="12" cy="12.4" r="5.6" fill="none" stroke="#a8843c" stroke-width="1"/><path d="M10.6,9.6h2.8v5.6h-2.8z" fill="#a8843c"/><circle cx="17" cy="9" r="5" fill="#e8c86a" stroke="#a8843c" stroke-width=".8"/>`,
    nou: `<path d="M12,22V7" stroke="#b08a3a" stroke-width="1.6"/>${[0, 1, 2, 3].map(i => `<path d="M12,${8 + i * 3.4}c-3.4,-.4 -4.6,-3.2 -3.8,-4.4 2.6,.2 3.8,2.2 3.8,4.4zm0,0c3.4,-.4 4.6,-3.2 3.8,-4.4 -2.6,.2 -3.8,2.2 -3.8,4.4z" fill="#e2c35a" stroke="#a8843c" stroke-width=".5"/>`).join('')}<path d="M12,7c-1.6,-1.6 -1.4,-4 0,-5 1.4,1 1.6,3.4 0,5z" fill="#e2c35a" stroke="#a8843c" stroke-width=".5"/>`,
    mat: `<path d="M3,17l9,4 9,-4 -9,-4z" fill="#8a9298"/><path d="M3,17v-4l9,4v4z" fill="#5f676d"/><path d="M21,17v-4l-9,4v4z" fill="#727a80"/><path d="M3,13l9,4 9,-4 -9,-4z" fill="#a9b1b6"/><path d="M5,9l7,3 7,-3 -7,-3z" fill="#c09060"/><path d="M5,9v-3l7,3v3z" fill="#8a5f38"/><path d="M19,9v-3l-7,3v3z" fill="#a06f45"/><path d="M5,6l7,3 7,-3 -7,-3z" fill="#d7a874"/>`,
    ene: `<rect x="6" y="4" width="12" height="17" rx="2.4" fill="#4a4e52"/><rect x="6" y="4" width="12" height="17" rx="2.4" fill="none" stroke="#24272a" stroke-width=".8"/><path d="M6,9h12M6,16h12" stroke="#2c2f32" stroke-width="1.4"/><rect x="7.4" y="5" width="2" height="15" rx="1" fill="rgba(255,255,255,.2)"/><path d="M12,10.6c-1.6,1.8 -1.6,3.6 0,4 1.6,-.4 1.6,-2.2 0,-4z" fill="#f0a030"/>`
  };
  function resIcon(k, s = 20) { return `<svg class="ric" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${RESI[k]}</svg>`; }

  // ---------- portrait de général ----------
  function portrait(name, code, col) {
    const U = uni(code || 'FR', col || '#3f6fb5');
    let h = 0; for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const hair = ['#3a2a1e', '#6b6b6b', '#d9d4c8', '#5a3d22'][h % 4];
    const mous = h % 3 !== 0;
    return `<svg class="portrait" viewBox="0 0 60 70"><defs><radialGradient id="pg${h}" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#e9dfc4"/><stop offset="1" stop-color="#a99a72"/></radialGradient></defs>
   <rect width="60" height="70" fill="url(#pg${h})"/>
   <path d="M6,70 Q8,50 30,48 Q52,50 54,70Z" fill="${U.u}"/><path d="M30,48 Q52,50 54,70 L38,70Z" fill="rgba(0,0,0,.2)"/>
   <path d="M22,50 L30,60 L38,50 L36,48 L30,54 L24,48Z" fill="#e8e2d0"/>
   <path d="M14,56 L22,56 L22,60 L14,60Z M38,56 L46,56 L46,60 L38,60Z" fill="#c9a54a"/>
   <circle cx="24" cy="64" r="2" fill="#c9a54a"/><circle cx="24" cy="64" r="1" fill="#b0302a"/>
   <rect x="25" y="40" width="10" height="9" fill="#c99872"/>
   <ellipse cx="30" cy="31" rx="11" ry="13" fill="#e2b68e"/>
   <path d="M19,28 Q19,18 30,17 Q41,18 41,28 Q39,22 30,22 Q21,22 19,28Z" fill="${hair}"/>
   <ellipse cx="25.5" cy="30" rx="1.3" ry="1" fill="#2a1d14"/><ellipse cx="34.5" cy="30" rx="1.3" ry="1" fill="#2a1d14"/>
   <path d="M22.6,26.6 L27.6,27.2 M32.4,27.2 L37.4,26.6" stroke="${hair}" stroke-width="1.4"/>
   <path d="M30,30 L28.6,35.6 L31,35.8" stroke="#b88a66" stroke-width=".9" fill="none"/>
   ${mous ? `<path d="M23.6,38.4 Q30,35.4 36.4,38.4 Q33,37.4 30,38 Q27,37.4 23.6,38.4Z" fill="${hair}"/>` : `<path d="M26.4,39.4 Q30,40.6 33.6,39.4" stroke="#8a5a3a" stroke-width=".9" fill="none"/>`}
   <path d="M17,24 L18,14 Q30,9 42,14 L43,24 Q30,20 17,24Z" fill="${U.hc}"/><path d="M15,24.4 Q30,20 45,24.4 L44,27 Q30,23 16,27Z" fill="#1d1d1d"/>
   <circle cx="30" cy="17" r="2.2" fill="#c9a54a"/>
   <rect width="60" height="70" fill="none" stroke="#7a5a2a" stroke-width="2"/></svg>`;
  }


  // ---------- icônes de bâtiments (viewBox 0 0 24 24) ----------
  const BLD = {
    cas: `<path d="M3,20V11L12,6l9,5v9Z" fill="#9a7b52"/><path d="M3,11L12,6l9,5" fill="none" stroke="#5a3e22" stroke-width="1.4"/><rect x="10" y="14" width="4" height="6" fill="#4a3522"/><rect x="5" y="13" width="3" height="3" fill="#e8d9a8"/><rect x="16" y="13" width="3" height="3" fill="#e8d9a8"/><path d="M12,6V1.5" stroke="#3a2a1a" stroke-width=".9"/><path d="M12,1.5h5l-1.4,1.4 1.4,1.4h-5z" fill="#b0302a"/>`,
    fort: `<path d="M4,21V9h3V6h2v3h2V6h2v3h2V6h2v3h3v12Z" fill="#8f8f86"/><path d="M4,21V9h3V6h2v3h2V6h2v3h2V6h2v3h3v12Z" fill="none" stroke="#4a4a44" stroke-width="1"/><path d="M10,21v-5a2,2 0 0,1 4,0v5Z" fill="#3a3a34"/><path d="M4,13h16" stroke="#6f6f68" stroke-width=".8"/>`,
    usi: `<path d="M2,21V12l5,-3v3l5,-3v3l5,-3V21Z" fill="#9a8a78"/><rect x="17" y="4" width="3.4" height="17" fill="#6f5a48"/><path d="M18.7,4c-1,-2 1,-3 2,-2.6 1.4,-1 3,.4 2,1.8" fill="#bdb6ad"/><rect x="4" y="15" width="2.4" height="2.4" fill="#f0d48a"/><rect x="8.6" y="15" width="2.4" height="2.4" fill="#f0d48a"/><rect x="13" y="15" width="2.4" height="2.4" fill="#f0d48a"/>`,
    rail: `<path d="M7,22L10,2M17,22L14,2" stroke="#5a5a55" stroke-width="1.6"/>${[4, 8, 12, 16, 20].map(y => `<path d="M${6 + (22 - y) * .1},${y}H${18 - (22 - y) * .1}" stroke="#7a5535" stroke-width="1.6"/>`).join('')}`,
    port: `<circle cx="12" cy="5" r="2.2" fill="none" stroke="#2f4a63" stroke-width="1.6"/><path d="M12,7V21M7,11h10M4,15c1,4 4,6 8,6s7,-2 8,-6" fill="none" stroke="#2f4a63" stroke-width="1.8" stroke-linecap="round"/>`,
    aero: `<path d="M2,21V15Q12,8 22,15V21Z" fill="#9a9a90"/><rect x="8" y="16" width="8" height="5" fill="#3a3a34"/><path d="M5,6h14l-2,2H7Z M11,4h2v6h-2z" fill="#5a6a50"/>`,
    hop: `<rect x="3" y="3" width="18" height="18" rx="3" fill="#f4efe2" stroke="#9a9a90"/><path d="M12,7V17M7,12H17" stroke="#c0392b" stroke-width="3.4"/>`
  };
  function bldIcon(k, s = 22) { return `<svg class="bic" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${BLD[k] || ''}</svg>`; }
  // pictos d'unité pour les écussons (couleur = currentColor)
  const GLY = {
    land: `<circle cx="10" cy="5" r="3"/><path d="M5,19l1,-9h8l1,9zM6,4.5h8l-1,-2.5H7z"/>`,
    sea: `<path d="M1,12h18l-3,5H4zM5,12V8h7v4M8,8V4"/>`,
    air: `<path d="M10,1.5l1.6,6.3 6.9,2.9-6.9,1.2-1,5.3 2.2,1.3H7.2l2.2,-1.3-1,-5.3L1.5,10.7l6.9,-2.9z"/>`
  };
  window.ART = { flag, sprite, resIcon, portrait, uni, bldIcon, RESI, BLD, GLY };
})();
