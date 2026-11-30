// Round three: randomness as the idea, the full name in two voices. Helpers from riff.js (round two).
// Round two: six riffs on the sign, lit at night. Helpers copied from draw.js (round one).
// Generates the three sign options, day and night, as SVG front elevations.
// Metres in, pixels out. x east (right), u up. Pole foot at x 0, u 0.
const fs = require('fs');
const OUT = '/home/user/gas/design/gas-station/concepts/sign/';
const W = 600, H = 1100, S = 68, X0 = 300, GY = 1000;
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
  pts.forEach((pc, i) => {
    const L = letterOf[i];
    if (dead.includes(L)) s += `<path d="${curveOf(pc)}" fill="none" stroke="#3a3a3a" stroke-width="${w}" stroke-linecap="round"/>`;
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
    if (dead.includes(i)) { s += tube(L.ch, tr, { gl, outer: gl ? 2.6 : 1.9, inner: gl ? 1.2 : .9, col: '#3a3a3a', bg }); return; }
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
function litBulbs(pts, litFn) { let s = ''; pts.forEach((p, i) => { if (litFn(i)) s += `<circle cx="${px(p[0])}" cy="${py(p[1])}" r="${(.17 * S).toFixed(1)}" fill="#fff" opacity=".22" filter="url(#blur)"/><circle cx="${px(p[0])}" cy="${py(p[1])}" r="${(.055 * S).toFixed(1)}" fill="#fff"/>`; else s += `<circle cx="${px(p[0])}" cy="${py(p[1])}" r="${(.05 * S).toFixed(1)}" fill="#2e2e2e"/>`; }); return s; }
const chance = (seed, p) => { const r = rng(seed); return () => r() < p; };
const ttag = (tx, ty, t, anchor = 'start', fs = 25) => t.split('|').map((l, i) => `<text x="${tx}" y="${ty + i * fs * 1.15}" font-size="${fs}" text-anchor="${anchor}" fill="#fff">${l}</text>`).join('');
const tline = (x, u, tx, ty) => `<line x1="${px(x)}" y1="${py(u)}" x2="${tx}" y2="${ty}" stroke="#fff" stroke-width="2"/>`;

// the page: a lit drawing on top, a strip of four states below it
function compose(title, sub, main, notes, states, foot) {
  const H3 = 1240, k = .76, kx = (600 - 600 * k) / 2, ky = 86, ts = .225, ty = 940;
  const grain = page({ title: '', sub: '', night: true, body: '', notes: '' }).match(/<defs>[\s\S]*?<\/defs>/)[0];
  const box = (b, tx, tyy, kk) => `<g transform="translate(${tx},${tyy}) scale(${kk})"><rect width="600" height="1040" fill="#000"/>${b}<rect x="0" y="${GY}" width="600" height="40" fill="#070707"/></g>`;
  let g = box(main, kx, ky, k);
  states.forEach((st, i) => { g += box(st.body, 12 + i * 147, ty, ts); });
  let lab = `<g transform="translate(${kx},${ky}) scale(${k})">${notes}</g>`;
  states.forEach((st, i) => { lab += `<rect x="${12 + i * 147}" y="${ty}" width="${600 * ts}" height="${1040 * ts}" fill="none" stroke="#555" stroke-width="1"/>` + st.cap.split('|').map((l, j) => `<text x="${12 + i * 147 + 67}" y="${ty + 1040 * ts + 20 + j * 17}" font-size="15" text-anchor="middle" fill="#fff">${l}</text>`).join(''); });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 ${H3}" width="600" height="${H3}">${grain}
<rect width="600" height="${H3}" fill="#000"/>
<g filter="url(#grain)">${g}</g>
<g font-family="Helvetica, Arial, sans-serif" fill="#fff">
<text x="22" y="44" font-size="30" font-weight="700">${title}</text><text x="22" y="72" font-size="19">${sub}</text>
${lab}
<text x="22" y="${ty - 14}" font-size="17" font-weight="700">How it changes:</text>
<text x="22" y="${H3 - 12}" font-size="15">${foot}</text>
</g></svg>`;
}

// ---------- 1. NEVER WHOLE THE SAME WAY TWICE: mismatched letter boxes zigzag down a leaning mast; a draw each night decides which letters are dark.
function r1(st) {
  const { adamDead = [], trabDead = [] } = st;
  let s = wash(0, 4.2), g = '';
  g += rect(-.13, .4, .13, 12.4, `fill="${MOONLIT}"`) + rect(.02, .4, .13, 12.4, `fill="#3e3e3e"`);
  // the small angled panel on top with Adam in script
  const pan = [[-2.6, 10.4], [1.6, 10.6], [2.0, 12.3], [-2.9, 11.9]];
  g += poly(pan, `fill="${DARKP}"`);
  g += adamScript(-2.35, 10.85, 3.3, { dead: adamDead });
  // seven boxes, none alike, zigzagging either side of the mast
  const xs = [-.75, .7, -.8, .75, -.7, .8, -.75], ws = [1.0, .9, 1.05, .95, 1.1, .92, 1.0], rots = [-5, 4, -2, 6, -4, 3, -6], rx = [.05, .3, .0, .45, .1, .2, .0];
  const list = [];
  NAME.split('').forEach((ch, i) => {
    const top = 9.9 - i * 1.18, cx = xs[i], w = ws[i];
    g += `<g transform="rotate(${rots[i]} ${px(cx)} ${py(top - .5)})"><rect x="${px(cx - w / 2)}" y="${py(top + .05)}" width="${w * S}" height="${1.08 * S}" rx="${rx[i] * S}" fill="${DARKP}"/></g>`;
    list.push({ ch, cx, top: top - .1, w: .58, h: .78, rot: rots[i] });
  });
  g += blockWord(list, DARKP, { dead: trabDead, gl: SLAB });
  // the arrow: a hooked bulb arrow from the foot of the mast, pointing down to the lot
  const ar = [[.2, 1.95], [2.6, 1.95], [3.2, 1.2]];
  g += `<path d="${pathOf(ar)}" fill="none" stroke="#3a3a3a" stroke-width="${.4 * S}"/>`;
  const d = norm([.6, -.75]); g += poly(headTri(ar[2], d, .5, .7), `fill="#3a3a3a"`);
  g += litBulbs([...sample(ar, .3, .09, .1), ...sample(ar, .3, -.09, .25), ...sample(headTri([3.25, 1.13], d, .32, .45), .25)], () => true);
  s += `<g transform="rotate(4 ${px(0)} ${py(.4)})">${g}</g>` + rect(-1.2, 0, 1.2, .4, `fill="${MOONLIT}"`);
  return s + person(-3.0, true);
}

// ---------- 2. STATIC: the arrow's bulbs crackle at random, in step with the bolts from the tower out back; ADAM is spelled in those bulbs.
function r2(st) {
  const { p = 1, bolt = false, seed = 3 } = st;
  let s = wash(0, 4.4, bolt ? 1.6 : 1);
  if (bolt) s += `<ellipse cx="${px(0)}" cy="${py(6)}" rx="${4.6 * S}" ry="${5.5 * S}" fill="#fff" opacity=".12" filter="url(#blur2)"/>`;
  // two raked legs, a stone base
  s += stoneBase(-2.4, 2.4, .7, true);
  s += poly([[-1.9, .7], [-1.6, .7], [-.5, 5.4], [-.8, 5.4]], `fill="${MOONLIT}"`) + poly([[1.6, .7], [1.9, .7], [1.0, 5.4], [.7, 5.4]], `fill="${MOONLIT}"`);
  // a long band with TRABOLD in neon block, steady
  s += poly([[-3.9, 5.3], [3.9, 5.3], [4.1, 7.0], [-3.7, 7.0]], `fill="${DARKP}"`);
  s += blockWord(rowOf(NAME, .1, 6.75, .7, 1.2, .26), DARKP, { flick: 5 });
  // above: an angled panel with ADAM in bulbs
  s += poly([[-3.0, 7.5], [1.8, 7.5], [2.4, 10.0], [-3.5, 9.4]], `fill="${DARKP}"`);
  const lit = p >= 1 ? () => true : chance(seed, p);
  s += bulbWord('ADAM', -.55, 9.1, .95, 1.3, .3, lit);
  // the arrow through both, tail high right, head low left; its bulbs crackle too
  const ar = [[3.6, 11.6], [-3.3, 3.2]], d = norm([-6.9, -8.4]);
  s += `<path d="${pathOf([[3.6, 11.6], [2.5, 10.25]])}" stroke="#3a3a3a" stroke-width="${.42 * S}"/><path d="${pathOf([[-2.6, 4.1], [-3.3, 3.2]])}" stroke="#3a3a3a" stroke-width="${.42 * S}"/>`;
  s += poly(headTri([-3.3, 3.2], d, .55, .8), `fill="#3a3a3a"`);
  const lit2 = p >= 1 ? () => true : chance(seed + 7, p);
  s += litBulbs([...sample([[3.6, 11.6], [2.45, 10.2]], .28), ...sample([[-2.55, 4.15], [-3.3, 3.2]], .28), ...sample(headTri([-3.35, 3.15], d, .36, .5), .25)], lit2);
  return s + person(3.2, true);
}

// ---------- 3. THE WIND: an arrow on a pivot turns in the same wind as the brush, and points at the door only when the air is still; Adam hangs on chains and swings.
function r3(st) {
  const { turn = 0, swing = 0 } = st;    // turn: 0 = pointing at the door (end-on), ±1 = side-on; swing in degrees
  let s = wash(0, 4.2);
  s += rect(-.12, .5, .12, 11.0, `fill="${MOONLIT}"`) + poly([[-1.0, 0], [1.0, 0], [.6, .5], [-.6, .5]], `fill="${MOONLIT}"`);
  // the big fixed panel: a pinched shape, TRABOLD in standoff tube over painted capitals
  s += `<path d="M${P(-3.6, 8.2)} Q${P(0, 7.6)} ${P(3.6, 8.2)} Q${P(3.0, 6.9)} ${P(3.6, 5.6)} Q${P(0, 6.2)} ${P(-3.6, 5.6)} Q${P(-3.0, 6.9)} ${P(-3.6, 8.2)} Z" fill="${DARKP}"/>`;
  rowOf(NAME, 0, 7.55, .62, 1.2, .2).forEach(L => { s += tube(L.ch, letterT(L.ch, L.cx, L.top, L.w, L.h), { gl: SLAB, outer: 4.6, inner: 0, col: '#5a5a5a', bg: '#5a5a5a' }); });
  s += blockWord(rowOf(NAME, 0, 7.55, .62, 1.2, .2), '#5a5a5a', { gl: SLAB, flick: 2 });
  // an arm, and Adam on a board on two chains, swinging
  s += rect(-.1, 4.75, 2.6, 4.9, `fill="${MOONLIT}"`);
  const pivot = [1.3, 4.75];
  let b = line([.3, 4.75], [.3, 3.95], '#777', 1.6) + line([2.3, 4.75], [2.3, 3.95], '#777', 1.6);
  b += `<rect x="${px(-.05)}" y="${py(3.95)}" width="${2.7 * S}" height="${1.2 * S}" rx="${.15 * S}" fill="${DARKP}"/>` + adamScript(.2, 3.05, 2.2, { w: 2.3 });
  s += `<g transform="rotate(${swing} ${px(pivot[0])} ${py(pivot[1])})">${b}</g>`;
  // on top, the arrow on its pivot: side-on it shows its whole length, end-on only its head
  const len = 3.6 * Math.abs(turn) + .5, dir = turn >= 0 ? 1 : -1, u = 11.6;
  const tailX = -dir * len / 2, headX = dir * len / 2;
  s += `<path d="${pathOf([[tailX, u], [headX - dir * .3, u]])}" stroke="#3a3a3a" stroke-width="${.42 * S}"/>`;
  const tri = Math.abs(turn) > .05 ? headTri([headX - dir * .3, u], [dir, 0], .6, .85) : [[-.55, u], [0, u + .55], [.55, u], [0, u - .55]];
  s += poly(tri, `fill="#3a3a3a"`);
  s += litBulbs([...(Math.abs(turn) > .05 ? [...sample([[tailX, u + .1], [headX - dir * .3, u + .1]], .3), ...sample([[tailX, u - .1], [headX - dir * .3, u - .1]], .3)] : []), ...sample([...tri, tri[0]], .25)], () => true);
  s += rect(-.04, 11.0, .04, u, `fill="#777"`);
  // the brush leaning the same way
  const r = rng(9); for (let i = 0; i < 9; i++) { const x = -3.8 + r() * 7.6, h = .3 + r() * .5; s += line([x, 0], [x + swing * .02 + .05, h], '#666', 2); }
  return s + person(-3.0, true);
}

// ---------- 4. THE BROKEN FLASHER: each piece has its own timer; the order never repeats and the whole sign is lit only now and then.
function r4(st) {
  const { on = [1, 1, 1, 1, 1, 1] } = st;   // starburst, Adam disc, tiles, arrow, small box, edge tube
  let s = wash(0, 4.2), g = '';
  s += rect(-2.6, 0, 2.6, .25, `fill="${MOONLIT}"`);
  const r = rng(5); for (let i = 0; i < 16; i++) { const x = -2.3 + r() * 4.6, h = .2 + r() * .5; s += line([x, .3], [x + (r() - .5) * .3, .3 + h], '#666', 1.4); }
  g += rect(-.13, .3, .13, 11.6, `fill="${MOONLIT}"`);
  // top: starburst
  const sp = Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + .3, rr = i % 2 ? .8 : 1.15; return [Math.cos(a) * rr, 11.6 + Math.sin(a) * rr]; });
  sp.forEach(q => { g += line([0, 11.6], q, '#777', 2); });
  g += litBulbs(sp, () => on[0]);
  // a round disc with Adam in script
  g += `<circle cx="${px(0)}" cy="${py(9.6)}" r="${1.2 * S}" fill="${DARKP}"/>`;
  g += on[1] ? neon(arcPts(0, 9.6, 1.08, 0, 360, 40), { w: 1.4, op: .3 }) + adamScript(-.95, 9.2, 1.95, { w: 2.2 }) : adamScript(-.95, 9.2, 1.95, { w: 2.2, dead: [0, 1, 2, 3] });
  // the pinched panel with TRABOLD on tiles
  g += `<path d="M${P(-3.1, 8.0)} Q${P(0, 7.4)} ${P(3.1, 8.0)} Q${P(2.4, 6.7)} ${P(3.1, 5.4)} Q${P(0, 6.0)} ${P(-3.1, 5.4)} Q${P(-2.4, 6.7)} ${P(-3.1, 8.0)} Z" fill="${DARKP}"/>`;
  rowOf(NAME, 0, 7.2, .52, .82, .2).forEach(L => { g += rect(L.cx - .33, L.top - .95, L.cx + .33, L.top + .12, `fill="${on[2] ? '#b0b0b0' : '#555'}"`); });
  rowOf(NAME, 0, 7.1, .46, .7, .26).forEach(L => { const tr = letterT(L.ch, L.cx, L.top, L.w, L.h); g += tube(L.ch, tr, { gl: SLAB, outer: 4.4, inner: 0, col: '#111', bg: '#111' }) + tube(L.ch, tr, { gl: SLAB, outer: .9, inner: 0, col: on[2] ? '#fff' : '#444', bg: '#fff' }); });
  // hooked arrow, bolted on
  const ar = [[-2.2, 4.8], [1.9, 4.8], [2.5, 3.9]], d = norm([.6, -.9]);
  g += `<path d="${pathOf(ar)}" fill="none" stroke="#3a3a3a" stroke-width="${.4 * S}"/>` + poly(headTri(ar[2], d, .5, .7), `fill="#3a3a3a"`);
  g += litBulbs([...sample(ar, .3, .09, .1), ...sample(ar, .3, -.09, .25), ...sample(headTri([2.55, 3.83], d, .32, .45), .25)], () => on[3]);
  // small plastic box
  g += rect(-1.0, 2.5, 1.0, 3.3, `fill="${on[4] ? '#8a8a8a' : '#2e2e2e'}"`) + (on[4] ? rect(-1.0, 2.5, 1.0, 3.3, `fill="#fff" opacity=".2" filter="url(#blur)"`) : '');
  s += `<g transform="rotate(-3 ${px(0)} ${py(.3)})">${g}</g>`;
  return s + person(-3.2, true);
}

// ---------- 5. LAMPS ON PAINTED LETTERS: TRABOLD huge and painted, lit by seven gooseneck lamps that fail and come back night by night; Adam small, in neon, always on.
function r5(st) {
  const { lamps = [1, 1, 1, 1, 1, 1, 1] } = st;
  let s = wash(0, 4.6, 1.1);
  // V legs on a long low base
  s += stoneBase(-3.6, 3.6, .6, true);
  [[-2.6, -1.6], [2.6, 1.6]].forEach(([a, b]) => { s += poly([[a - .15, .6], [a + .15, .6], [b + .1, 3.8], [b - .2, 3.8]], `fill="${MOONLIT}"`) + poly([[a - .15 + (a < 0 ? 1.4 : -1.4), .6], [a + .15 + (a < 0 ? 1.4 : -1.4), .6], [b + .1, 3.8], [b - .2, 3.8]], `fill="#444"`); });
  // the long panel, its top edge rising to the right
  s += poly([[-4.1, 3.8], [4.1, 3.8], [4.2, 7.9], [-4.0, 7.2]], `fill="#2c2c2c"`);
  // seven painted letters; a lit one has a lamp's cone over it
  const L = rowOf(NAME, 0, 6.6, .92, 2.2, .18);
  L.forEach((l, i) => {
    const lampU = 7.95 + i * .1;
    s += line([l.cx, lampU - .25], [l.cx, lampU + .35], '#777', 2) + line([l.cx, lampU + .35], [l.cx + .35, lampU + .35], '#777', 2);
    s += `<path d="M${P(l.cx + .2, lampU + .4)} L${P(l.cx + .5, lampU + .4)} L${P(l.cx + .55, lampU + .15)} L${P(l.cx + .15, lampU + .15)} Z" fill="#777"/>`;
    if (lamps[i]) s += `<path d="M${P(l.cx + .2, lampU + .15)} L${P(l.cx + .55, lampU + .15)} L${P(l.cx + .7, 4.0)} L${P(l.cx - .7, 4.0)} Z" fill="#fff" opacity=".22" filter="url(#blur)"/>` + `<circle cx="${px(l.cx + .35)}" cy="${py(lampU + .12)}" r="4" fill="#fff"/>`;
    s += tube(l.ch, letterT(l.ch, l.cx, l.top, l.w, l.h), { gl: SLAB, outer: 3.6, inner: 0, col: lamps[i] ? '#d8d8d8' : '#4a4a4a', bg: '#000' });
  });
  // Adam, small, in neon, in the high corner
  s += adamScript(1.3, 7.15, 2.0, { w: 2.2 });
  // the arrow: bulbs run along the top edge and drop off the low end
  const ar = [[3.6, 8.1], [-4.0, 7.45], [-4.4, 5.0]];
  s += `<path d="${pathOf(ar)}" fill="none" stroke="#3a3a3a" stroke-width="${.32 * S}"/>`;
  const d = [0, -1]; s += poly(headTri([-4.4, 5.0], d, .45, .7), `fill="#3a3a3a"`);
  s += litBulbs([...sample(ar, .3, 0, .1), ...sample(headTri([-4.4, 4.95], d, .28, .42), .24)], () => true);
  return s + person(3.6, true);
}

// ---------- 6. THE REAL MOON: the neon moon lights as much of itself as tonight's real moon; Adam Trabold in script and block below; a shooting star fires at random.
function r6(st) {
  const { phase = .3, star = true } = st;     // phase 0 new, .25 quarter, .5 full (lit fraction 0..1 as cos)
  let s = wash(0, 4.2);
  s += rect(-.1, .5, .1, 9.0, `fill="${MOONLIT}"`) + rect(-.6, 0, .6, .5, `fill="${MOONLIT}"`);
  const cx = 0, cu = 10.7, R = 1.8;
  s += `<circle cx="${px(cx)}" cy="${py(cu)}" r="${R * S}" fill="${DARKP}"/>`;
  s += `<path d="${curveOf(arcPts(cx, cu, R, 0, 360, 40))}" fill="none" stroke="#3a3a3a" stroke-width="2.4"/>`;
  if (phase > .02) {
    const k = Math.cos(phase * 2 * Math.PI); // 1 new .. -1 full
    const limb = arcPts(cx, cu, R, -90, 90, 20);
    const term = Array.from({ length: 21 }, (_, i) => { const a = Math.PI / 2 - i * Math.PI / 20; return [cx + R * k * Math.cos(a), cu + R * Math.sin(a)]; }).reverse();
    const shape = phase >= .49 ? arcPts(cx, cu, R, 0, 360, 40) : [...limb, ...term.reverse()];
    s += poly(shape, `fill="#3a3a3a"`) + neon([...shape, shape[0]], { w: 1.6, dbl: true });
  }
  // the panel: Adam in script over TRABOLD in block
  const pan = [[-3.6, 4.6], [2.2, 4.8], [2.6, 8.0], [-3.9, 7.5]];
  s += poly(pan, `fill="${DARKP}"`);
  s += adamScript(-3.3, 6.45, 2.4, { w: 2.3 });
  s += blockWord(rowOf(NAME, -.65, 6.05, .55, .95, .16), DARKP, { flick: 4 });
  // shooting star = the arrow; fires at random
  const tail = [[3.9, 12.3], [3.2, 9.3], [2.4, 6.3], [1.6, 3.5], [1.1, 2.0]];
  s += litBulbs(sample(tail, .32), () => star);
  const stp = Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? .3 : .7; return [1.0 + r * Math.cos(a), 1.45 + r * Math.sin(a)]; });
  s += poly(stp, `fill="#333"`) + neon([...stp, stp[0]], { w: 2 });
  return s + person(-2.6, true);
}

const RIFFS = [
  ['Never whole the same way twice', r1, { adamDead: [1, 3], trabDead: [4] },
    tline(-1.6, 11.4, 120, 230) + ttag(116, 228, 'Adam: some|letters out', 'end') + tline(.9, 8.3, 470, 470) + ttag(474, 470, 'tonight|the O is out') + ttag(30, 1010, 'Which letters are dark is drawn fresh each night.', 'start', 23),
    [{ cap: 'one night|ADAM nearly dark', s: { adamDead: [1, 2, 3], trabDead: [] } }, { cap: 'next|A and O out', s: { adamDead: [], trabDead: [2, 4] } }, { cap: 'next|ad am, TRAB LD', s: { adamDead: [1], trabDead: [4] } }, { cap: 'now and then|all of it', s: {} }],
    'Random: which letters are dark, drawn each night. Fixed: never the T, never two side by side.'],
  ['Static in the bulbs', r2, { p: .55, seed: 3 },
    ttag(30, 140, 'the bulbs crackle at random, like static,|and flash all at once when the tower out back|throws a bolt; ADAM shows when they settle', 'start', 23),
    [{ cap: 'settled|ADAM reads', s: { p: 1 } }, { cap: 'static', s: { p: .5, seed: 5 } }, { cap: 'a bolt out back|all flash', s: { p: 1, bolt: true } }, { cap: 'after', s: { p: .18, seed: 8 } }],
    'Random: which bulbs are lit, moment to moment. Fixed: TRABOLD in neon, always steady.'],
  ['Turns in the wind', r3, { turn: .8, swing: 9 },
    ttag(30, 140, 'the arrow turns in the same wind as the brush;|it points at the door only when the air is still', 'start', 23) + tline(1.4, 3.4, 470, 760) + ttag(474, 760, 'Adam swings|on chains'),
    [{ cap: 'still: points|at the door', s: { turn: 0, swing: 0 } }, { cap: 'a breeze', s: { turn: -.55, swing: -5 } }, { cap: 'a gust', s: { turn: 1, swing: 14 } }, { cap: 'dying down', s: { turn: .3, swing: 4 } }],
    'Random: the wind, so where the arrow points and how Adam swings. Fixed: the name.'],
  ['A flasher that has lost its order', r4, { on: [1, 0, 1, 1, 0, 1] },
    ttag(30, 140, 'every piece has its own timer; the order never|repeats, and all of it is lit only now and then', 'start', 23),
    [{ cap: 'the tiles|and the arrow', s: { on: [0, 0, 1, 1, 0, 0] } }, { cap: 'the disc|and the burst', s: { on: [1, 1, 0, 0, 1, 0] } }, { cap: 'the arrow alone', s: { on: [0, 0, 0, 1, 0, 0] } }, { cap: 'all of it', s: { on: [1, 1, 1, 1, 1, 1] } }],
    'Random: which piece lights when. Fixed: each piece looks the same every time it lights.'],
  ['Painted letters under lamps', r5, { lamps: [1, 1, 0, 1, 1, 0, 1] },
    ttag(30, 140, 'TRABOLD is painted, lit by its own lamps;|a lamp fails one night and is back the next.|Adam is small, in neon, always on', 'start', 23),
    [{ cap: 'all lamps', s: {} }, { cap: 'two out', s: { lamps: [1, 0, 1, 1, 1, 1, 0] } }, { cap: 'half out', s: { lamps: [0, 1, 0, 1, 0, 1, 1] } }, { cap: 'one left', s: { lamps: [0, 0, 0, 0, 1, 0, 0] } }],
    'Random: which lamps work tonight. Fixed: Adam in neon; the arrow runs.'],
  ['The real moon', r6, { phase: .2 },
    ttag(30, 140, 'the neon moon lights as much as tonight’s real moon;|the shooting star, which is the arrow, fires at random', 'start', 23),
    [{ cap: 'new moon', s: { phase: 0, star: false } }, { cap: 'crescent', s: { phase: .15, star: false } }, { cap: 'half', s: { phase: .25, star: true } }, { cap: 'full', s: { phase: .5, star: false } }],
    'Random: when the shooting star fires. Real: the moon’s shape. Fixed: Adam Trabold.'],
];
RIFFS.forEach(([title, f, mainSt, notes, states, foot], i) => {
  fs.writeFileSync(OUT + `riff3-${i + 1}.svg`, compose(title, 'Lit at night', f(mainSt), notes, states.map(x => ({ cap: x.cap, body: f(x.s) })), foot));
});
console.log('round three written');
