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
  const d = GL[ch];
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

// =====================================================================
// A. THE TOWER — the list as agreed: seven boxes down one pole, hooked bulb arrow beside, stone base.
function optionA(night) {
  let s = '';
  // night: the light the sign throws on the ground and base
  if (night) s += `<ellipse cx="${px(0)}" cy="${py(0)}" rx="${4 * S}" ry="${.9 * S}" fill="url(#wash)"/>`;
  s += stoneBase(-1.5, 1.5, .7, night);
  // the pole: lit side and shade side
  s += rect(-.15, .7, .15, 12, `fill="${night ? '#2c2c2c' : DAY.pole}"`) + rect(.03, .7, .15, 12, `fill="${night ? '#1c1c1c' : DAY.poleSh}"`);
  s += rect(-.2, 12, .2, 12.12, `fill="${night ? '#1a1a1a' : DAY.poleSh}"`);
  // the boxes, on short arms, west of the pole
  const bw = .92, bh = 1.0, pitch = 1.07, cx = -.72;
  NAME.split('').forEach((ch, i) => {
    const top = 11.5 - i * pitch, bot = top - bh;
    s += rect(-.26, top - .25, -.15, top - .31, `fill="${night ? '#111' : DAY.poleSh}"`) + rect(-.26, bot + .25, -.15, bot + .31, `fill="${night ? '#111' : DAY.poleSh}"`);
    s += rect(cx - bw / 2, bot, cx + bw / 2, top, `fill="${night ? '#262626' : DAY.paint}"`);
    const tr = letterT(ch, cx, top - .14, .62, .72);
    if (!night) {
      s += tube(ch, tr, { outer: 2.6, inner: 0, col: DAY.letter, bg: DAY.letter });       // the painted letter, pale
      s += tube(ch, tr, { outer: 2.0, inner: 1.2, col: DAY.tubeD, bg: DAY.letter });       // the unlit double tube laid over it
    } else {
      const flick = ch === 'R';
      s += `<g opacity="${flick ? .35 : .8}">` + tube(ch, tr, { outer: 4.8, inner: 0, col: '#fff', bg: '#fff', extra: 'filter="url(#blur)"' }) + `</g>`;
      s += tube(ch, tr, { outer: 1.9, inner: .9, col: flick ? '#aaa' : '#fff', bg: '#262626', dash: flick ? '3 2.6' : (ch === 'O' ? '14 10 200' : null) });
    }
  });
  // the arrow: a steel channel down the east side, hooked in at the foot, head pointing down to the lot
  const line = [[.62, 11.3], [.62, 3.25], [-.05, 2.55]], w = .5;
  const d = norm([line[2][0] - line[1][0], line[2][1] - line[1][1]]);
  const E = line[2], tri = headTri(E, d, .62, .95);
  const st = night ? '#4a4a4a' : '#6c6c6c';
  s += `<path d="${pathOf(line)}" fill="none" stroke="${st}" stroke-width="${w * S}" stroke-linejoin="miter"/>`;
  s += poly(tri, `fill="${st}"`);
  // the notched tail, as in the 1963 patent
  s += poly([[.37, 11.25], [.87, 11.25], [1.05, 12.1], [.62, 11.72], [.19, 12.1]], `fill="${st}"`);
  s += `<path d="M${P(.62, 11.3)} L${P(.62 + .25, 11.3)}" stroke="${night ? '#111' : '#444'}" stroke-width="2"/>`;
  s += rect(.15, 9.3, .37, 9.38, `fill="${night ? '#111' : DAY.poleSh}"`) + rect(.15, 5.3, .37, 5.38, `fill="${night ? '#111' : DAY.poleSh}"`);
  const bl = [...sample(line, .34, .12, .15), ...sample(line, .34, -.12, .32)];
  const triIn = headTri([E[0] + d[0] * .12, E[1] + d[1] * .12], d, .42, .62);
  const outl = [...sample([triIn[0], triIn[1], triIn[2], triIn[0]], .3), ...sample([[.3, 11.88], [.62, 11.55], [.94, 11.88]], .2)];
  s += bulbs(bl, night, .33) + bulbs(outl, night, 0);   // dead bulbs on the shaft only: the head and the tail always read
  if (night) s += `<ellipse cx="${px(-.6)}" cy="${py(.15)}" rx="${2.6 * S}" ry="${.45 * S}" fill="url(#wash)" opacity=".7"/>`;
  s += person(2.4, night) + pump(3.35, night);
  const notes = night
    ? note(-1.2, 10.1, 150, 300, 'stutters', true) + note(-1.2, 6.8, 150, 560, 'a dead stretch|of tube', true) + note(.9, 6.5, 440, 560, 'about a third|of the bulbs dead', true) + footer(true) + baseNote(-.9, true)
    : note(-1.18, 11.0, 150, 250, 'paint, with|the tube over it', false) + note(.9, 8.0, 440, 420, 'bulb arrow,|bolted on later', false) + footer(false) + baseNote(-.9, false);
  return page({ title: 'Name in boxes down a pole', sub: night ? 'Lit at night' : 'By day, tubes off', night, body: s, notes });
}

// =====================================================================
// B. THE WING — a dark angled panel on two posts and a raked strut, the name across it, a bulb arrow through it, a blank board below.
function optionB(night) {
  let s = '';
  if (night) s += `<ellipse cx="${px(0)}" cy="${py(0)}" rx="${4.4 * S}" ry="${1.0 * S}" fill="url(#wash)"/>`;
  s += stoneBase(-2.7, 2.9, 1.0, night);
  const post = night ? '#2a2a2a' : DAY.pole, postSh = night ? '#1a1a1a' : DAY.poleSh;
  s += rect(-2.0, 1.07, -1.72, 6.1, `fill="${post}"`) + rect(-1.82, 1.07, -1.72, 6.1, `fill="${postSh}"`);
  s += rect(-.6, 1.07, -.32, 6.1, `fill="${post}"`) + rect(-.42, 1.07, -.32, 6.1, `fill="${postSh}"`);
  s += poly([[2.2, 1.07], [2.5, 1.07], [1.55, 6.1], [1.25, 6.1]], `fill="${post}"`);
  // blank board (PROPOSED): plastic, rails, letters gone
  const bx0 = -2.3, bx1 = 2.4, bu0 = 4.0, bu1 = 5.5;
  s += rect(bx0 - .1, bu0 - .1, bx1 + .1, bu1 + .1, `fill="${night ? '#202020' : '#555'}"`);
  s += rect(bx0, bu0, bx1, bu1, `fill="${night ? '#9a9a9a' : '#e2e2e2'}"`);
  if (night) s += rect(bx0, bu0, bx1, bu1, `fill="#fff" opacity=".25" filter="url(#blur)"`) + rect(.9, bu0, bx1, bu0 + .7, `fill="#6a6a6a"`);
  for (let i = 1; i < 4; i++) { const u = bu0 + i * (bu1 - bu0) / 4; s += `<line x1="${px(bx0)}" y1="${py(u)}" x2="${px(i === 2 ? .6 : bx1)}" y2="${py(u)}" stroke="${night ? '#555' : '#888'}" stroke-width="2"/>`; }
  s += `<line x1="${px(.6)}" y1="${py(bu0 + .75)}" x2="${px(1.3)}" y2="${py(bu0 + .55)}" stroke="${night ? '#555' : '#888'}" stroke-width="2"/>`;
  // the arrow passes behind the panel: tail out above, head out below on the left
  const tail = [[2.15, 9.3], [3.0, 11.0]], down = [[-2.55, 6.4], [-3.25, 4.75]];
  const aCol = night ? '#4a4a4a' : '#6c6c6c', aw = .5;
  s += `<path d="${pathOf(tail)}" stroke="${aCol}" stroke-width="${aw * S}" fill="none"/>`;
  const td = norm([tail[1][0] - tail[0][0], tail[1][1] - tail[0][1]]), tn = [-td[1], td[0]], T1 = tail[1];
  // the notched tail, as in the 1963 patent
  s += poly([[T1[0] + tn[0] * .42, T1[1] + tn[1] * .42], [T1[0] + tn[0] * .42 + td[0] * .85, T1[1] + tn[1] * .42 + td[1] * .85], [T1[0] + td[0] * .45, T1[1] + td[1] * .45], [T1[0] - tn[0] * .42 + td[0] * .85, T1[1] - tn[1] * .42 + td[1] * .85], [T1[0] - tn[0] * .42, T1[1] - tn[1] * .42]], `fill="${aCol}"`);
  s += `<path d="${pathOf(down)}" stroke="${aCol}" stroke-width="${aw * S}" fill="none"/>`;
  const dd = norm([down[1][0] - down[0][0], down[1][1] - down[0][1]]), tri = headTri(down[1], dd, .65, 1.0);
  s += poly(tri, `fill="${aCol}"`);
  // the panel: wider at the top, its top edge rising to the right
  const pan = [[-3.15, 6.05], [3.35, 6.05], [4.05, 10.05], [-3.9, 9.35]];
  s += poly(pan, `fill="${night ? '#232323' : DAY.paint}"`);
  s += poly([[-3.15, 6.05], [3.35, 6.05], [3.4, 6.35], [-3.2, 6.35]], `fill="${night ? '#151515' : '#2a2a2a'}"`);
  // the name across it
  const lw = .64, gap = .24, tot = 7 * lw + 6 * gap, x0 = -tot / 2 + .1;
  NAME.split('').forEach((ch, i) => {
    const cx = x0 + lw / 2 + i * (lw + gap), tr = letterT(ch, cx, 8.7, lw, 1.35);
    if (!night) { s += tube(ch, tr, { outer: 2.6, inner: 0, col: DAY.letter, bg: DAY.letter }); s += tube(ch, tr, { outer: 2.0, inner: 1.2, col: DAY.tubeD, bg: DAY.letter }); }
    else {
      const flick = ch === 'L';
      s += `<g opacity="${flick ? .35 : .8}">` + tube(ch, tr, { outer: 4.8, inner: 0, col: '#fff', bg: '#fff', extra: 'filter="url(#blur)"' }) + `</g>`;
      s += tube(ch, tr, { outer: 1.9, inner: .9, col: flick ? '#aaa' : '#fff', bg: '#232323', dash: flick ? '3 2.6' : (ch === 'B' ? '18 10 200' : null) });
    }
  });
  const bl = [...sample(tail, .3, .12, .1), ...sample(tail, .3, -.12, .25), ...sample(down, .3, .12, .1), ...sample(down, .3, -.12, .25)];
  const triIn = headTri([down[1][0] + dd[0] * .12, down[1][1] + dd[1] * .12], dd, .44, .66);
  const outl = [...sample([triIn[0], triIn[1], triIn[2], triIn[0]], .3), ...sample(tail, .3, .12, 1.75)];
  s += bulbs(bl, night, .33) + bulbs(outl, night, 0);
  s += person(3.35, night) + pump(-3.65, night);
  const notes = night
    ? note(2.0, 7.4, 500, 640, 'stutters', true) + note(2.2, 4.4, 470, 700, 'the blank|board glows,|letters gone', true) + footer(true) + baseNote(-1.5, true)
    : note(-3.4, 9.2, 110, 200, 'paint, with|the tube over it', false) + note(3.1, 10.8, 380, 160, 'bulb arrow,|through the panel', false) + note(2.2, 4.4, 470, 700, 'blank board|(proposed)', false) + note(2.1, 2.2, 500, 860, 'raked strut', false) + footer(false) + baseNote(-1.5, false);
  return page({ title: 'Slanted panel on legs', sub: night ? 'Lit at night' : 'By day, tubes off', night, body: s, notes });
}

// =====================================================================
// C. THE BIG ARROW — the whole sign is one bulb-bordered hooked arrow, the name painted down its shaft, leaning on a mast and a raked strut.
function optionC(night) {
  let s = '';
  if (night) s += `<ellipse cx="${px(0)}" cy="${py(0)}" rx="${4.6 * S}" ry="${1.1 * S}" fill="url(#wash)"/>`;
  s += stoneBase(-1.6, 2.6, .6, night);
  // strut, from the base's east end up to the mast
  s += poly([[2.05, .67], [2.35, .67], [.9, 6.2], [.62, 6.2]], `fill="${night ? '#2a2a2a' : DAY.pole}"`);
  const lean = -6; // degrees: the whole can and mast lean back to the west
  let g = '';
  g += rect(-.14, .6, .14, 12.0, `fill="${night ? '#2c2c2c' : DAY.pole}"`) + rect(.02, .6, .14, 12.0, `fill="${night ? '#1c1c1c' : DAY.poleSh}"`);
  const cw = 1.3, line = [[0, 11.4], [0, 3.7], [-1.0, 2.7]];
  const can = night ? '#242424' : DAY.paint;
  g += `<path d="${pathOf(line)}" fill="none" stroke="${can}" stroke-width="${cw * S}" stroke-linejoin="miter"/>`;
  const d = norm([line[2][0] - line[1][0], line[2][1] - line[1][1]]), tri = headTri(line[2], d, 1.0, 1.25);
  g += poly(tri, `fill="${can}"`);
  // the notched tail on top
  g += poly([[-.65, 11.4], [.65, 11.4], [.95, 12.6], [0, 11.95], [-.95, 12.6]], `fill="${can}"`);
  // the name down the shaft: paint, tube over it; no boxes
  NAME.split('').forEach((ch, i) => {
    const top = 11.15 - i * 1.05, tr = letterT(ch, 0, top, .62, .82);
    if (!night) { g += tube(ch, tr, { outer: 2.6, inner: 0, col: DAY.letter, bg: DAY.letter }); g += tube(ch, tr, { outer: 2.0, inner: 1.2, col: DAY.tubeD, bg: DAY.letter }); }
    else {
      const flick = ch === 'A';
      g += `<g opacity="${flick ? .35 : .8}">` + tube(ch, tr, { outer: 4.8, inner: 0, col: '#fff', bg: '#fff', extra: 'filter="url(#blur)"' }) + `</g>`;
      g += tube(ch, tr, { outer: 1.9, inner: .9, col: flick ? '#aaa' : '#fff', bg: can, dash: flick ? '3 2.6' : (ch === 'D' ? '10 10 300' : null) });
    }
  });
  // bulbs all the way round the outline
  let bl = [...sample([[.53, 11.3], [.53, 3.95]], .3), ...sample([[-.53, 11.3], [-.53, 3.5]], .3)];
  const triIn = headTri([line[2][0] + d[0] * .15, line[2][1] + d[1] * .15], d, .75, .9);
  const outl = [...sample([triIn[0], triIn[1], triIn[2]], .3), ...sample([[.53, 3.95], [-.25, 3.1]], .3), ...sample([[-.53, 3.5], [-1.0, 3.05]], .3), ...sample([[-.75, 12.25], [0, 11.75], [.75, 12.25]], .3)];
  g += bulbs(bl, night, .3) + bulbs(outl, night, 0);   // dead bulbs on the shaft only: the head and the tail always read
  s += `<g transform="rotate(${-lean} ${px(0)} ${py(.6)})">${g}</g>`;
  s += person(3.2, night) + pump(-3.3, night);
  const notes = night
    ? note(.5, 8.6, 200, 330, 'stutters', true) + note(.95, 6.0, 450, 560, 'a third of the|bulbs dead', true) + footer(true) + baseNote(-.8, true)
    : note(.5, 9.4, 450, 330, 'paint, with|the tube over it;|one long can', false) + note(.9, 12.4, 420, 150, 'notched tail', false) + note(1.7, 3.0, 470, 820, 'raked strut', false) + footer(false) + baseNote(-.8, false);
  return page({ title: 'One big arrow', sub: night ? 'Lit at night' : 'By day, tubes off', night, body: s, notes });
}

for (const [k, f] of [['a', optionA], ['b', optionB], ['c', optionC]]) {
  fs.writeFileSync(OUT + `sign-${k}-day.svg`, f(false));
  fs.writeFileSync(OUT + `sign-${k}-night.svg`, f(true));
}
console.log('written');
