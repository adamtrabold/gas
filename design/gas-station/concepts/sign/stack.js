// Round four: the stacked sign, drawn as an object. Helpers from riff3.js.
// Round three: randomness as the idea, the full name in two voices. Helpers from riff.js (round two).
// Round two: six riffs on the sign, lit at night. Helpers copied from draw.js (round one).
// Generates the three sign options, day and night, as SVG front elevations.
// Metres in, pixels out. x east (right), u up. Pole foot at x 0, u 0.
const fs = require('fs');
const OUT = '/home/user/gas/design/gas-station/concepts/sign/';
const W = 600, H = 1100, S = 76, X0 = 300, GY = 1010;
const px = x => +(X0 + x * S).toFixed(1), py = u => +(GY - u * S).toFixed(1);
const P = (x, u) => `${px(x)},${py(u)}`;

// ---- letters: single-stroke paths in a 10 x 13 box, drawn as tubes ----
const GL = {
  T: 'M0,0 H10 M5,0 V13',
  R: 'M0,13 V0 H6 Q10,0 10,3.5 Q10,7 6,7 H0 M5.5,7 L10,13',
  A: 'M0,13 L5,0 L10,13 M2.1,8.2 H7.9',
  B: 'M0,6.4 V0 H5.5 Q9,0 9,3.2 Q9,6.4 5.5,6.4 H0 V13 H6 Q10,13 10,9.7 Q10,6.4 6,6.4',
  O: 'M3,0 H7 Q10,0 10,3 V10 Q10,13 7,13 H3 Q0,13 0,10 V3 Q0,0 3,0 Z',
  L: 'M0,0 V13 H10',
  D: 'M0,0 V13 H5 Q10,13 10,8 V5 Q10,0 5,0 Z',
};
const NAME = 'TRABOLD';
// a letter placed with its box: centre x, u of its top, width w and height h in metres
function letterT(ch, cx, utop, w, h) {
  const sx = w * S / 10, sy = h * S / 13;
  return `translate(${px(cx - w / 2)},${py(utop)}) scale(${sx.toFixed(3)},${sy.toFixed(3)})`;
}
// the double tube: a wide line with its middle taken out, so two parallel lines. In the letter's own units.
function tube(ch, tr, o) {
  const d = (o.gl || GL)[ch];
  const { outer, inner, col, bg, dash, extra = '' } = o;
  return `<g transform="${tr}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}>` +
    `<path d="${d}" stroke="${col}" stroke-width="${outer}" ${dash ? `stroke-dasharray="${dash}"` : ''} vector-effect="none"/>` +
    `<path d="${d}" stroke="${bg}" stroke-width="${inner}"/></g>`;
}

// ---- polyline helpers ----
function seg(pts) { const out = []; let L = 0; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]); out.push({ a, b, l, L }); L += l; } return { out, L }; }
function sample(pts, step, off = 0, start = 0) {
  const { out, L } = seg(pts); const r = [];
  for (let s = start; s <= L + 1e-6; s += step) {
    const g = out.find(g => s <= g.L + g.l + 1e-6) || out[out.length - 1];
    const t = (s - g.L) / g.l, dx = (g.b[0] - g.a[0]) / g.l, du = (g.b[1] - g.a[1]) / g.l;
    r.push([g.a[0] + dx * g.l * t + -du * off, g.a[1] + du * g.l * t + dx * off]);
  }
  return r;
}
const pathOf = pts => 'M' + pts.map(p => P(p[0], p[1])).join(' L');
function headTri(E, d, half, len) { const n = [-d[1], d[0]]; return [[E[0] + n[0] * half, E[1] + n[1] * half], [E[0] + d[0] * len, E[1] + d[1] * len], [E[0] - n[0] * half, E[1] - n[1] * half]]; }
const norm = v => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l]; };
const poly = (pts, attrs) => `<polygon points="${pts.map(p => P(p[0], p[1])).join(' ')}" ${attrs}/>`;
const rect = (x0, u0, x1, u1, attrs) => `<rect x="${px(Math.min(x0, x1))}" y="${py(Math.max(u0, u1))}" width="${(Math.abs(x1 - x0) * S).toFixed(1)}" height="${(Math.abs(u1 - u0) * S).toFixed(1)}" ${attrs}/>`;
// a stable random stream (no Math.random: the pictures must repeat)
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

// ---- tones (grey here becomes grain through the filter) ----
const DAY = { sky: '#f6f6f6', ground: '#bdbdbd', paint: '#3a3a3a', letter: '#e8e8e8', tubeD: '#5a5a5a', pole: '#8a8a8a', poleSh: '#5e5e5e', stone: '#c9c9c9', joint: '#8f8f8f', bulb: '#d6d6d6', bulbRim: '#333', ink: '#111' };

// ---- the scale things: a person and the pump ----
function person(x, night) {
  const c = night ? '#707070' : '#2a2a2a', u = v => py(v);
  return `<g fill="${c}" >` +
    `<circle cx="${px(x)}" cy="${u(1.63)}" r="${(.11 * S).toFixed(1)}"/>` +
    `<path d="M${P(x - .2, 1.48)} L${P(x + .2, 1.48)} L${P(x + .17, .86)} L${P(x + .12, 0)} L${P(x + .03, 0)} L${P(x, .8)} L${P(x - .03, 0)} L${P(x - .12, 0)} L${P(x - .17, .86)} Z"/>` +
    `<path d="M${P(x - .2, 1.46)} L${P(x - .26, .9)} L${P(x - .2, .9)} L${P(x - .15, 1.3)} Z M${P(x + .2, 1.46)} L${P(x + .26, .9)} L${P(x + .2, .9)} L${P(x + .15, 1.3)} Z"/></g>`;
}
function pump(x, night) {
  const b = night ? '#6a6a6a' : '#9a9a9a', d = night ? '#2a2a2a' : '#3c3c3c', l = night ? '#8a8a8a' : '#dedede';
  return `<g >` + rect(x - .3, 0, x + .3, 1.32, `fill="${b}"`) + rect(x - .33, 1.32, x + .33, 1.4, `fill="${d}"`) +
    rect(x - .2, .95, x + .2, 1.18, `fill="${l}"`) + rect(x - .2, .95, x + .2, 1.18, `fill="none" stroke="${d}" stroke-width="1.5"`) +
    `<circle cx="${px(x)}" cy="${py(1.57)}" r="${(.16 * S).toFixed(1)}" fill="${l}" stroke="${d}" stroke-width="1.5"/>` +
    rect(x - .03, 1.4, x + .03, 1.42, `fill="${d}"`) +
    `<path d="M${P(x + .3, .9)} Q${P(x + .55, .6)} ${P(x + .4, .2)}" fill="none" stroke="${d}" stroke-width="3"/></g>`;
}
function stoneBase(x0, x1, h, night) {
  const r = rng(7); let s = rect(x0, 0, x1, h, `fill="${night ? '#2a2a2a' : DAY.stone}"`);
  const rows = Math.round(h / .13);
  for (let i = 1; i < rows; i++) {
    const u = i * h / rows; s += `<line x1="${px(x0)}" y1="${py(u)}" x2="${px(x1)}" y2="${py(u)}" stroke="${night ? '#151515' : DAY.joint}" stroke-width="1.6"/>`;
    let x = x0 + r() * .6; while (x < x1 - .2) { const u0 = (i - 1) * h / rows; s += `<line x1="${px(x)}" y1="${py(u0)}" x2="${px(x)}" y2="${py(u)}" stroke="${night ? '#151515' : DAY.joint}" stroke-width="1.4"/>`; x += .5 + r() * .9; }
  }
  return s + rect(x0 - .06, h, x1 + .06, h + .07, `fill="${night ? '#1a1a1a' : '#a5a5a5'}"`);
}

// ---- bulbs ----
function bulbs(list, night, deadEvery) {
  const r = rng(11); let s = '';
  for (const p of list) {
    const dead = night && r() < deadEvery;
    if (!night) s += `<circle cx="${px(p[0])}" cy="${py(p[1])}" r="${(.065 * S).toFixed(1)}" fill="${DAY.bulb}" stroke="${DAY.bulbRim}" stroke-width="1.3"/>`;
    else if (dead) s += `<circle cx="${px(p[0])}" cy="${py(p[1])}" r="${(.05 * S).toFixed(1)}" fill="#2b2b2b"/>`;
    else s += `<circle cx="${px(p[0])}" cy="${py(p[1])}" r="${(.17 * S).toFixed(1)}" fill="#fff" opacity=".22" filter="url(#blur)"/><circle cx="${px(p[0])}" cy="${py(p[1])}" r="${(.055 * S).toFixed(1)}" fill="#fff"/>`;
  }
  return s;
}

// ---- the page ----
function page({ title, sub, night, body, notes }) {
  const bg = night ? '#000' : DAY.sky, fg = night ? '#fff' : '#111';
  const grain = `<filter id="grain" x="0" y="0" width="${W}" height="${H}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feColorMatrix in="SourceGraphic" type="matrix" values=".3 .59 .11 0 0  .3 .59 .11 0 0  .3 .59 .11 0 0  0 0 0 0 1" result="lum"/>
    <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4" result="n0"/>
    <feColorMatrix in="n0" type="matrix" values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1" result="n"/>
    <feComposite in="lum" in2="n" operator="arithmetic" k1="0" k2="1" k3="1.5" k4="-0.75" result="sum"/>
    <feComponentTransfer in="sum"><feFuncR type="discrete" tableValues="0 1"/><feFuncG type="discrete" tableValues="0 1"/><feFuncB type="discrete" tableValues="0 1"/></feComponentTransfer>
  </filter>
  <filter id="blur" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="7"/></filter>
  <filter id="blur2" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="14"/></filter>
  <radialGradient id="wash"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`;
  const ground = night ? `<rect x="0" y="${GY}" width="${W}" height="${H - GY}" fill="#070707"/>` : `<rect x="0" y="${GY}" width="${W}" height="${H - GY}" fill="${DAY.ground}"/>`;
  const sky = night ? `<rect width="${W}" height="${GY}" fill="#000"/>` : `<rect width="${W}" height="${GY}" fill="${DAY.sky}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>${grain}</defs>
<rect width="${W}" height="${H}" fill="${bg}"/>
<g filter="url(#grain)">${sky}${ground}${body}</g>
<g font-family="Helvetica, Arial, sans-serif" fill="${fg}">
  <text x="22" y="44" font-size="30" font-weight="700">${title}</text>
  <text x="22" y="72" font-size="20">${sub}</text>
  ${notes || ''}
  <text x="22" y="1080" font-size="17" fill="${night ? '#000' : '#111'}" opacity="0">.</text>
</g>
</svg>`;
}
// a note with a short leader line, drawn unfiltered so it stays sharp
function note(x, u, tx, ty, text, night) {
  const fg = night ? '#fff' : '#111', left = px(x) > tx;
  const lines = text.split('|');
  return `<line x1="${px(x)}" y1="${py(u)}" x2="${tx}" y2="${ty - 6}" stroke="${fg}" stroke-width="1.4"/>` +
    lines.map((t, i) => `<text x="${tx + (left ? -6 : 6)}" y="${ty + i * 22}" font-size="19" text-anchor="${left ? 'end' : 'start'}" fill="${fg}">${t}</text>`).join('');
}
const baseNote = (x, night) => note(x, .25, 240, 1036, 'stone base (proposed)', night);
const footer = night => `<text x="22" y="1062" font-size="17" fill="${night ? '#fff' : '#111'}">A person and the station's pump stand beside it for size.</text>` + (night ? `<text x="22" y="1084" font-size="17" fill="#fff">Dashed letter: the one that stutters, a blink at a time.</text>` : '');


// ===================== RIFFS (round 2). Night first; loose: moonlit silhouettes, neon line, bulbs, a person for scale.
const MOONLIT = '#5c5c5c', STEEL = '#4a4a4a', DARKP = '#262626';
// a lit tube along a path given in metres; double = the two-line tube
function neon(pts, o = {}) {
  const { w = 2.2, dbl = false, halo = 11, op = .55, dash = null, closed = false, curve = false } = o;
  const d = (curve ? curveOf(pts) : pathOf(pts)) + (closed ? ' Z' : '');
  let s = `<path d="${d}" fill="none" stroke="#fff" stroke-width="${halo}" opacity="${op}" stroke-linecap="round" stroke-linejoin="round" filter="url(#blur)"/>`;
  s += `<path d="${d}" fill="none" stroke="#fff" stroke-width="${dbl ? w * 2.2 : w}" stroke-linecap="round" stroke-linejoin="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
  if (dbl) s += `<path d="${d}" fill="none" stroke="${o.bg || DARKP}" stroke-width="${w * .9}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return s;
}
// a smooth path through points (Catmull-Rom as cubic Béziers)
function curveOf(p) {
  let d = `M${P(p[0][0], p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
    const c1 = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6], c2 = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    d += ` C${P(c1[0], c1[1])} ${P(c2[0], c2[1])} ${P(c[0], c[1])}`;
  }
  return d;
}
const arcPts = (cx, cu, r, a0, a1, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + r * Math.cos(a), cu + r * Math.sin(a)]; });
// the name, lit, in the style of round one; list of {ch, cx, top, w, h}
// display capitals with slab serifs, for a box or a tile (after the hat sign's display capitals)
const SLAB = {
  T: GL.T + ' M3,13 H7 M0,0 V2.2 M10,0 V2.2',
  R: GL.R + ' M-1.6,0 H1.5 M-1.6,13 H2 M8.4,13 H11.6',
  A: GL.A + ' M-1.8,13 H2.2 M7.8,13 H11.8',
  B: GL.B + ' M-1.6,0 H1 M-1.6,13 H1',
  O: GL.O,
  L: GL.L + ' M-1.6,0 H2 M10,13 V10.4',
  D: GL.D + ' M-1.6,0 H1 M-1.6,13 H1',
};
// Trabold in a hand script, drawn as tube pieces the way a glass bender would break it. Units: baseline 0, x-height 4, ascenders 9.2.
const SCRIPT = [
  [[-.4, 8.0], [1.2, 9.0], [3.5, 8.6], [6.0, 9.3]],                                                            // T, the bar
  [[3.4, 8.8], [3.0, 5.5], [2.4, 2.0], [1.6, .1], [.5, .3], [.2, 1.4]],                                       // T, the stem
  [[4.6, .1], [5.6, 3.0], [6.1, 4.1], [6.4, 3.7], [7.0, 4.0], [7.2, 3.4], [7.0, 1.5], [7.3, .1], [7.9, .3]],    // r
  [[9.6, 3.6], [8.9, 4.1], [8.0, 3.4], [7.8, 1.6], [8.3, .2], [9.1, .6], [9.6, 2.4]],                           // a, bowl
  [[9.7, 4.1], [9.5, 1.6], [9.7, .1], [10.4, .4]],                                                             // a, stem
  [[10.4, .4], [11.2, 4.5], [11.8, 8.0], [11.6, 9.2], [11.1, 8.4], [11.0, 5], [11.0, 1.0], [11.5, .0], [12.6, .5], [13.0, 2.2], [12.6, 3.8], [11.6, 3.6], [11.1, 2.6]],   // b
  [[14.6, 3.9], [13.7, 3.8], [13.3, 2.0], [13.8, .1], [14.8, .4], [15.1, 2.2], [14.6, 3.9], [15.6, 3.8]],      // o
  [[15.6, 3.8], [16.6, 6.5], [17.1, 9.0], [16.6, 9.2], [16.2, 6.0], [16.2, 1.2], [16.6, .0], [17.4, .3]],      // l
  [[19.4, 3.6], [18.6, 4.1], [17.7, 3.3], [17.5, 1.5], [18.0, .1], [18.9, .5], [19.4, 2.4]],                    // d, bowl
  [[19.6, 9.2], [19.3, 4], [19.3, 1.0], [19.6, .0], [20.6, .6], [21.4, 1.8]],                                  // d, stem and tail
];
// the script name, its left at x0 and its baseline at u, `width` metres wide; flick = the piece that stutters
function scriptName(x0, u, width, o = {}) {
  const sc = width / 21.8, sl = .22, { flick = 6, w = 2.6, keep = null } = o;
  const pts = SCRIPT.map(pc => pc.map(([x, y]) => [x0 + (x + .4 + y * sl) * sc, u + y * sc]));
  let s = '';
  if (keep) pts.forEach(pc => { s += `<path d="${curveOf(pc)}" fill="none" stroke="${keep}" stroke-width="${w * 6}" stroke-linecap="round" stroke-linejoin="round"/>`; });
  pts.forEach((pc, i) => { s += i === flick ? `<g opacity=".5">` + neon(pc, { curve: true, w, dash: '5 4', halo: 12 }) + `</g>` : neon(pc, { curve: true, w, halo: 13, op: .6 }); });
  return s;
}
function litName(list, bg, flickCh, deadCh, rot, gl) {
  let s = '';
  for (const L of list) {
    const tr = letterT(L.ch, L.cx, L.top, L.w, L.h) + (L.skew ? ` skewX(${L.skew})` : '');
    const flick = L.ch === flickCh;
    s += `<g opacity="${flick ? .35 : .8}">` + tube(L.ch, tr, { gl, outer: gl ? 6 : 4.8, inner: 0, col: '#fff', bg: '#fff', extra: 'filter="url(#blur)"' }) + `</g>`;
    s += tube(L.ch, tr, { gl, outer: gl ? 2.6 : 1.9, inner: gl ? 1.2 : .9, col: flick ? '#aaa' : '#fff', bg, dash: flick ? '3 2.6' : (L.ch === deadCh ? '12 10 300' : null) });
  }
  return s;
}
const line = (a, b, c = MOONLIT, w = 2) => `<line x1="${px(a[0])}" y1="${py(a[1])}" x2="${px(b[0])}" y2="${py(b[1])}" stroke="${c}" stroke-width="${w}"/>`;
const tag = (tx, ty, t, anchor = 'start') => t.split('|').map((l, i) => `<text x="${tx}" y="${ty + i * 22}" font-size="19" text-anchor="${anchor}" fill="#fff">${l}</text>`).join('');
const riffFoot = extra => `<text x="22" y="1062" font-size="17" fill="#fff">A person stands beside it for size.${extra ? ' ' + extra : ''}</text><text x="22" y="1084" font-size="17" fill="#fff">Dashed letter: the one that stutters. Numbers: the order things light.</text>`;
const num = (x, u, n) => `<circle cx="${px(x)}" cy="${py(u)}" r="13" fill="#000" stroke="#fff" stroke-width="1.6"/><text x="${px(x)}" y="${py(u) + 6}" font-size="17" text-anchor="middle" fill="#fff" font-weight="700">${n}</text>`;
const wash = (x, rx, ry = 1) => `<ellipse cx="${px(x)}" cy="${py(0)}" rx="${rx * S}" ry="${ry * S}" fill="url(#wash)"/>`;
const stacked = (cx, top, pitch, w, h) => NAME.split('').map((ch, i) => ({ ch, cx, top: top - i * pitch, w, h }));
const row = (cx, top, w, h, gap, skew) => { const tot = 7 * w + 6 * gap; return NAME.split('').map((ch, i) => ({ ch, cx: cx - tot / 2 + w / 2 + i * (w + gap), top, w, h, skew })); };
function riffPage(title, sub, body, notes) { return page({ title, sub, night: true, body, notes }); }


// ===================== ROUND THREE: randomness as the idea; the full name, two voices. Each riff: one lit drawing, and a strip of states.
GL.M = 'M0,13 V0 L5,8 L10,0 V13';
SLAB.M = GL.M + ' M-1.6,13 H1.6 M8.4,13 H11.6 M-1.6,0 H0 M10,0 H11.6';
// "Adam" in the same hand as SCRIPT. Pieces: A stem 0, A bar 1, d bowl 2, d stem 3, a bowl 4, a stem 5, m 6
const ADAMS = [
  [[0, .2], [1.6, 4], [3.4, 8.6], [4.0, 9.2], [4.4, 8], [5.0, 4], [5.6, .4], [6.2, .2]],
  [[1.0, 3.2], [3.2, 4.4], [5.6, 3.9]],
  [[8.4, 3.6], [7.6, 4.1], [6.7, 3.3], [6.5, 1.5], [7.0, .1], [7.9, .5], [8.4, 2.4]],
  [[8.6, 9.2], [8.3, 4], [8.3, 1.0], [8.6, 0], [9.2, .3]],
  [[11.0, 3.6], [10.3, 4.1], [9.4, 3.4], [9.2, 1.6], [9.7, .2], [10.5, .6], [11.0, 2.4]],
  [[11.1, 4.1], [10.9, 1.6], [11.1, .1], [11.6, .4]],
  [[11.6, .4], [12.0, 2.8], [12.2, 4.0], [12.4, 2.6], [12.5, .1], [12.7, 2.8], [13.4, 4.1], [14.0, 3.2], [14.0, .1], [14.2, 2.8], [14.9, 4.1], [15.5, 3.2], [15.5, .6], [16.0, 0], [16.6, .4]],
];
const ADAM_LETTER = [0, 0, 1, 1, 2, 2, 3];            // which letter each piece belongs to
const TRAB_LETTER = [0, 0, 1, 2, 2, 3, 4, 5, 6, 6];
// a script word: pieces, their total width in units, left x0, baseline u, width in metres; dead = letter indices that are dark tonight
function scriptWord(pieces, units, letterOf, x0, u, width, o = {}) {
  const sc = width / units, sl = .22, { dead = [], flick = -1, w = 2.6, keep = null } = o;
  const pts = pieces.map(pc => pc.map(([x, y]) => [x0 + (x + .4 + y * sl) * sc, u + y * sc]));
  let s = '';
  if (keep) pts.forEach(pc => { s += `<path d="${curveOf(pc)}" fill="none" stroke="${keep}" stroke-width="${w * 6}" stroke-linecap="round" stroke-linejoin="round"/>`; });
  if (typeof NIGHT_ON !== 'undefined' && !NIGHT_ON) { pts.forEach(pc => { s += `<path d="${curveOf(pc)}" fill="none" stroke="${T.paint}" stroke-width="${w * 2.6}" stroke-linecap="round" stroke-linejoin="round"/>`; }); pts.forEach(pc => { s += `<path d="${curveOf(pc)}" fill="none" stroke="#7a7a7a" stroke-width="${w * .6}" stroke-linecap="round"/>`; }); return s; }
  pts.forEach((pc, i) => {
    const L = letterOf[i];
    if (dead.includes(L)) s += `<path d="${curveOf(pc)}" fill="none" stroke="#555" stroke-width="${w}" stroke-linecap="round"/>`;
    else if (L === flick) s += `<g opacity=".5">` + neon(pc, { curve: true, w, dash: '5 4', halo: 12 }) + `</g>`;
    else s += neon(pc, { curve: true, w, halo: 13, op: .6 });
  });
  return s;
}
const adamScript = (x0, u, width, o) => scriptWord(ADAMS, 17.2, ADAM_LETTER, x0, u, width, o);
const trabScript = (x0, u, width, o) => scriptWord(SCRIPT, 21.8, TRAB_LETTER, x0, u, width, o);
// block letters for any word; dead letters show as dark glass
function blockWord(list, bg, o = {}) {
  const { dead = [], flick = -1, gl = null } = o; let s = '';
  list.forEach((L, i) => {
    const tr = letterT(L.ch, L.cx, L.top, L.w, L.h) + (L.rot ? ` rotate(${L.rot} 5 6.5)` : '');
    if (dead.includes(i)) { s += tube(L.ch, tr, { gl, outer: gl ? 2.6 : 1.9, inner: gl ? 1.2 : .9, col: '#555', bg }); return; }
    s += `<g opacity="${i === flick ? .35 : .8}">` + tube(L.ch, tr, { gl, outer: gl ? 6 : 4.8, inner: 0, col: '#fff', bg: '#fff', extra: 'filter="url(#blur)"' }) + `</g>`;
    s += tube(L.ch, tr, { gl, outer: gl ? 2.6 : 1.9, inner: gl ? 1.2 : .9, col: i === flick ? '#aaa' : '#fff', bg, dash: i === flick ? '3 2.6' : null });
  });
  return s;
}
const rowOf = (word, cx, top, w, h, gap) => { const n = word.length, tot = n * w + (n - 1) * gap; return word.split('').map((ch, i) => ({ ch, cx: cx - tot / 2 + w / 2 + i * (w + gap), top, w, h })); };
// bulb letters: each letter's strokes as polylines in a 10 x 13 box
const BULBG = { A: [[[0, 13], [5, 0], [10, 13]], [[2.1, 8.2], [7.9, 8.2]]], D: [[[0, 0], [0, 13], [5, 13], [8.5, 11.5], [10, 8], [10, 5], [8.5, 1.5], [5, 0], [0, 0]]], M: [[[0, 13], [0, 0], [5, 8], [10, 0], [10, 13]]] };
function bulbWord(word, cx, top, w, h, gap, litFn) {
  let pts = []; const n = word.length, tot = n * w + (n - 1) * gap;
  word.split('').forEach((ch, i) => { const x0 = cx - tot / 2 + i * (w + gap); BULBG[ch].forEach(st => pts.push(...sample(st.map(([x, y]) => [x0 + x * w / 10, top - y * h / 13]), .26))); });
  return litBulbs(pts, litFn);
}
// bulbs lit by a rule: litFn(i) true = lit. Unlit bulbs show as dark glass.
function litBulbs(pts, litFn) { let s = ''; pts.forEach((p, i) => { if (litFn(i)) s += `<circle cx="${px(p[0])}" cy="${py(p[1])}" r="${(.34 * S).toFixed(1)}" fill="#fff" opacity=".16" filter="url(#blur2)"/><circle cx="${px(p[0])}" cy="${py(p[1])}" r="${(.16 * S).toFixed(1)}" fill="#fff" opacity=".35" filter="url(#blur)"/><circle cx="${px(p[0])}" cy="${py(p[1])}" r="${(.055 * S).toFixed(1)}" fill="#fff"/>`; else s += `<circle cx="${px(p[0])}" cy="${py(p[1])}" r="${(.05 * S).toFixed(1)}" fill="#2e2e2e"/>`; }); return s; }
const chance = (seed, p) => { const r = rng(seed); return () => r() < p; };
const ttag = (tx, ty, t, anchor = 'start', fs = 25) => t.split('|').map((l, i) => `<text x="${tx}" y="${ty + i * fs * 1.15}" font-size="${fs}" text-anchor="${anchor}" fill="#fff">${l}</text>`).join('');
const tline = (x, u, tx, ty) => `<line x1="${px(x)}" y1="${py(u)}" x2="${tx}" y2="${ty}" stroke="#fff" stroke-width="2"/>`;

// the page: a lit drawing on top, a strip of four states below it
function compose(title, sub, main, notes, states, foot) {
  const H3 = 1262, k = .76, kx = (600 - 600 * k) / 2, ky = 86, ts = .225, ty = 940;
  const grain = page({ title: '', sub: '', night: true, body: '', notes: '' }).match(/<defs>[\s\S]*?<\/defs>/)[0];
  const box = (b, tx, tyy, kk) => `<g transform="translate(${tx},${tyy}) scale(${kk})" clip-path="url(#cb)"><rect width="600" height="1040" fill="#000"/><rect x="0" y="${GY}" width="600" height="40" fill="#070707"/>${b}</g>`;
  let g = box(main, kx, ky, k);
  states.forEach((st, i) => { g += box(st.body, 12 + i * 147, ty, ts); });
  let lab = `<g transform="translate(${kx},${ky}) scale(${k})">${notes}</g>`;
  states.forEach((st, i) => { lab += `<rect x="${12 + i * 147}" y="${ty}" width="${600 * ts}" height="${1040 * ts}" fill="none" stroke="#555" stroke-width="1"/>` + st.cap.split('|').map((l, j) => `<text x="${12 + i * 147 + 67}" y="${ty + 1040 * ts + 20 + j * 17}" font-size="15" text-anchor="middle" fill="#fff">${l}</text>`).join(''); });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 ${H3}" width="600" height="${H3}">${grain}
<clipPath id="cb"><rect width="600" height="1040"/></clipPath><rect width="600" height="${H3}" fill="#000"/>
<g filter="url(#grain)">${g}</g>
<g font-family="Helvetica, Arial, sans-serif" fill="#fff">
<text x="22" y="44" font-size="30" font-weight="700">${title}</text><text x="22" y="72" font-size="19">${sub}</text>
${lab}
<text x="22" y="${ty - 14}" font-size="17" font-weight="700">How it changes:</text>
${foot.split('|').map((l, j) => `<text x="22" y="${H3 - 30 + j * 19}" font-size="15">${l}</text>`).join('')}
</g></svg>`;
}


// ===================== ROUND FOUR: one sign, gone deep. The stacked sign added to over decades, drawn as an object.
// Depth is drawn as an oblique return up and to the right: (DX, DU) metres on the page per metre of depth.
const DX = .34, DU = .22;
let T = {};
const TONES = {
  night: { face: '#202020', side: '#2a2a2a', top: '#4c4c4c', pipe: '#4c4c4c', pipeLit: '#626262', tile: '#bdbdbd', tileSide: '#6a6a6a', plastic: '#d2d2d2', plasticDim: '#8c8c8c', paint: '#a6a6a6', paintDark: '#1e1e1e', rust: '#161616', peel: '#3c3c3c', steel: '#3e3e3e', concrete: '#474747', concreteSide: '#2e2e2e', weed: '#5a5a5a', bulbDead: '#2c2c2c' },
  day: { face: '#5c5c5c', side: '#3a3a3a', top: '#8a8a8a', pipe: '#8c8c8c', pipeLit: '#b4b4b4', tile: '#ececec', tileSide: '#a8a8a8', plastic: '#d8d8d8', plasticDim: '#c4c4c4', paint: '#eaeaea', paintDark: '#3a3a3a', rust: '#2c2c2c', peel: '#9c9c9c', steel: '#6a6a6a', concrete: '#bcbcbc', concreteSide: '#8a8a8a', weed: '#4a4a4a', bulbDead: '#9a9a9a' },
};
let NIGHT_ON = true;
const off = (pts, d) => pts.map(([x, u]) => [x + DX * d, u + DU * d]);
// an extruded flat shape: the back face and the returns, then the face
function extrude(pts, d, face, side, extra = '') {
  const b = off(pts, d); let s = poly(b, `fill="${side}"`);
  for (let i = 0; i < pts.length; i++) { const a = pts[i], c = pts[(i + 1) % pts.length]; s += poly([a, c, b[(i + 1) % pts.length], b[i]], `fill="${side}"`); }
  // the top returns catch more light
  for (let i = 0; i < pts.length; i++) { const a = pts[i], c = pts[(i + 1) % pts.length]; if (c[0] - a[0] > .05 && Math.abs(c[1] - a[1]) < Math.abs(c[0] - a[0])) {} else if (a[0] - c[0] > .05 && Math.abs(c[1] - a[1]) < .6 * Math.abs(c[0] - a[0])) s += poly([a, c, b[(i + 1) % pts.length], b[i]], `fill="${T.top}"`); }
  return s + poly(pts, `fill="${face}" ${extra}`);
}
const boxPts = (x0, u0, x1, u1) => [[x0, u0], [x1, u0], [x1, u1], [x0, u1]];
function roundPts(x0, u0, x1, u1, r) { const p = []; [[x1 - r, u1 - r, 0, 90], [x0 + r, u1 - r, 90, 180], [x0 + r, u0 + r, 180, 270], [x1 - r, u0 + r, 270, 360]].forEach(([cx, cu, a0, a1]) => p.push(...arcPts(cx, cu, r, a0, a1, 6))); return p; }
const bolt = (x, u) => `<circle cx="${px(x)}" cy="${py(u)}" r="2.6" fill="#0c0c0c"/><circle cx="${px(x) - .8}" cy="${py(u) - .8}" r="1" fill="${T.top}"/>`;
// rust running down from points, and peeling patches
function weather(x0, u0, x1, u1, seed, n = 8) {
  const r = rng(seed); let s = '';
  for (let i = 0; i < n; i++) { const x = x0 + .1 + r() * (x1 - x0 - .2), u = u1 - .05 - r() * (u1 - u0) * .5, l = .2 + r() * (u - u0) * .8; s += `<path d="M${P(x, u)} L${P(x + .02, u - l)}" stroke="${T.rust}" stroke-width="${1.5 + r() * 2.5}" opacity=".7" stroke-linecap="round"/>`; }
  for (let i = 0; i < n / 2; i++) { const x = x0 + r() * (x1 - x0), u = u0 + r() * (u1 - u0), w = .08 + r() * .2; s += poly([[x, u], [x + w, u + .03], [x + w * .8, u - w * .6], [x + .02, u - w * .4]], `fill="${T.peel}" opacity=".8"`); }
  return s;
}
const pipe = (x, u0, u1, w = .12) => rect(x - w, u0, x + w, u1, `fill="${T.pipe}"`) + rect(x - w, u0, x - w * .3, u1, `fill="${T.pipeLit}"`);
const conduit = pts => `<path d="${pathOf(pts)}" fill="none" stroke="${NIGHT_ON ? '#222' : '#444'}" stroke-width="2.4"/>`;
// glow on a face from its own neon (night only)
const faceGlow = (pts, k = .22) => (k *= .6, 0) || NIGHT_ON ? poly(pts, `fill="#fff" opacity="${k}" filter="url(#blur2)"`) : '';
// neon on standoffs: lit (or glass by day), clips along it, and a blacked-out return where the tube jumps
function tubeOn(list, o = {}) {
  const { gl = SLAB, dead = [], flick = -1, paint = true, bg } = o; let s = '';
  list.forEach((L, i) => {
    const tr = letterT(L.ch, L.cx, L.top, L.w, L.h);
    if (paint) s += tube(L.ch, tr, { gl, outer: 6.2, inner: 0, col: o.paintCol || T.paint, bg: T.paint });
    // its shadow on the face: the tube stands off
    s += `<g transform="translate(3,3)">` + tube(L.ch, tr, { gl, outer: 1.2, inner: 0, col: '#0a0a0a', bg: '#0a0a0a' }) + `</g>`;
    if (!NIGHT_ON) { s += tube(L.ch, tr, { gl, outer: 1.5, inner: .5, col: '#7a7a7a', bg: o.paintCol || T.paint }); }
    else if (dead.includes(i)) s += tube(L.ch, tr, { gl, outer: 1.4, inner: .5, col: '#333', bg: o.paintCol || T.paint });
    else { s += `<g opacity="${i === flick ? .15 : .32}">` + tube(L.ch, tr, { gl, outer: 16, inner: 0, col: '#fff', bg: '#fff', extra: 'filter="url(#blur2)"' }) + `</g><g opacity="${i === flick ? .3 : .6}">` + tube(L.ch, tr, { gl, outer: 6, inner: 0, col: '#fff', bg: '#fff', extra: 'filter="url(#blur)"' }) + `</g>` + tube(L.ch, tr, { gl, outer: 2.6, inner: .7, col: '#fff', bg: o.paintCol || T.paint, dash: i === flick ? '3 2.6' : null }); }
    if (i < list.length - 1) { const n = list[i + 1]; s += `<path d="M${P(L.cx + L.w * .45, L.top - L.h)} Q${P((L.cx + n.cx) / 2, L.top - L.h - .12)} ${P(n.cx - n.w * .5, n.top - n.h * .1)}" fill="none" stroke="#111" stroke-width="2.2"/>`; }
  });
  return s;
}
// a lit plastic box: vacuum-formed face with a rim, lamps behind it (one may be dead), a crack, the ghost of old stick-on letters
function plasticBox(x0, u0, x1, u1, d, o = {}) {
  const { deadLamp = -1, nLamps = 3, ghost = true, seed = 4 } = o, r = rng(seed);
  let s = extrude(roundPts(x0, u0, x1, u1, .16), d, T.face, T.side);
  const inset = roundPts(x0 + .08, u0 + .08, x1 - .08, u1 - .08, .12);
  s += poly(inset, `fill="${NIGHT_ON ? T.plasticDim : T.plastic}"`);
  if (NIGHT_ON) for (let i = 0; i < nLamps; i++) { const cu = u0 + (u1 - u0) * (i + .5) / nLamps; if (i !== deadLamp) s += rect(x0 + .12, cu - (u1 - u0) / nLamps * .5, x1 - .12, cu + (u1 - u0) / nLamps * .5, `fill="${T.plastic}" opacity=".9"`) + rect(x0 + .2, cu - .03, x1 - .2, cu + .03, `fill="#fff"`); }
  if (NIGHT_ON) s += poly(inset, `fill="#fff" opacity=".18" filter="url(#blur)"`);
  if (ghost) for (let i = 0; i < 5; i++) { const x = x0 + .3 + i * (x1 - x0 - .6) / 5 + r() * .05; s += rect(x, (u0 + u1) / 2 - .16, x + .16, (u0 + u1) / 2 + .16, `fill="#000" opacity=".07"`); }
  s += `<path d="M${P(x1 - .5, u1 - .08)} L${P(x1 - .65, u1 - .3)} L${P(x1 - .58, u1 - .45)} L${P(x1 - .8, u1 - .6)}" fill="none" stroke="#222" stroke-width="1.6"/>`;
  [[x0 + .1, u0 + .1], [x1 - .1, u0 + .1], [x0 + .1, u1 - .1], [x1 - .1, u1 - .1]].forEach(([x, u]) => s += bolt(x, u));
  return s;
}
// a steel channel full of bulbs, extruded, along a polyline, with a triangular head; deadP = share of shaft bulbs dead
function bulbArrow(pts, w, head, deadP, seed) {
  const E = pts[pts.length - 1], P2 = pts[pts.length - 2], d = norm([E[0] - P2[0], E[1] - P2[1]]);
  let s = '';
  const band = (q, dd) => `<path d="${pathOf(off(q, dd))}" fill="none" stroke="${T.side}" stroke-width="${w * S}" stroke-linejoin="miter"/>`;
  s += band(pts, .22) + poly(off(headTri(E, d, head, head * 1.35), .22), `fill="${T.side}"`);
  s += `<path d="${pathOf(pts)}" fill="none" stroke="${T.steel}" stroke-width="${w * S}" stroke-linejoin="miter"/>` + poly(headTri(E, d, head, head * 1.35), `fill="${T.steel}"`);
  const shaft = [...sample(pts, .28, w * .24, .12), ...sample(pts, .28, -w * .24, .26)];
  const hd = sample([...headTri([E[0] + d[0] * .12, E[1] + d[1] * .12], d, head * .65, head * .85), headTri([E[0] + d[0] * .12, E[1] + d[1] * .12], d, head * .65, head * .85)[0]], .24);
  if (!NIGHT_ON) return s + [...shaft, ...hd].map(p => `<circle cx="${px(p[0])}" cy="${py(p[1])}" r="4" fill="${T.bulbDead}" stroke="#333" stroke-width="1"/>`).join('');
  const dead = chance(seed, deadP);
  return s + litBulbs(shaft, () => !dead()) + litBulbs(hd, () => true);
}
function starburst(x, u, r0, seed) {
  let s = pipe(x, u - 1.0, u, .05);
  const sp = Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + .25, rr = i % 2 ? r0 * .7 : r0; return [x + Math.cos(a) * rr, u + Math.sin(a) * rr]; });
  sp.forEach(q => s += `<path d="M${P(x, u)} L${P(q[0], q[1])}" stroke="${T.pipeLit}" stroke-width="3"/>` + rect(q[0] - .09, q[1] - .09, q[0] + .09, q[1] + .09, `fill="${T.side}"`));
  s += `<circle cx="${px(x)}" cy="${py(u)}" r="7" fill="${T.steel}"/>`;
  return s + (NIGHT_ON ? litBulbs(sp, chance(seed, .75)) : sp.map(p => `<circle cx="${px(p[0])}" cy="${py(p[1])}" r="4" fill="${T.bulbDead}"/>`).join(''));
}
function curbIsland(x0, x1, seed) {
  let s = extrude(boxPts(x0, 0, x1, .28), .5, T.concrete, T.concreteSide);
  s += poly([[x0 + .15, .28], [x1 - .15, .28], [x1 - .15 + DX * .4, .28 + DU * .4], [x0 + .15 + DX * .4, .28 + DU * .4]], `fill="#1a1a1a"`);
  const r = rng(seed); for (let i = 0; i < 26; i++) { const x = x0 + .2 + r() * (x1 - x0 - .2), h = .15 + r() * .6, b = .3 + r() * .1; s += `<path d="M${P(x, b)} Q${P(x + (r() - .5) * .2, b + h * .6)} ${P(x + (r() - .5) * .35, b + h)}" fill="none" stroke="${T.weed}" stroke-width="${1.2 + r() * 1.4}"/>`; }
  return s;
}
function stoneBlock(x0, x1, h) {
  let s = extrude(boxPts(x0, 0, x1, h), .6, T.concrete, T.concreteSide); const r = rng(7);
  const rows = Math.round(h / .14); for (let i = 1; i < rows; i++) { const u = i * h / rows; s += `<line x1="${px(x0)}" y1="${py(u)}" x2="${px(x1)}" y2="${py(u)}" stroke="${T.concreteSide}" stroke-width="1.6"/>`; let x = x0 + r() * .6; while (x < x1 - .2) { s += `<line x1="${px(x)}" y1="${py(u - h / rows)}" x2="${px(x)}" y2="${py(u)}" stroke="${T.concreteSide}" stroke-width="1.3"/>`; x += .5 + r() * .9; } }
  return s;
}
function pinched(x0, u0, x1, u1) { const cx = (x0 + x1) / 2, cu = (u0 + u1) / 2, k = .28; const p = []; for (let t = 0; t <= 1; t += .1) p.push([x0 + (x1 - x0) * t, u1 - k * Math.sin(Math.PI * t)]); for (let t = 0; t <= 1; t += .1) p.push([x1 - k * 1.6 * Math.sin(Math.PI * t), u1 - (u1 - u0) * t]); for (let t = 0; t <= 1; t += .1) p.push([x1 - (x1 - x0) * t, u0 + k * Math.sin(Math.PI * t)]); for (let t = 0; t <= 1; t += .1) p.push([x0 + k * 1.6 * Math.sin(Math.PI * t), u0 + (u1 - u0) * t]); return p; }
function personX(x) { return person(x, NIGHT_ON); }
function stackPage(title, sub, body, foot, bx) {
  const [xa, xb, top] = bx, fg = NIGHT_ON ? '#fff' : '#111';
  const vx0 = Math.max(0, px(xa) - 14), vx1 = Math.min(600, px(xb) + 14), vy0 = Math.max(0, py(top) - 96), vy1 = py(0) + 70;
  let pg = page({ title: '', sub: '', night: NIGHT_ON, body, notes: '' });
  pg = pg.replace('viewBox="0 0 600 1100"', `viewBox="${vx0} ${vy0} ${vx1 - vx0} ${vy1 - vy0}"`);
  if (!NIGHT_ON) pg = pg.replace('k3="1.5" k4="-0.75"', 'k3="1.5" k4="-0.75"'); else pg = pg.replace('k3="1.5" k4="-0.75"', 'k3="1.15" k4="-0.575"');
  const txt = `<g font-family="Helvetica, Arial, sans-serif" fill="${fg}"><text x="${vx0 + 16}" y="${vy0 + 40}" font-size="27" font-weight="700">${title}</text><text x="${vx0 + 16}" y="${vy0 + 66}" font-size="18">${sub}</text>` +
    `<text x="${vx0 + 16}" y="${vy1 - 30}" font-size="16">A person stands beside it for size.</text><text x="${vx0 + 16}" y="${vy1 - 9}" font-size="16">${foot}</text></g>`;
  return pg.replace('</svg>', txt + '</svg>');
}

// ---------- 1. ON A LEANING PIPE: round two's sign, built properly.
function st1() {
  let s = NIGHT_ON ? wash(0, 4.2) : '', g = '';
  s += curbIsland(-2.8, 2.8, 5);
  g += pipe(0, .3, 10.4, .13);
  g += starburst(0, 10.8, 1.0, 21);
  // the plastic box on two brackets
  g += rect(-.6, 9.85, .6, 9.95, `fill="${T.steel}"`) + rect(-.6, 8.35, .6, 8.45, `fill="${T.steel}"`);
  g += plasticBox(-1.35, 8.5, 1.35, 9.8, .32, { deadLamp: 1 });
  // the pinched panel with TRABOLD on tiles, tube standing off painted letters
  const pin = pinched(-3.1, 5.5, 3.1, 8.05);
  g += extrude(pin, .3, T.face, T.side) + weather(-2.9, 5.6, 2.9, 8.0, 31, 12);
  const L = rowOf(NAME, 0, 7.35, .5, .9, .28);
  L.forEach(l => { g += extrude(boxPts(l.cx - .36, l.top - 1.05, l.cx + .36, l.top + .14), .06, T.tile, T.tileSide); });
  g += faceGlow(boxPts(-2.8, 6.0, 2.8, 7.7), .14);
  g += tubeOn(L, { paintCol: T.paintDark, dead: [], flick: 3 });
  [[-2.7, 7.75], [2.7, 7.75], [-2.7, 5.85], [2.7, 5.85]].forEach(([x, u]) => g += bolt(x, u));
  // the bolted-on arrow
  g += bulbArrow([[-2.4, 4.75], [1.9, 4.75], [2.55, 3.75]], .42, .55, .3, 13);
  // the oldest box, its word gone, one tube left on its edge
  g += extrude(roundPts(-1.45, 2.2, 1.45, 3.55, .35), .4, T.face, T.side) + weather(-1.4, 2.2, 1.4, 3.5, 9, 9);
  g += `<path d="M${P(-1.0, 2.88)} L${P(1.0, 2.88)}" stroke="#000" stroke-width="1" opacity=".25"/>` + (NIGHT_ON ? neon([[-1.2, 3.35], [1.2, 3.35]], { w: 1.4, op: .3, dash: '30 12 50 200' }) : '');
  // conduit down the pipe to a transformer box
  g += conduit([[.16, 8.5], [.16, 1.5]]) + extrude(boxPts(.14, 1.0, .5, 1.6), .2, T.face, T.side);
  s += `<g transform="rotate(3 ${px(0)} ${py(.3)})">${g}</g>`;
  // a little bracket sign on its own post, tubes dead
  s += pipe(3.0, .3, 1.6, .05) + extrude(boxPts(2.4, 1.05, 3.7, 1.55), .2, T.face, T.side) + rect(2.55, 1.2, 3.55, 1.4, `fill="#000" opacity=".2"`);
  return s + personX(-3.25);
}

// ---------- 2. ON A TAPERED POST, WITH AN ANGLED PANEL: Adam over TRABOLD; the box set on top later.
function st2() {
  let s = NIGHT_ON ? wash(0, 4.2) : '';
  s += curbIsland(-2.6, 3.0, 8);
  s += poly([[.25, .3], [1.05, .3], [.85, 6.0], [.45, 6.0]], `fill="${NIGHT_ON ? '#6a6a6a' : '#d4d4d4'}"`) + poly([[.75, .3], [1.05, .3], [.85, 6.0], [.68, 6.0]], `fill="${NIGHT_ON ? '#4a4a4a' : '#a4a4a4'}"`) + weather(.3, .4, 1.0, 5.8, 41, 7);
  // two small blank boxes on the post, tubes dead
  s += extrude(boxPts(1.05, 2.9, 2.0, 3.45), .18, T.face, T.side) + extrude(boxPts(1.05, 2.25, 2.0, 2.8), .18, T.face, T.side);
  // the box on top, on two short struts, a little crooked
  s += rect(-1.2, 7.7, -1.1, 8.3, `fill="${T.steel}"`) + rect(.6, 7.9, .7, 8.4, `fill="${T.steel}"`);
  s += `<g transform="rotate(-4 ${px(-.3)} ${py(8.9)})">` + plasticBox(-1.75, 8.25, 1.15, 9.55, .32, { deadLamp: 0, seed: 6 }) + `</g>`;
  // the angled panel
  const pan = [[-3.4, 4.5], [2.9, 4.5], [3.5, 8.25], [-3.0, 7.65]];
  s += extrude(pan, .38, T.face, T.side) + weather(-3.2, 4.6, 3.2, 7.8, 17, 14) + faceGlow(pan, .16);
  s += adamScript(-2.85, 6.55, 2.5, { w: 2.4 });
  s += tubeOn(rowOf(NAME, .15, 6.2, .58, 1.15, .2), { flick: 5 });
  pan.forEach(([x, u]) => s += bolt(x + (x < 0 ? .2 : -.2), u + (u < 5 ? .18 : -.2)));
  // the arrow down the panel's right side, hooking under
  s += bulbArrow([[3.25, 9.6], [3.0, 4.25], [2.2, 3.4]], .42, .55, .3, 15);
  return s + personX(-3.2);
}

// ---------- 3. ON A STEEL TRESTLE: a long cabinet, the box on legs above it, Adam hanging below with most of its tube dead.
function st3(adamDead = [1, 2, 3]) {
  let s = NIGHT_ON ? wash(0, 4.4) : '';
  // footings and trestle of angle iron
  [-2.5, 2.5].forEach(x => s += extrude(boxPts(x - .35, 0, x + .35, .25), .3, T.concrete, T.concreteSide));
  const leg = (a, b) => `<path d="M${P(a[0], a[1])} L${P(b[0], b[1])}" stroke="${T.steel}" stroke-width="7"/><path d="M${P(a[0] + .05, a[1])} L${P(b[0] + .05, b[1])}" stroke="${T.side}" stroke-width="3"/>`;
  s += leg([-2.5, .25], [-1.5, 4.7]) + leg([2.5, .25], [1.5, 4.7]) + leg([-2.1, .25], [-1.2, 4.7]) + leg([2.1, .25], [1.2, 4.7]);
  s += `<path d="M${P(-2.2, 1.2)} L${P(2.2, 3.8)} M${P(2.2, 1.2)} L${P(-2.2, 3.8)} M${P(-2.3, 1.4)} L${P(2.3, 1.4)} M${P(-1.7, 3.8)} L${P(1.7, 3.8)}" stroke="${T.steel}" stroke-width="3.5"/>`;
  // the long cabinet
  const cab = boxPts(-3.5, 4.7, 3.4, 6.75);
  s += extrude(cab, .5, T.face, T.side) + weather(-3.4, 4.75, 3.3, 6.7, 23, 14) + faceGlow(cab, .15);
  s += tubeOn(rowOf(NAME, -.05, 6.35, .66, 1.3, .2), { flick: 1 });
  cab.forEach(([x, u]) => s += bolt(x + (x < 0 ? .15 : -.15), u + (u < 5 ? .15 : -.15)));
  // Adam hanging under it on two chains, most of its tube dead
  s += `<path d="M${P(-2.9, 4.7)} L${P(-2.9, 4.3)} M${P(-1.1, 4.7)} L${P(-1.1, 4.3)}" stroke="#777" stroke-width="1.6" stroke-dasharray="3 2"/>`;
  s += extrude(boxPts(-3.25, 3.45, -.75, 4.3), .2, T.face, T.side);
  s += tubeOn(rowOf('ADAM', -2.0, 4.15, .4, .58, .15), { gl: GL, dead: adamDead, paint: false });
  // the box on legs above the cabinet, and a starburst on top
  s += pipe(-.9, 6.9, 7.3, .05) + pipe(.9, 6.9, 7.3, .05);
  s += plasticBox(-1.6, 7.25, 1.6, 8.55, .34, { deadLamp: 2, seed: 9 });
  s += starburst(0, 9.75, .9, 27);
  // the arrow off the cabinet's end, down to the lot
  s += bulbArrow([[2.8, 4.55], [3.3, 3.6], [3.3, 2.3]], .4, .5, .3, 19);
  s += conduit([[-.2, 7.25], [-.2, 6.75]]) + conduit([[1.4, 4.7], [1.9, .25]]);
  return s + personX(-3.6);
}

// ---------- 4. ON A STONE PLANTER WITH TWO POSTS AND A RAKED ONE: an angled top panel carrying a neon arrow, the box, TRABOLD on a band.
function st4() {
  let s = NIGHT_ON ? wash(0, 4.4) : '';
  s += stoneBlock(-2.7, 2.6, 1.15);
  const post = (pts) => poly(pts, `fill="${T.pipe}"`);
  s += post([[-1.8, 1.15], [-1.5, 1.15], [-1.5, 5.0], [-1.8, 5.0]]) + post([[-.55, 1.15], [-.25, 1.15], [-.25, 5.0], [-.55, 5.0]]) + post([[1.9, 1.15], [2.2, 1.15], [1.3, 5.0], [1.0, 5.0]]);
  // the band with TRABOLD
  const band = boxPts(-3.4, 5.0, 3.6, 6.55);
  s += extrude(band, .45, T.face, T.side) + weather(-3.3, 5.05, 3.5, 6.5, 33, 12) + faceGlow(band, .16);
  s += tubeOn(rowOf(NAME, .1, 6.25, .66, 1.05, .22), { flick: 6 });
  // the box above it
  s += plasticBox(-2.3, 6.85, 2.5, 8.05, .34, { deadLamp: -1, nLamps: 4, seed: 12 });
  // the angled top panel with a neon arrow on it that breaks out of its left side into bulbs
  const top = [[-2.0, 8.35], [2.9, 8.35], [3.7, 10.7], [-2.7, 10.1]];
  s += extrude(top, .36, T.face, T.side) + weather(-2.5, 8.4, 3.4, 10.5, 37, 10) + faceGlow(top, .12);
  const arr = [[3.0, 10.0], [-.6, 9.5], [-1.3, 8.95], [-.7, 9.0], [-1.6, 8.6], [-1.2, 9.25]];
  s += NIGHT_ON ? neon([[2.9, 9.6], [-.9, 9.2]], { w: 1.6, dbl: true }) + neon([[-.5, 9.75], [-1.3, 9.2], [-.6, 8.75]], { w: 1.6, dbl: true }) : `<path d="M${P(2.9, 9.6)} L${P(-.9, 9.2)} M${P(-.5, 9.75)} L${P(-1.3, 9.2)} L${P(-.6, 8.75)}" fill="none" stroke="#777" stroke-width="2"/>`;
  s += bulbArrow([[-2.2, 9.0], [-3.25, 8.1], [-3.25, 7.0]], .38, .5, .35, 23);
  return s + personX(3.4);
}

const STACKS = [
  ['On a leaning pipe', st1, 'Random: which tubes and bulbs are out tonight.', [-3.6, 3.85, 11.95]],
  ['On a tapered post, with an angled panel', st2, 'Random: the box’s lamps fail and come back.', [-3.45, 3.75, 9.85]],
  ['On a steel trestle', st3, 'Random: which letters of ADAM still light.', [-3.75, 3.7, 10.75]],
  ['On a stone planter', st4, 'Random: which bulbs in the arrow are dead tonight.', [-3.5, 3.9, 10.85]],
];
STACKS.forEach(([title, f, foot, bx], i) => {
  NIGHT_ON = true; T = TONES.night;
  fs.writeFileSync(OUT + `stack-${i + 1}.svg`, stackPage(title, 'Lit at night', f(), foot, bx));
  NIGHT_ON = false; T = TONES.day;
  fs.writeFileSync(OUT + `stack-${i + 1}-day.svg`, stackPage(title, 'By day, tubes off', f(), 'By day: paint, rust, glass tubes, dead bulbs.', bx));
});
console.log('stacks written');
