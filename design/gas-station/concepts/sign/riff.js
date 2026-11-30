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

// 1. THE SWEPT WING: one long Googie wing on a tapered post, its low end sweeping into the arrow; the name steps down it in display capitals.
function riff1() {
  let s = wash(.6, 4.4);
  // tapered post and a raked strut, on a small concrete block
  s += poly([[-.32, .4], [.32, .4], [.15, 6.6], [-.15, 6.6]], `fill="${MOONLIT}"`);
  s += poly([[1.4, .4], [1.65, .4], [.45, 5.6], [.25, 5.6]], `fill="#444"`);
  s += rect(-.9, 0, 2.2, .4, `fill="${MOONLIT}"`);
  // the wing: a thick swept band, sharp at the high end, turning down into the arrow at the low end
  const c = [[-3.7, 9.9], [-2.9, 9.0], [-.8, 7.3], [1.3, 5.6], [2.4, 4.4], [2.8, 3.3]];
  s += `<path d="${curveOf(c)}" fill="none" stroke="${DARKP}" stroke-width="${1.45 * S}" stroke-linecap="butt"/>`;
  s += poly([[-3.7, 9.9], [-4.2, 10.6], [-2.95, 10.45]], `fill="${DARKP}"`);
  const d = norm([.35, -1]), E = [2.85, 3.15];
  s += poly(headTri(E, d, 1.0, 1.25), `fill="${DARKP}"`);
  // its edge in a single tube, faint
  const curvePts = []; for (let i = 0; i < c.length - 1; i++) for (let t = 0; t < 1; t += .1) { const a = c[Math.max(0, i - 1)], p1 = c[i], q = c[i + 1], e = c[Math.min(c.length - 1, i + 2)]; const t2 = t * t, t3 = t2 * t; curvePts.push([0, 1].map(k => .5 * ((2 * p1[k]) + (-a[k] + q[k]) * t + (2 * a[k] - 5 * p1[k] + 4 * q[k] - e[k]) * t2 + (-a[k] + 3 * p1[k] - 3 * q[k] + e[k]) * t3))); }
  // the name: upright display capitals, each a step lower, following the wing down
  const A0 = [-3.0, 9.5], A1 = [1.15, 6.2];
  const L = NAME.split('').map((ch, i) => ({ ch, cx: A0[0] + (A1[0] - A0[0]) * i / 6, top: A0[1] + (A1[1] - A0[1]) * i / 6, w: .5, h: .82 }));
  s += litName(L, DARKP, 'O', 'R', 0, SLAB);
  // bulbs along the wing's lower edge, running down into the arrow; the head always lit
  s += bulbs(sample(curvePts, .3, -.5, .2), true, .3) + bulbs(sample([...headTri([E[0] + d[0] * .15, E[1] + d[1] * .15], d, .68, .85)], .26), true, 0);
  s += person(-2.6, true);
  const notes = num(-3.6, 11.2, 1) + num(-1.6, 6.0, 2) + num(3.7, 2.4, 3) +
    tag(40, 150, 'the name lights a letter at a time down the wing,|then the bulbs run down into the arrow, then all flash') +
    `<line x1="${px(.1)}" y1="${py(6.95)}" x2="470" y2="560" stroke="#fff" stroke-width="1.4"/>` + tag(476, 566, 'the O|stutters') + riffFoot();
  return riffPage('A swept wing', 'Lit at night', s, notes);
}

// 2. THE ROCKET UP THE MAST: a boomerang panel with the name across, a neon rocket climbing the mast above it in three steps to a burst of lamps.
function riff2() {
  let s = wash(0, 4.2);
  s += rect(-.13, .5, .13, 12.2, `fill="${MOONLIT}"`) + rect(.02, .5, .13, 12.2, `fill="#3e3e3e"`);
  s += poly([[-1.4, 0], [1.4, 0], [1.0, .5], [-1.0, .5]], `fill="${MOONLIT}"`);
  // the boomerang panel: its right wing sweeps down into the arrow
  const pan = [[-3.9, 6.6], [2.6, 6.9], [4.2, 4.0], [3.6, 3.9], [2.2, 5.2], [-3.3, 5.1]];
  s += poly(pan, `fill="${DARKP}"`);
  s += neon([...pan, pan[0]], { w: 1.4, op: .3, halo: 8 });
  s += litName(row(-.55, 6.45, .58, 1.05, .2, -8), DARKP, 'O', 'A');
  s += bulbs([...sample([[2.55, 6.6], [3.95, 4.1]], .28), ...sample([[2.25, 5.35], [3.6, 4.05]], .3)], true, .2);
  // the rocket, three times up the mast, lit in turn
  const rocket = (u, op) => { const b = [[0, u + 1.3], [.32, u + .7], [.32, u - .2], [.6, u - .55], [-.6, u - .55], [-.32, u - .2], [-.32, u + .7]];
    return `<g opacity="${op}">` + neon([...b, b[0]], { w: 2 }) + neon([[-.2, u - .6], [0, u - 1.3], [.2, u - .6]], { w: 1.8, dash: '6 5' }) + `</g>`; };
  s += rocket(7.9, .45) + rocket(9.5, .7) + rocket(11.0, 1);
  // the burst on top: bare lamps on spokes
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? .7 : 1.05; s += line([0, 12.6], [Math.cos(a) * r, 12.6 + Math.sin(a) * r], '#777', 2); }
  s += bulbs(Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, r = i % 2 ? .7 : 1.05; return [Math.cos(a) * r, 12.6 + Math.sin(a) * r]; }), true, 0);
  s += person(-2.4, true);
  const notes = num(-1.0, 7.6, 1) + num(-1.0, 9.2, 2) + num(-1.0, 10.8, 3) + num(-1.4, 12.6, 4) +
    tag(410, 180, 'the rocket climbs|in three steps,|then the lamps|on top burst') + tag(470, 760, 'the wing ends|in the arrow') +
    `<line x1="${px(.85)}" y1="${py(5.4)}" x2="262" y2="684" stroke="#fff" stroke-width="1.4"/>` + tag(256, 690, 'stutters', 'end') + riffFoot();
  return riffPage('A rocket up the mast', 'Lit at night', s, notes);
}

// 3. ADDED TO OVER THE DECADES: mismatched pieces up a leaning mast, oldest at the bottom.
function riff3() {
  let s = wash(.2, 4.2);
  // weedy curb island
  s += rect(-2.6, 0, 2.6, .25, `fill="${MOONLIT}"`) + rect(-2.4, .25, 2.4, .32, `fill="#2a2a2a"`);
  const r = rng(5); for (let i = 0; i < 18; i++) { const x = -2.3 + r() * 4.6, h = .2 + r() * .5; s += line([x, .3], [x + (r() - .5) * .3, .3 + h], '#666', 1.4); }
  let g = '';
  g += rect(-.13, .3, .13, 12.0, `fill="${MOONLIT}"`) + rect(.02, .3, .13, 12.0, `fill="#3e3e3e"`);
  // 1940s: a rounded box near the bottom, its old word gone; one tube still lit along its edge
  g += `<rect x="${px(-1.5)}" y="${py(3.9)}" width="${3.0 * S}" height="${1.3 * S}" rx="${.35 * S}" fill="${DARKP}"/>`;
  g += neon([[-1.25, 3.7], [1.25, 3.7]], { w: 1.6, op: .3, dash: '40 14 18 30' });
  // 1950s: the pinched four-pointed panel with the name on seven tiles
  const pin = [[-3.0, 8.4], [0, 7.95], [3.0, 8.4], [2.45, 7.0], [3.0, 5.6], [0, 6.05], [-3.0, 5.6], [-2.45, 7.0]];
  g += `<path d="M${P(-3.0, 8.4)} Q${P(0, 7.7)} ${P(3.0, 8.4)} Q${P(2.2, 7.0)} ${P(3.0, 5.6)} Q${P(0, 6.3)} ${P(-3.0, 5.6)} Q${P(-2.2, 7.0)} ${P(-3.0, 8.4)} Z" fill="${DARKP}"/>`;
  row(0, 7.5, .52, .82, .2).forEach(L => { g += rect(L.cx - .33, L.top - .95, L.cx + .33, L.top + .12, `fill="#b0b0b0"`) + rect(L.cx - .33, L.top - .95, L.cx + .33, L.top + .12, `fill="#fff" opacity=".25" filter="url(#blur)"`); });
  row(0, 7.4, .46, .7, .26).forEach(L => { const tr = letterT(L.ch, L.cx, L.top, L.w, L.h); g += tube(L.ch, tr, { gl: SLAB, outer: 4.4, inner: 0, col: '#111', bg: '#111' }) + tube(L.ch, tr, { gl: SLAB, outer: .9, inner: 0, col: '#fff', bg: '#fff', dash: L.ch === 'D' ? '3 2.6' : null }); });
  // 1960s: a bulb arrow bolted on across the mast at a slant
  const ar = [[-2.4, 4.9], [1.6, 5.3]];
  g += `<path d="${pathOf(ar)}" fill="none" stroke="#3a3a3a" stroke-width="${.4 * S}"/>`;
  const d = norm([4, .4]); g += poly(headTri(ar[1], d, .5, .75), `fill="#3a3a3a"`);
  g += bulbs([...sample(ar, .3, .09, .1), ...sample(ar, .3, -.09, .25)], true, .35) + bulbs(sample([...headTri([1.7, 5.31], d, .32, .5)], .25), true, 0);
  // a small box higher up, blank, lit inside (plastic, the newest piece)
  g += rect(-1.0, 9.0, 1.0, 9.9, `fill="#8a8a8a"`) + rect(-1.0, 9.0, 1.0, 9.9, `fill="#fff" opacity=".2" filter="url(#blur)"`);
  // top: a starburst of lamps that turns
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .2, rr = i % 2 ? .8 : 1.15; g += line([0, 11.4], [Math.cos(a) * rr, 11.4 + Math.sin(a) * rr], '#777', 2); }
  g += bulbs(Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + .2, rr = i % 2 ? .8 : 1.15; return [Math.cos(a) * rr, 11.4 + Math.sin(a) * rr]; }), true, .25);
  s += `<g transform="rotate(4 ${px(0)} ${py(.3)})">${g}</g>`;
  // a little bracket sign on its own post at the foot, its tubes dead
  s += rect(2.9, 0, 3.0, 1.5, `fill="${MOONLIT}"`) + rect(2.3, 1.0, 3.6, 1.5, `fill="#333"`);
  s += person(-3.3, true);
  const notes = tag(400, 170, 'a starburst that|turns (about 1965)') + tag(420, 330, 'a plastic box,|lit, blank (1970s)') + tag(30, 440, 'name on tiles,|neon over them|(about 1952);|the D stutters') + tag(430, 720, 'bulb arrow|bolted on (1960)') + tag(150, 790, 'the oldest box,|word gone (1940s)') + tag(420, 860, 'small sign,|tubes dead') + riffFoot();
  return riffPage('Added to over the decades', 'Lit at night', s, notes);
}

// 4. THE MOON AND THE SHOOTING STAR: a big neon crescent on a slim post, the name hung below it, a shooting star for the arrow.
function riff4() {
  let s = wash(0, 4.2);
  s += rect(-.1, .5, .1, 9.0, `fill="${MOONLIT}"`) + rect(-.6, 0, .6, .5, `fill="${MOONLIT}"`);
  // crescent: outer circle and a bite
  const cx = .2, cu = 10.6, R = 1.9;
  const outer = arcPts(cx, cu, R, 60, 300, 30), inner = arcPts(cx + .95, cu + .15, 1.55, 250, 105, 30);
  s += poly([...outer, ...inner], `fill="${DARKP}"`);
  s += neon([...outer, ...inner, outer[0]], { w: 1.6, dbl: true });
  // the name hung from the lower horn, one plate under another on short chains
  const pan = [[-3.7, 4.9], [2.0, 5.1], [2.4, 7.9], [-4.0, 7.3]];
  s += poly(pan, `fill="${DARKP}"`) + neon([...pan, pan[0]], { w: 1.2, op: .25, halo: 7 });
  s += scriptName(-3.3, 5.45, 4.6, { flick: 6 });
  // the shooting star: a tail of bulbs from up right down to a star near the ground; the head is the arrow
  const tail = [[3.9, 12.0], [3.2, 9.0], [2.4, 6.0], [1.6, 3.4], [1.1, 1.9]];
  s += bulbs(sample(tail, .32), true, .3);
  const st = (x, u, r1, r2) => Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? r2 : r1; return [x + r * Math.cos(a), u + r * Math.sin(a)]; });
  s += poly(st(1.0, 1.45, .7, .3), `fill="#333"`) + neon([...st(1.0, 1.45, .7, .3), st(1.0, 1.45, .7, .3)[0]], { w: 2 });
  // a few loose star bulbs that twinkle
  s += bulbs([[-3.2, 12.3], [-2.4, 11.0], [-3.6, 9.4], [2.8, 12.6], [-1.8, 12.9], [3.6, 7.6]], true, 0);
  s += person(-2.6, true);
  const notes = num(-1.4, 10.6, 1) + num(-3.6, 8.1, 2) + num(3.1, 12.7, 3) +
    tag(470, 720, 'the tail runs|down to the|star: the arrow') + tag(40, 160, 'stars twinkle,|one at a time') +
    `<line x1="${px(.1)}" y1="${py(5.4)}" x2="230" y2="720" stroke="#fff" stroke-width="1.4"/>` + tag(226, 740, 'the o stutters', 'end') + riffFoot();
  return riffPage('The moon and a shooting star', 'Lit at night', s, notes);
}

// 5. THE PUMP GLOBE: the globe off his pumps, made huge, on a rusted steel trestle.
function riff5() {
  let s = wash(0, 4.4);
  // trestle
  const legs = [[-2.6, 0], [-1.3, 5.6], [2.6, 0], [1.3, 5.6]];
  s += line(legs[0], legs[1], MOONLIT, 5) + line(legs[2], legs[3], MOONLIT, 5) + line([-1.9, 0], [-.8, 5.6], '#444', 4) + line([1.9, 0], [.8, 5.6], '#444', 4);
  s += line([-2.3, 1.3], [2.0, 4.3], '#555', 2) + line([2.3, 1.3], [-2.0, 4.3], '#555', 2) + line([-2.25, 1.5], [2.25, 1.5], '#555', 2.4) + line([-1.6, 4.3], [1.6, 4.3], '#555', 2.4);
  s += rect(-1.5, 5.5, 1.5, 5.8, `fill="${MOONLIT}"`);
  // the globe: a disc in a ring, a little cap on top like the real ones
  const cx = 0, cu = 8.3, R = 2.5;
  s += `<circle cx="${px(cx)}" cy="${py(cu)}" r="${R * S}" fill="${DARKP}"/>` + rect(-.5, 10.75, .5, 11.1, `fill="${MOONLIT}"`) + rect(-.9, 5.75, .9, 5.95, `fill="${MOONLIT}"`);
  s += `<circle cx="${px(cx)}" cy="${py(cu)}" r="${R * S}" fill="#fff" opacity=".18" filter="url(#blur2)"/>`;
  s += neon(arcPts(cx, cu, R - .15, 0, 360, 48), { w: 1.6, dbl: true });
  s += scriptName(-2.05, 7.55, 4.0, { flick: 2, w: 2.4 });
  // bulbs round the rim, chasing
  s += bulbs(arcPts(cx, cu, R + .12, 0, 355, 40), true, .25);
  // the arrow through the trestle, pointing down to the lot
  const ar = [[-3.7, 4.0], [3.0, 2.7]], d = norm([6.7, -1.3]);
  s += `<path d="${pathOf(ar)}" fill="none" stroke="#3a3a3a" stroke-width="${.4 * S}"/>` + poly(headTri(ar[1], d, .5, .75), `fill="#3a3a3a"`);
  s += bulbs([...sample(ar, .3, .09, .1), ...sample(ar, .3, -.09, .25)], true, .33) + bulbs(sample(headTri([3.1, 2.68], d, .32, .5), .25), true, 0);
  s += person(-3.6, true) + pump(3.7, true);
  const notes = num(2.9, 10.6, 1) + num(2.9, 8.3, 2) + num(-3.2, 4.6, 3) + tag(360, 170, 'the rim runs round,|then the name,|then the arrow') +
    `<line x1="${px(-.9)}" y1="${py(8.1)}" x2="90" y2="420" stroke="#fff" stroke-width="1.4"/>` + tag(86, 426, 'the r|stutters', 'end') + tag(420, 1030, 'the pump, for size') + riffFoot();
  return riffPage('The pump globe, made huge', 'Lit at night', s, notes);
}

// 6. THE MARQUEE WALL: low and wide on a stone wall, the name over a field of bulbs, and one arrow that arcs over it.
function riff6() {
  let s = wash(0, 4.6, 1.2);
  s += stoneBase(-4.0, 4.0, 1.3, true);
  // the board, leaning back a little: drawn as a slightly narrower top
  const b = [[-3.8, 1.45], [3.8, 1.45], [3.6, 4.6], [-3.6, 4.6]];
  s += poly(b, `fill="${DARKP}"`);
  // field of bulbs, about a third dead, lit in a wave
  const field = []; for (let u = 1.75; u < 4.4; u += .3) for (let x = -3.45; x < 3.5; x += .3) field.push([x, u]);
  s += `<g opacity=".55">` + bulbs(field, true, .5) + `</g>`;
  s += bulbs([...sample([b[0], b[1], b[2], b[3], b[0]], .3)], true, .15);
  // the name in big slanted tube over the bulbs, on a dark band so it reads
  s += scriptName(-3.25, 1.95, 6.2, { flick: 3, w: 3.2, keep: DARKP });
  // the arrow: a long arc of bulbs from behind the wall's left end, over the board, down to the right
  const arc = [[-3.7, 1.3], [-3.2, 6.4], [-1.0, 9.4], [1.5, 9.4], [3.0, 7.3], [3.45, 5.4]];
  s += `<path d="${curveOf(arc)}" fill="none" stroke="#3a3a3a" stroke-width="${.45 * S}"/>`;
  const end = arc[arc.length - 1], d = norm([.25, -1]);
  s += poly(headTri(end, d, .6, .9), `fill="#3a3a3a"`);
  const curvePts = []; for (let i = 0; i < arc.length - 1; i++) for (let t = 0; t < 1; t += .1) { const a = arc[Math.max(0, i - 1)], p1 = arc[i], c = arc[i + 1], e = arc[Math.min(arc.length - 1, i + 2)]; const t2 = t * t, t3 = t2 * t; curvePts.push([0, 1].map(k => .5 * ((2 * p1[k]) + (-a[k] + c[k]) * t + (2 * a[k] - 5 * p1[k] + 4 * c[k] - e[k]) * t2 + (-a[k] + 3 * p1[k] - 3 * c[k] + e[k]) * t3))); }
  s += bulbs([...sample(curvePts, .32, .1, .1), ...sample(curvePts, .32, -.1, .26)], true, .3) + bulbs(sample(headTri([end[0] + d[0] * .1, end[1] + d[1] * .1], d, .38, .58), .26), true, 0);
  s += person(3.95, true);
  const notes = num(-4.1, 3.0, 1) + num(2.0, .65, 2) + num(0, 10.3, 3) + tag(40, 150, 'a wave runs across the bulbs, then the name|lights, then the arc runs over, then all flash') +
    `<line x1="${px(-1.0)}" y1="${py(1.9)}" x2="150" y2="1018" stroke="#fff" stroke-width="1.4"/>` + tag(146, 1036, 'the a stutters', 'end') + riffFoot();
  return riffPage('A marquee on a stone wall', 'Lit at night', s, notes);
}

[riff1, riff3, riff4, riff5, riff6].forEach((f, i) => fs.writeFileSync(OUT + `riff-${i + 1}.svg`, f()));
console.log('riffs written');
