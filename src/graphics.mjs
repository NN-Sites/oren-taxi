// כל הגרפיקה באתר היא SVG שנכתב כאן: לוגו, אייקונים, מונית, קו רקיע ומפה.

export const Y = '#FFC400';
export const K = '#0B0B0C';

/* ---------- לוגו ----------
   מסלול בצורת M (מולדבסקי): מתחיל בטבעת המוצא (O – אורן) ומסתיים בסיכת היעד, מעל פס משבצות של מונית. */
function checker(x0, y0, cols, rows, size, fill) {
  let d = '';
  for (let r = 0; r < rows; r++) {
    for (let c = r % 2; c < cols; c += 2) {
      d += `M${x0 + c * size} ${y0 + r * size}h${size}v${size}h-${size}z`;
    }
  }
  return `<path fill="${fill}" d="${d}"/>`;
}

export function logoMark({ id = 'lg', cls = '', size = null } = {}) {
  const dim = size ? ` width="${size}" height="${size}"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" class="${cls}" viewBox="0 0 96 96"${dim} aria-hidden="true" focusable="false">
<clipPath id="${id}"><rect width="96" height="96" rx="24"/></clipPath>
<g clip-path="url(#${id})"><rect width="96" height="96" fill="${Y}"/>${checker(0, 80, 12, 2, 8, K)}</g>
<path class="logo-route" pathLength="100" d="M20 58V30l26 22 22-18" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
<circle class="logo-from" cx="20" cy="58" r="7.500" fill="#fff" stroke="${K}" stroke-width="5"/>
<g class="logo-to"><path d="M73 67C67 56 59 46 59 35a14 14 0 0 1 28 0c0 11-8 21-14 32z" fill="${K}"/><circle cx="73" cy="35" r="5.500" fill="#fff"/></g>
</svg>`;
}

/* ---------- אייקונים ---------- */
const line = {
  car: '<path d="M3.500 17v-5l2.200-5.200A2 2 0 0 1 7.600 5.500h8.800a2 2 0 0 1 1.900 1.300L20.500 12v5h-17zM3.500 12h17M6.500 17v2M17.500 17v2M7 14.500h.01M17 14.500h.01"/>',
  plane: '<path d="M10.5 3.8a1.5 1.5 0 0 1 3 0V9l7 4.2v2.1l-7-2.2v4.6l2.3 1.8v1.7L12 20l-3.8 1.200v-1.7l2.3-1.8v-4.6l-7 2.2v-2.1l7-4.2z"/>',
  road: '<path d="M8 3 4 21M16 3l4 18M12 4v3M12 10.500v3M12 17v3"/>',
  glass: '<path d="M5 4h14l-7 8zM12 12v7M8 20h8M15.500 8h-7"/>',
  medical: '<rect x="3.500" y="3.500" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>',
  repeat: '<path d="M17 3.500 20.500 7 17 10.500M3.500 12v-1a4 4 0 0 1 4-4h13M7 20.500 3.500 17 7 13.500M20.500 12v1a4 4 0 0 1-4 4h-13"/>',
  box: '<path d="m12 3 8.500 4.500v9L12 21l-8.500-4.500v-9zM3.500 7.500 12 12l8.500-4.500M12 12v9M7.700 5.300l8.600 4.500"/>',
  chat: '<path d="M4 5.500h16v11H9.500L4 20.500zM8.500 11h.01M12 11h.01M15.500 11h.01"/>',
  calendar: '<rect x="3.500" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4M8.500 14.500l2.500 2 4.500-4"/>',
  tag: '<path d="M3.500 12.500V4h8.500l8.500 8.500-8.500 8.500zM8 8.500h.01"/>',
  globe: '<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c5 5 5 12 0 17-5-5-5-12 0-17"/>',
  home: '<path d="m3.500 11 8.500-7.500 8.500 7.500M6 9.500V20h12V9.500M10 20v-5h4v5"/>',
  phone: '<path d="M6.600 3.500h3l1.500 4.500-2.200 1.600a12 12 0 0 0 5.500 5.500l1.600-2.200 4.500 1.500v3a3 3 0 0 1-3.200 3A15.500 15.500 0 0 1 3.600 6.700a3 3 0 0 1 3-3.200Z"/>',
  contact: '<circle cx="10" cy="8" r="4"/><path d="M3 20.500c0-4 3-6.500 7-6.500 1.700 0 3.200.5 4.400 1.300M18 14v7M14.500 17.500h7"/>',
  access: '<circle cx="12" cy="4.500" r="1.800"/><path d="M4 8.500c5 1.600 11 1.600 16 0M12 10v5m0 0-3.500 6M12 15l3.500 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m4.500 12.500 5 5 10-11"/>',
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  up: '<path d="M12 20V5M6 11l6-6 6 6"/>',
  pin: '<path d="M12 21s7-6.2 7-11.500a7 7 0 0 0-14 0C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>',
  send: '<path d="M20.500 3.500 3.500 10l6.500 3 3 7zM10 13l5-5"/>',
};

const WA_PATH = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z';

export function sprite() {
  const symbols = Object.entries(line)
    .map(([n, p]) => `<symbol id="i-${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</symbol>`)
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" class="sprite" aria-hidden="true" focusable="false">${symbols}<symbol id="i-wa" viewBox="0 0 24 24" fill="currentColor"><path d="${WA_PATH}"/></symbol></svg>`;
}

export const icon = (name, cls = '') =>
  `<svg class="ic ${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;

/* ---------- מונית ---------- */
function wheel(cx) {
  let spokes = '';
  for (let i = 0; i < 5; i++) spokes += `<path d="M${cx} 150v-14" transform="rotate(${i * 72} ${cx} 150)"/>`;
  return `<circle cx="${cx}" cy="150" r="29" fill="#050506" stroke="#3a3a42" stroke-width="3"/>
<g class="wheel"><circle cx="${cx}" cy="150" r="17" fill="#d9d9de"/><g stroke="#3a3a42" stroke-width="4.5" stroke-linecap="round">${spokes}</g><circle cx="${cx}" cy="150" r="5" fill="${Y}"/></g>`;
}

export function taxi() {
  return `<svg xmlns="http://www.w3.org/2000/svg" class="taxi" viewBox="0 0 540 190" aria-hidden="true" focusable="false">
<defs>
<linearGradient id="beam" x1="0" x2="1"><stop offset="0" stop-color="#fff3b0" stop-opacity=".55"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient>
<linearGradient id="paint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD83D"/><stop offset=".55" stop-color="#FFC400"/><stop offset="1" stop-color="#D99E00"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a5160"/><stop offset="1" stop-color="#121317"/></linearGradient>
</defs>
<ellipse cx="212" cy="178" rx="212" ry="9" fill="#000" opacity=".55"/>
<path class="beam" d="M404 108 540 82v88L404 124z" fill="url(#beam)"/>
<path d="M20 150c-6 0-9-4-9-11l2-28c1-12 11-18 26-20l53-6 40-40c8-8 18-11 31-11h96c14 0 24 4 34 14l37 40 49 8c18 3 28 13 29 27v16c0 7-4 11-11 11z" fill="url(#paint)"/>
<path d="M146 52l-34 34h84V46h-33c-7 0-12 2-17 6zM208 46v40h104l-31-32c-6-6-13-8-23-8z" fill="url(#glass)" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
<path d="M160 52l-26 30h14l26-32zM232 50l-12 32h10l12-32z" fill="#fff" opacity=".16"/>
<rect x="30" y="102" width="356" height="18" rx="3" fill="#fff"/>
<svg x="30" y="102" width="356" height="18" viewBox="0 0 360 18" preserveAspectRatio="none">${checker(0, 0, 40, 2, 9, K)}</svg>
<path d="M202 90v56M110 92c-3 20-2 38 2 54M302 92c4 18 5 36 2 52" stroke="#9a7000" stroke-width="2" fill="none" opacity=".7"/>
<path d="M172 96h18M262 96h18" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
<path d="M313 86c8-6 17-5 18 2l-1 7-18-2z" fill="${K}"/>
<path d="M392 104c9 2 15 7 17 14l-19-2z" fill="#fff6c9"/>
<path d="M13 106h9l-1 18h-9z" fill="#ff5a36"/>
<path d="M11 136h30M378 136h32" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
<circle cx="96" cy="150" r="36" fill="${K}"/><circle cx="322" cy="150" r="36" fill="${K}"/>
${wheel(96)}${wheel(322)}
<g class="roof"><path d="M178 34l8-22h50l8 22z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><text class="roof-text" x="211" y="29" text-anchor="middle" font-family="Heebo,Arial,sans-serif" font-weight="900" font-size="16" letter-spacing="1.5" fill="${K}" direction="ltr">TAXI</text></g>
</svg>`;
}

export function scene(alt) {
  return `<div class="scene" role="img" aria-label="${alt}" data-pause>
<div class="layer city-far"></div><div class="layer city-near"></div>
<div class="road"><div class="road-line"></div></div>
<div class="car"><div class="speed"><i></i><i></i><i></i></div><div class="car-bob">${taxi()}</div></div>
</div>`;
}

/* ---------- קו רקיע (אריח שחוזר על עצמו) ---------- */
export function skyline({ seed, minH, maxH, fill, windows }) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const W = 600, H = 220;
  let x = 0, out = '', lit = '';
  while (x < W) {
    const w = Math.min(W - x, 34 + Math.floor(rnd() * 46));
    const h = minH + Math.floor(rnd() * (maxH - minH));
    out += `M${x} ${H}V${H - h}h${w}V${H}z`;
    if (rnd() > 0.7 && w > 40) out += `M${x + w / 2 - 1} ${H - h}v-16h2v16z`;
    if (windows) {
      for (let wy = H - h + 10; wy < H - 14; wy += 15) {
        for (let wx = x + 8; wx < x + w - 10; wx += 13) {
          if (rnd() > 0.74) lit += `M${wx} ${wy}h5v7h-5z`;
        }
      }
    }
    x += w + (rnd() > 0.8 ? 8 : 0);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path fill="${fill}" d="${out}"/>${lit ? `<path fill="${Y}" opacity=".55" d="${lit}"/>` : ''}</svg>`;
}

/* ---------- מפה סכמטית לפי קואורדינטות מקורבות ---------- */
export function areaMap(t, lang) {
  const px = (lon) => Math.round((lon - 34.6) * 1765);
  const py = (lat) => Math.round((32.04 - lat) * 2081);
  const L = {
    he: { gan: 'גן יבנה', ged: 'גדרה', reh: 'רחובות', nes: 'נס ציונה', ash: 'אשדוד', sea: 'הים התיכון' },
    ru: { gan: 'Ган-Явне', ged: 'Гедера', reh: 'Реховот', nes: 'Нес-Циона', ash: 'Ашдод', sea: 'Средиземное море' },
    en: { gan: 'Gan Yavne', ged: 'Gedera', reh: 'Rehovot', nes: 'Ness Ziona', ash: 'Ashdod', sea: 'Mediterranean Sea' },
  }[lang];
  const places = [
    [34.708, 31.787, L.gan, 0, 26], [34.778, 31.813, L.ged, 0, 26], [34.811, 31.894, L.reh, 48, 6],
    [34.799, 31.929, L.nes, 62, 4], [34.655, 31.802, L.ash, 4, 28], [34.718, 31.82, '', 0, 0], [34.693, 31.822, '', 0, 0],
  ];
  const dots = places
    .map(([lo, la, n, dx, dy]) => `<circle cx="${px(lo)}" cy="${py(la)}" r="6"/>${n ? `<text x="${px(lo) + dx}" y="${py(la) + dy}">${n}</text>` : ''}`)
    .join('');
  const coast = [[34.612, 31.755], [34.638, 31.81], [34.678, 31.872], [34.702, 31.93], [34.729, 31.985], [34.752, 32.045]]
    .map(([lo, la]) => `${px(lo)} ${py(la)}`);
  const y = [px(34.739), py(31.877)];
  const a = [px(34.883), py(32.005)];
  const route = `M${y[0]} ${y[1]}C${y[0] + 40} ${y[1] - 30} ${px(34.775)} ${py(31.95)} ${px(34.82)} ${py(31.958)}S${a[0] - 20} ${a[1] + 60} ${a[0]} ${a[1]}`;
  return `<svg class="map" viewBox="0 0 600 600" role="img" aria-label="${t.mapAlt}" direction="ltr">
<defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0v40" fill="none" stroke="#fff" stroke-opacity=".06"/></pattern></defs>
<rect width="600" height="600" fill="url(#grid)"/>
<path class="sea" d="M0 0H${coast[coast.length - 1]}L${coast.slice(0, -1).reverse().join(' ')} 0 600Z"/>
<text class="sea-label" transform="translate(70 230) rotate(-62)" text-anchor="middle">${L.sea}</text>
<g class="places">${dots}</g>
<path class="route-bg" d="${route}"/>
<path class="route" pathLength="100" d="${route}"/>
<g class="map-car"><circle r="13" fill="#fff"/><circle r="6" fill="${K}"/><animateMotion dur="5s" repeatCount="indefinite" path="${route}"/></g>
<g transform="translate(${y[0]} ${y[1]})"><circle class="ping" r="18"/><circle r="12" fill="${Y}" stroke="${K}" stroke-width="4"/><g transform="translate(26 16)"><rect x="-8" y="-20" width="${t.from.length * 15 + 26}" height="34" rx="10" fill="${Y}"/><text class="tag" x="${(t.from.length * 15 + 10) / 2}" y="4" text-anchor="middle">${t.from}</text></g></g>
<g transform="translate(${a[0]} ${a[1]})"><circle r="26" fill="#fff"/><use href="#i-plane" x="-17" y="-17" width="34" height="34" color="${K}" transform="rotate(35)"/><g transform="translate(-44 8)"><rect x="-${t.to.length * 13 + 22}" y="-18" width="${t.to.length * 13 + 26}" height="34" rx="10" fill="#fff"/><text class="tag" x="-${(t.to.length * 13 + 22) / 2 - 2}" y="6" text-anchor="middle">${t.to}</text></g></g>
</svg>`;
}
