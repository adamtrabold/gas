// The sign, from first principles. One design: a pole sign whose name is a signature,
// and the signature's closing swash leaves the cabinet as the bulb arrow.
// Feet in, pixels out. x right from the pole's centre, u up from grade.
// Run: NODE_PATH=/opt/node-tools/node_modules node sign.js  (writes SVGs), then shoot.js (PNGs).
const fs = require('fs');
const OUT = __dirname + '/';
const W = 600;

// ---------- the lettering, drawn as tube centrelines (script units: baseline y 0, x-height 10, up is negative) ----------
// Each entry is one neon unit: one bent tube, one pair of electrodes.
const SCRIPT = {
  // the T: a waved crossbar, then a stem that hooks left at the foot
  T1: 'M-3,-19.5 C0,-23.5 6,-21.5 12,-21.2 C19,-20.8 25,-24.2 31,-21.6',
  T2: 'M13.5,-21 C13,-14 12.2,-7 11.4,-2.2 C10.8,1.2 7.4,1.6 5.6,-0.6',
  // r a b : one tube
  rab: 'M16.5,0 C18,-4.5 19.2,-8.4 20.6,-10.2 C21.6,-11 23.4,-9.4 24.6,-9.8 ' +
       'C24.2,-6.4 23.8,-3 24.4,-0.6 C25.4,-2.6 27,-7.6 31.2,-9.6 ' +
       'C28.4,-10.8 26.2,-7.6 26.1,-4 C26,-0.4 29.4,0.2 31,-3.8 ' +
       'C31.4,-6.4 31.6,-8.6 31.8,-10 C31.4,-6.6 31,-3 31.6,-0.8 C32.4,0.6 34,0 35,-2.2 ' +
       'C36.6,-6.4 38.2,-15.6 39,-20.4 C39.6,-23.6 36.6,-24 36.3,-20.4 ' +
       'C35.9,-15 35.6,-7 35.8,-0.4 C36.4,-5.4 38.6,-10 41.4,-9.6 ' +
       'C43.8,-9.2 43.2,-2.6 40.2,-0.4 C38.8,0.6 37,0 36.6,-1.2',
  // o l d : one tube
  old: 'M40.4,-0.6 C42.4,-2 43.4,-6.4 45.2,-8.8 ' +
       'C46.6,-10.6 49.6,-10.4 49.8,-6.4 C50,-2.4 47.6,0.4 45.6,0 C43.8,-0.4 44,-5 46,-8.4 C47.2,-10.2 49.4,-10 51.2,-9.2 ' +
       'C52.8,-12.6 54.4,-17.6 55,-20.6 C55.6,-23.8 52.6,-24 52.4,-20.6 ' +
       'C52,-15.4 51.6,-7.2 52,-2 C52.4,0.6 54.6,0.4 56,-1.4 ' +
       'C57.2,-4.6 59,-9.4 62,-9.6 C59,-10.6 56.8,-7.2 56.8,-3.6 C56.8,-0.4 59.8,0.4 61.6,-3.6 ' +
       'C62.4,-9 63.4,-16.4 64.4,-22.4 C63.4,-15.6 62.6,-7.4 62.8,-1.8',
  // the swash: out of the d's foot, a long falling stroke to the cabinet's right edge
  tail: 'M62.8,-1.8 C63,0.8 64.6,1.6 67.2,1.4 C70.6,1.1 74,0.6 77.6,0.6',
};
const SCRIPT_SLANT = -12; // degrees, skewX

// small block capitals, tube centrelines, cap height 10 (y down)
const CAPS = {
  A: 'M0,10 L3,0 L6,10 M1.25,6.2 H4.75',
  D: 'M0.4,0 V10 H2.6 Q6.2,10 6.2,5 Q6.2,0 2.6,0 Z',
  M: 'M0,10 V0 L3.6,6.4 L7.2,0 V10',
};
const CAPS_W = { A: 6, D: 6.2, M: 7.2 };

// ---------- geometry of the sign (feet) ----------
const G = {
  pole: { r: 0.5, top: 21.2 },
  footing: { r: 1.6, depth: 8 },
  curb: { x0: -6.5, x1: 6.5, h: 1.1 },
  cab: { tl: [-10.2, 19.6], tr: [9.2, 19.6], br: [7.6, 11.6], bl: [-8.6, 11.6], depth: 1.5 },
  box: { x0: -4, x1: 4, u0: 21.4, u1: 24.6, depth: 1.1 },
  // script placement: script unit -> feet, origin of the baseline
  k: 0.235, ox: -7.6, base: 13.15,
  // the arrow's centreline, starting where the swash meets the cabinet's edge
  arrow: [[8.05, 13.0], [11.6, 12.9], [13.4, 12.0], [15.0, 9.6], [15.8, 8.0]],
  arrowW: 1.15,
  brace: [[14.3, 10.6], [0.5, 8.6]],
};
// the script's own transform in feet: scale, then slant
const TAN = Math.tan(SCRIPT_SLANT * Math.PI / 180);
function scriptToFt(x, y) { // y negative up
  const xs = x + TAN * y; // skewX
  return [G.ox + xs * G.k, G.base - y * G.k];
}

// ---------- page ----------
function make(o) {
  const night = o.night, S = o.S, X0 = o.X0, GY = o.GY, H = o.H;
  const px = x => +(X0 + x * S).toFixed(2), py = u => +(GY - u * S).toFixed(2);
  const P = (x, u) => `${px(x)},${py(u)}`;
  const C = night ? {
    sky0: '#000', sky1: '#141414', ground: '#070707', face: '#050505', edge: '#121212', paint: '#262626', paintSh: '#0c0c0c',
    pole: '#0e0e0e', poleHi: '#1a1a1a', steel: '#101010', curb: '#121212', ink: '#000', soil: '#050505', dim: '#555',
  } : {
    sky0: '#f4f2ee', sky1: '#ebe8e2', ground: '#d6d2ca', face: '#1d1d1d', edge: '#3a3a3a', paint: '#ece8df', paintSh: '#8c8880',
    pole: '#9a9893', poleHi: '#c4c1bb', steel: '#5c5a56', curb: '#bdb9b1', ink: '#161616', soil: '#c9c4ba', dim: '#6b6760',
  };
  const tubeDay = { glass: '#f7f5f0', rim: '#4a4844' };
  let s = '';
  const defs = `<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.sky0}"/><stop offset="1" stop-color="${C.sky1}"/></linearGradient>
  <filter id="g1" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feGaussianBlur stdDeviation="${(S * 0.12).toFixed(2)}"/></filter>
  <filter id="g2" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feGaussianBlur stdDeviation="${(S * 0.38).toFixed(2)}"/></filter>
  <filter id="g3" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feGaussianBlur stdDeviation="${(S * 1.3).toFixed(2)}"/></filter>
  <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="1.35" numOctaves="2" seed="7" stitchTiles="stitch"/>
    <feColorMatrix type="matrix" values="0 0 0 0 ${night ? 1 : 0}  0 0 0 0 ${night ? 1 : 0}  0 0 0 0 ${night ? 1 : 0}  ${night ? '0 0 0 1.6 -0.78' : '0 0 0 1.9 -0.86'}"/>
  </filter>
  <clipPath id="cabClip"><polygon points="${[G.cab.tl, G.cab.tr, G.cab.br, G.cab.bl].map(p => P(...p)).join(' ')}"/></clipPath>
</defs>`;

  // sky and ground
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#sky)"/>`;
  s += `<rect x="0" y="${py(0)}" width="${W}" height="${H - py(0)}" fill="${C.ground}"/>`;
  if (night) s += `<ellipse cx="${px(1)}" cy="${py(16)}" rx="${S * 15}" ry="${S * 11}" fill="#fff" opacity=".07" filter="url(#g3)"/>`;

  // below grade: footing (day only, as a cut)
  if (!night && o.cut) {
    const f = G.footing;
    s += `<rect x="${px(-f.r)}" y="${py(0)}" width="${2 * f.r * S}" height="${f.depth * S}" fill="${C.soil}" stroke="${C.dim}" stroke-width="1" stroke-dasharray="4 3"/>`;
    s += `<line x1="${px(0)}" y1="${py(0)}" x2="${px(0)}" y2="${py(-f.depth + 0.6)}" stroke="${C.steel}" stroke-width="${S * 2 * G.pole.r}" opacity=".35"/>`;
    s += `<text x="${px(f.r) + 6}" y="${py(-f.depth / 2)}" class="n">concrete pier, 3 ft across, 8 ft deep; pipe set in it</text>`;
  }

  // the curb island: poured concrete, gravel and weeds inside
  const cb = G.curb;
  s += `<rect x="${px(cb.x0)}" y="${py(cb.h)}" width="${(cb.x1 - cb.x0) * S}" height="${cb.h * S}" fill="${C.curb}"/>`;
  s += `<rect x="${px(cb.x0)}" y="${py(cb.h)}" width="${(cb.x1 - cb.x0) * S}" height="${0.18 * S}" fill="${night ? '#1b1b1b' : '#d2cec6'}"/>`;
  const weeds = [[-5.6, 1.6], [-4.9, 2.4], [-3.8, 1.3], [-2.2, 2.0], [2.1, 1.7], [3.3, 2.6], [4.4, 1.4], [5.5, 2.1]];
  for (const [x, h] of weeds) {
    s += `<path d="M${P(x, cb.h)} q${-0.3 * S},${-h * .5 * S} ${-0.5 * S},${-h * S} M${P(x, cb.h)} q${0.1 * S},${-h * .6 * S} ${0.35 * S},${-h * .85 * S} M${P(x, cb.h)} q${0.3 * S},${-h * .3 * S} ${0.7 * S},${-h * .55 * S}" stroke="${night ? '#1c1c1c' : '#6a675f'}" stroke-width="1.1" fill="none"/>`;
  }

  // the pole: 12 in steel pipe, step bolts, conduit up its side
  const pr = G.pole.r;
  s += `<rect x="${px(-pr)}" y="${py(G.pole.top)}" width="${2 * pr * S}" height="${(G.pole.top - cb.h) * S}" fill="${C.pole}"/>`;
  s += `<rect x="${px(-pr * 0.35)}" y="${py(G.pole.top)}" width="${pr * 0.45 * S}" height="${(G.pole.top - cb.h) * S}" fill="${C.poleHi}" opacity=".7"/>`;
  s += `<rect x="${px(-pr - 0.15)}" y="${py(cb.h + 0.5)}" width="${(2 * pr + 0.3) * S}" height="${0.5 * S}" fill="${C.steel}"/>`; // base collar
  s += `<line x1="${px(pr + 0.12)}" y1="${py(cb.h + 0.4)}" x2="${px(pr + 0.12)}" y2="${py(G.cab.bl[1])}" stroke="${C.steel}" stroke-width="${Math.max(1, S * 0.12)}"/>`; // conduit
  for (let u = 8.5, i = 0; u < 11.4; u += 0.9, i++) {
    const sx = i % 2 ? pr : -pr;
    s += `<line x1="${px(sx)}" y1="${py(u)}" x2="${px(sx + (i % 2 ? 0.45 : -0.45))}" y2="${py(u)}" stroke="${C.steel}" stroke-width="${Math.max(1, S * 0.1)}"/>`;
  }
  for (let u = 19.9, i = 0; u < 21.2; u += 0.9, i++) {
    const sx = i % 2 ? pr : -pr;
    s += `<line x1="${px(sx)}" y1="${py(u)}" x2="${px(sx + (i % 2 ? 0.45 : -0.45))}" y2="${py(u)}" stroke="${C.steel}" stroke-width="${Math.max(1, S * 0.1)}"/>`;
  }

  // the brace from the pole out to the arrow
  const [b0, b1] = G.brace;
  s += `<line x1="${px(b1[0])}" y1="${py(b1[1])}" x2="${px(b0[0])}" y2="${py(b0[1])}" stroke="${C.steel}" stroke-width="${S * 0.28}" stroke-linecap="round"/>`;
  s += `<line x1="${px(b1[0])}" y1="${py(b1[1])}" x2="${px(b0[0])}" y2="${py(b0[1])}" stroke="${night ? '#1d1d1d' : '#8a8782'}" stroke-width="${S * 0.08}" stroke-linecap="round"/>`;
  s += `<rect x="${px(-pr - .1)}" y="${py(b1[1] + .35)}" width="${(2 * pr + .2) * S}" height="${.7 * S}" fill="${C.steel}"/>`; // clamp

  // ---------- the arrow: sheet-steel channel, painted face, bulbs on its centreline ----------
  const A = G.arrow, aw = G.arrowW;
  const norm = v => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l]; };
  // build left/right edges by offsetting the polyline
  const L = [], R = [];
  for (let i = 0; i < A.length; i++) {
    const a = A[Math.max(0, i - 1)], b = A[Math.min(A.length - 1, i + 1)];
    const d = norm([b[0] - a[0], b[1] - a[1]]), n = [-d[1], d[0]];
    let m = 1;
    if (i > 0 && i < A.length - 1) { const d1 = norm([A[i][0] - A[i - 1][0], A[i][1] - A[i - 1][1]]); const n1 = [-d1[1], d1[0]]; m = 1 / Math.max(.6, n[0] * n1[0] + n[1] * n1[1]); }
    L.push([A[i][0] + n[0] * aw / 2 * m, A[i][1] + n[1] * aw / 2 * m]);
    R.push([A[i][0] - n[0] * aw / 2 * m, A[i][1] - n[1] * aw / 2 * m]);
  }
  const E = A[A.length - 1], dE = norm([E[0] - A[A.length - 2][0], E[1] - A[A.length - 2][1]]), nE = [-dE[1], dE[0]];
  const hw = 1.55, hl = 2.3;
  const head = [[E[0] + nE[0] * hw, E[1] + nE[1] * hw], [E[0] + dE[0] * hl, E[1] + dE[1] * hl], [E[0] - nE[0] * hw, E[1] - nE[1] * hw]];
  const arrowPoly = [...L, head[0], head[1], head[2], ...R.slice().reverse()];
  // return (depth) shown as a darker offset copy, then the face
  const ret = arrowPoly.map(p => [p[0] + 0.22, p[1] - 0.22]);
  s += `<polygon points="${ret.map(p => P(...p)).join(' ')}" fill="${night ? '#0a0a0a' : '#3c3a37'}"/>`;
  s += `<polygon points="${arrowPoly.map(p => P(...p)).join(' ')}" fill="${night ? '#0d0d0d' : '#e6e1d6'}" stroke="${night ? '#151515' : '#2a2926'}" stroke-width="1.2" stroke-linejoin="round"/>`;
  // bulbs along the centreline, every 7 inches, and into the head
  const bulbs = [];
  const segs = []; let tot = 0;
  for (let i = 1; i < A.length; i++) { const l = Math.hypot(A[i][0] - A[i - 1][0], A[i][1] - A[i - 1][1]); segs.push({ a: A[i - 1], b: A[i], l, L: tot }); tot += l; }
  for (let d = 0.45; d <= tot; d += 0.58) { const g = segs.find(g => d <= g.L + g.l) || segs[segs.length - 1]; const t = (d - g.L) / g.l; bulbs.push([g.a[0] + (g.b[0] - g.a[0]) * t, g.a[1] + (g.b[1] - g.a[1]) * t]); }
  // head: bulbs along the two barbs and the point
  for (let t = 0.15; t <= 1.0; t += 0.28) { bulbs.push([head[0][0] + (head[1][0] - head[0][0]) * t * .92 + dE[0] * -.15, head[0][1] + (head[1][1] - head[0][1]) * t * .92 + dE[1] * -.15]); bulbs.push([head[2][0] + (head[1][0] - head[2][0]) * t * .92 + dE[0] * -.15, head[2][1] + (head[1][1] - head[2][1]) * t * .92 + dE[1] * -.15]); }
  bulbs.forEach((b, i) => {
    if (night) {
      const lit = o.chase ? ((i % 3) !== o.chase - 1) : true;
      if (lit) s += `<circle cx="${px(b[0])}" cy="${py(b[1])}" r="${0.55 * S}" fill="#fff" opacity=".22" filter="url(#g2)"/><circle cx="${px(b[0])}" cy="${py(b[1])}" r="${0.2 * S}" fill="#fff" opacity=".6" filter="url(#g1)"/><circle cx="${px(b[0])}" cy="${py(b[1])}" r="${0.1 * S}" fill="#fff"/>`;
      else s += `<circle cx="${px(b[0])}" cy="${py(b[1])}" r="${0.1 * S}" fill="#2a2a2a"/>`;
    } else {
      s += `<circle cx="${px(b[0])}" cy="${py(b[1])}" r="${0.16 * S}" fill="#2a2926"/><circle cx="${px(b[0])}" cy="${py(b[1])}" r="${0.1 * S}" fill="#f2efe8"/>`;
    }
  });

  // ---------- the name cabinet: steel can, porcelain-enamel faces both sides ----------
  const cab = G.cab; const cabPts = [cab.tl, cab.tr, cab.br, cab.bl];
  const dep = 0.32; // the visible return, drawn as an offset
  s += `<polygon points="${cabPts.map(p => P(p[0] + dep, p[1] - dep)).join(' ')}" fill="${night ? '#030303' : '#0f0f0f'}"/>`;
  s += `<polygon points="${cabPts.map(p => P(...p)).join(' ')}" fill="${C.face}"/>`;
  // a painted border stripe inset 5 in
  const inset = (pts, d) => { // crude inset for a convex quad
    const cx = pts.reduce((a, p) => a + p[0], 0) / 4, cu = pts.reduce((a, p) => a + p[1], 0) / 4;
    return pts.map(p => { const v = norm([cx - p[0], cu - p[1]]); return [p[0] + v[0] * d * 1.25, p[1] + v[1] * d]; });
  };
  s += `<polygon points="${inset(cabPts, 0.42).map(p => P(...p)).join(' ')}" fill="none" stroke="${night ? '#1a1a1a' : '#e9e4d9'}" stroke-width="${0.14 * S}"/>`;
  // access door on the cabinet's underside edge, where the transformers sit
  if (!night) s += `<rect x="${px(-5.6)}" y="${py(cab.bl[1]) - 1}" width="${3.2 * S}" height="${Math.max(2, 0.12 * S)}" fill="#6d6a65"/>`;

  // ---------- the lettering ----------
  const sx = G.k, slant = SCRIPT_SLANT;
  const scriptTr = `translate(${px(G.ox)},${py(G.base)}) scale(${(sx * S).toFixed(3)}) skewX(${slant})`;
  const capsH = 4.7; // script units
  const capsX = 18.9, capsY = -12.4; // where ADAM's baseline starts, in script units (before slant)
  const capsTr = (dx) => `${scriptTr} translate(${capsX + dx},${capsY - capsH}) scale(${capsH / 10}) skewX(${-slant})`;
  // NB: caps are upright; undo the slant inside their own transform and re-slant slightly for life
  const capsLetters = [];
  let cxp = 0; for (const ch of 'ADAM') { capsLetters.push({ ch, dx: cxp }); cxp += (CAPS_W[ch] + 2.4) * capsH / 10; }

  const unitsMain = o.adam ? ['T1', 'T2', 'rab', 'old', 'tail'] : ['T1', 'T2', 'rab', 'old', 'tail'];
  // painted letters: shade first (down-right), then the face, then the tube
  const strokeW = 2.35, capStrokeW = 2.2;
  const paintScript = (col, dx, dy) => unitsMain.map(k => `<path d="${SCRIPT[k]}" transform="translate(${dx},${dy})" fill="none" stroke="${col}" stroke-width="${strokeW}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  const paintCaps = (col, dx, dy, w) => capsLetters.map(L => `<g transform="${capsTr(L.dx)}"><path d="${CAPS[L.ch]}" transform="translate(${dx},${dy})" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="square" stroke-linejoin="miter"/></g>`).join('');
  s += `<g clip-path="url(#cabClip)">`;
  s += `<g transform="${scriptTr}">${paintScript(C.paintSh, 0.55, 0.55)}${paintScript(C.paint, 0, 0)}</g>`;
  if (o.adam) s += paintCaps(C.paintSh, 1.0, 1.0, 2.9) + paintCaps(C.paint, 0, 0, 2.9);
  s += `</g>`;
  // tube: by day, glass over the paint with stand-offs; by night, light
  const tubeW = 0.42; // script units (about 1.2 in at this scale: a 12 mm tube reads as a thin bright line)
  const allUnits = unitsMain.map(k => ({ d: SCRIPT[k], tr: scriptTr, key: k }));
  const capsUnits = o.adam ? capsLetters.map(L => ({ d: CAPS[L.ch], tr: capsTr(L.dx), key: 'adam', scale: 10 / capsH })) : [];
  const drawTube = (u, w, col, extra = '') => `<path d="${u.d}" transform="" fill="none" stroke="${col}" stroke-width="${w * (u.scale || 1)}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  if (!night) {
    for (const u of [...allUnits, ...capsUnits]) {
      s += `<g transform="${u.tr}">${drawTube(u, tubeW * 1.9, tubeDay.rim)}${drawTube(u, tubeW, tubeDay.glass)}</g>`;
    }
  } else {
    const stut = o.stutter; // 'adam' dim at this instant, or null
    for (const u of [...allUnits, ...capsUnits]) {
      const k = (stut && u.key === stut) ? 0.18 : 1;
      if (k < .5) { s += `<g transform="${u.tr}">${drawTube(u, tubeW * 1.2, '#3a3a3a')}</g>`; continue; }
      s += `<g opacity="${k}">` +
        `<g filter="url(#g3)" opacity=".5"><g transform="${u.tr}">${drawTube(u, strokeW * 1.6, '#fff')}</g></g>` +
        `<g filter="url(#g2)" opacity=".75"><g transform="${u.tr}">${drawTube(u, strokeW * .8, '#fff')}</g></g>` +
        `<g filter="url(#g1)"><g transform="${u.tr}">${drawTube(u, tubeW * 2.4, '#fff')}</g></g>` +
        `<g transform="${u.tr}">${drawTube(u, tubeW * 1.2, '#fff')}</g></g>`;
    }
  }

  // ---------- the top box: lit plastic, its brand face gone ----------
  const bx = G.box;
  s += `<rect x="${px(-0.35)}" y="${py(bx.u0)}" width="${0.7 * S}" height="${(bx.u0 - G.pole.top) * S + 1}" fill="${C.steel}"/>`; // mounting stub
  s += `<rect x="${px(bx.x0) + 0.22 * S}" y="${py(bx.u1) + 0.22 * S}" width="${(bx.x1 - bx.x0) * S}" height="${(bx.u1 - bx.u0) * S}" rx="${0.9 * S}" fill="${night ? '#060606' : '#2a2926'}"/>`;
  s += `<rect x="${px(bx.x0)}" y="${py(bx.u1)}" width="${(bx.x1 - bx.x0) * S}" height="${(bx.u1 - bx.u0) * S}" rx="${0.9 * S}" fill="${night ? '#151515' : '#d9d5cc'}" stroke="${night ? '#222' : '#2a2926'}" stroke-width="${0.16 * S}"/>`;
  if (night) {
    s += `<rect x="${px(bx.x0 + .3)}" y="${py(bx.u1 - .3)}" width="${(bx.x1 - bx.x0 - .6) * S}" height="${(bx.u1 - bx.u0 - .6) * S}" rx="${0.7 * S}" fill="#fff" opacity=".12" filter="url(#g3)"/>`;
    s += `<rect x="${px(bx.x0 + .3)}" y="${py(bx.u1 - .3)}" width="${(bx.x1 - bx.x0 - .6) * S}" height="${(bx.u1 - bx.u0 - .6) * S}" rx="${0.7 * S}" fill="#686868"/>`;
    for (const x of [-2.2, 0, 2.2]) s += `<rect x="${px(x - .18)}" y="${py(bx.u1 - .45)}" width="${.36 * S}" height="${(bx.u1 - bx.u0 - .9) * S}" fill="#cfcfcf" filter="url(#g1)"/>`;
  } else {
    s += `<rect x="${px(bx.x0 + .3)}" y="${py(bx.u1 - .3)}" width="${(bx.x1 - bx.x0 - .6) * S}" height="${(bx.u1 - bx.u0 - .6) * S}" rx="${0.7 * S}" fill="#f1eee7"/>`;
    // four bolt holes where the brand's face was fixed
    for (const [x, u] of [[-3.2, 24], [3.2, 24], [-3.2, 22], [3.2, 22]]) s += `<circle cx="${px(x)}" cy="${py(u)}" r="${0.07 * S}" fill="#6d6a65"/>`;
  }
  s += `<path d="M${P(1.4, 24.25)} l${0.35 * S},${0.5 * S} l${-0.3 * S},${0.35 * S} l${0.45 * S},${0.7 * S}" stroke="${night ? '#555' : '#55524d'}" stroke-width="1" fill="none"/>`; // crack

  // ---------- scale things: a person and the pump ----------
  s += person(o.person, 0, P, S, night);
  if (o.pump != null) s += pump(o.pump, P, S, night);

  return { s, defs, px, py, P, C };
}

function person(x, u0, P, S, night) {
  const c = night ? '#0d0d0d' : '#2b2a27';
  const h = 5.8, sc = S;
  const [X, Y] = P(x, u0).split(',').map(Number);
  return `<g fill="${c}"><circle cx="${X}" cy="${Y - h * sc + 0.42 * sc}" r="${0.4 * sc}"/>` +
    `<path d="M${X - 0.62 * sc},${Y - h * sc + 0.95 * sc} h${1.24 * sc} l${0.12 * sc},${2.55 * sc} h${-0.32 * sc} l${-0.06 * sc},${2.3 * sc} h${-0.4 * sc} l${-0.06 * sc},${-2.1 * sc} l${-0.06 * sc},${2.1 * sc} h${-0.4 * sc} l${-0.06 * sc},${-2.3 * sc} h${-0.32 * sc} z"/></g>`;
}
function pump(x, P, S, night) {
  const c = night ? '#0b0b0b' : '#5a5853', g = night ? '#141414' : '#e2ded5';
  const [X, Y] = P(x, 0).split(',').map(Number);
  return `<g><rect x="${X - 0.9 * S}" y="${Y - 5 * S}" width="${1.8 * S}" height="${5 * S}" fill="${c}"/>` +
    `<rect x="${X - 0.55 * S}" y="${Y - 4.3 * S}" width="${1.1 * S}" height="${0.8 * S}" fill="${g}"/>` +
    `<ellipse cx="${X}" cy="${Y - 5.55 * S}" rx="${0.62 * S}" ry="${0.55 * S}" fill="${c}"/></g>`;
}

// ---------- side elevation, same scale ----------
function side(ox, P0, S, py) {
  const X = u => u; let s = '';
  const px = x => +(ox + x * S).toFixed(2);
  const fill = '#2b2a27';
  // pole
  s += `<rect x="${px(-.5)}" y="${py(G.pole.top)}" width="${S}" height="${(G.pole.top - 1.1) * S}" fill="#9a9893"/>`;
  // curb
  s += `<rect x="${px(-2)}" y="${py(1.1)}" width="${4 * S}" height="${1.1 * S}" fill="#bdb9b1"/>`;
  // cabinet in section: 18 in deep, tube stand-offs on both faces
  const d = G.cab.depth;
  s += `<rect x="${px(-d / 2)}" y="${py(19.6)}" width="${d * S}" height="${8 * S}" fill="${fill}"/>`;
  for (let u = 12.4; u < 19.2; u += 0.85) { s += `<line x1="${px(-d / 2)}" y1="${py(u)}" x2="${px(-d / 2 - .35)}" y2="${py(u)}" stroke="#2b2a27" stroke-width="1"/><line x1="${px(d / 2)}" y1="${py(u)}" x2="${px(d / 2 + .35)}" y2="${py(u)}" stroke="#2b2a27" stroke-width="1"/>`; }
  s += `<line x1="${px(-d / 2 - .35)}" y1="${py(12.3)}" x2="${px(-d / 2 - .35)}" y2="${py(19.1)}" stroke="#8a8780" stroke-width="1.2"/>`;
  s += `<line x1="${px(d / 2 + .35)}" y1="${py(12.3)}" x2="${px(d / 2 + .35)}" y2="${py(19.1)}" stroke="#8a8780" stroke-width="1.2"/>`;
  // transformers inside (dashed)
  s += `<rect x="${px(-.4)}" y="${py(12.6)}" width="${.8 * S}" height="${.7 * S}" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="2 2"/>`;
  // top box
  s += `<rect x="${px(-G.box.depth / 2)}" y="${py(G.box.u1)}" width="${G.box.depth * S}" height="${(G.box.u1 - G.box.u0) * S}" rx="${.3 * S}" fill="#d9d5cc" stroke="#2b2a27" stroke-width="1.2"/>`;
  s += `<rect x="${px(-.35)}" y="${py(G.box.u0)}" width="${.7 * S}" height="${(G.box.u0 - G.pole.top) * S + 1}" fill="#5c5a56"/>`;
  // arrow edge-on: 8 in deep, from the cabinet down to the head
  s += `<rect x="${px(-.33)}" y="${py(13.5)}" width="${.66 * S}" height="${(13.5 - 6.2) * S}" fill="#3c3a37"/>`;
  // footing
  s += `<rect x="${px(-1.6)}" y="${py(0)}" width="${3.2 * S}" height="${8 * S}" fill="#c9c4ba" stroke="#6b6760" stroke-width="1" stroke-dasharray="4 3"/>`;
  return s;
}

// ---------- dimension line ----------
function dimV(x, u0, u1, label, px, py, side = 1, lu = null) {
  const X = px(x);
  return `<g stroke="#6b6760" stroke-width=".8"><line x1="${X}" y1="${py(u0)}" x2="${X}" y2="${py(u1)}"/>` +
    `<line x1="${X - 3}" y1="${py(u0)}" x2="${X + 3}" y2="${py(u0)}"/><line x1="${X - 3}" y1="${py(u1)}" x2="${X + 3}" y2="${py(u1)}"/></g>` +
    `<text x="${X + side * 5}" y="${lu != null ? py(lu) : (py(u0) + py(u1)) / 2 + 3}" class="d" text-anchor="${side > 0 ? 'start' : 'end'}">${label}</text>`;
}

function page(o) {
  const H = o.H;
  const r = make(o);
  const { s, defs, px, py } = r;
  let extra = '';
  if (!o.night) {
    extra += side(o.sideX, null, o.S, py);
    extra += `<text x="${o.sideX}" y="${py(-8) + 16}" class="n" text-anchor="middle">side</text>`;
    extra += dimV(-11.6, 0, 24.6, "24'-7\" overall", px, py, 1, 23.2);
    extra += dimV(4.3, 0, 11.6, "11'-7\" clear", px, py, 1);
    extra += `<g stroke="#6b6760" stroke-width=".8"><line x1="${px(-10.2)}" y1="${py(20.5)}" x2="${px(9.2)}" y2="${py(20.5)}"/><line x1="${px(-10.2)}" y1="${py(20.2)}" x2="${px(-10.2)}" y2="${py(20.8)}"/><line x1="${px(9.2)}" y1="${py(20.2)}" x2="${px(9.2)}" y2="${py(20.8)}"/></g><text x="${px(-7.5)}" y="${py(20.5) - 4}" class="d">19'-5"</text>`;
  }
  const title = `<text x="20" y="38" class="t ${o.night ? 'w' : ''}">${o.title}</text><text x="20" y="62" class="s ${o.night ? 'w' : ''}">${o.sub}</text>`;
  const notes = (o.notes || []).map((t, i) => `<text x="20" y="${H - 20 - (o.notes.length - 1 - i) * 22}" class="s ${o.night ? 'w' : ''}">${t}</text>`).join('');
  const style = `<style>.t{font:700 26px Helvetica,Arial,sans-serif;fill:#161616}.s{font:400 16px Helvetica,Arial,sans-serif;fill:#3b3a37}.n{font:400 11px Helvetica,Arial,sans-serif;fill:#55524d}.d{font:400 11px Helvetica,Arial,sans-serif;fill:#55524d}.w{fill:#d8d8d8}</style>`;
  const grain = `<rect x="0" y="0" width="${W}" height="${H}" filter="url(#grain)" opacity="${o.night ? .16 : .55}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${style}${defs}${s}${extra}${grain}${title}${notes}</svg>`;
}

const common = { S: 16, X0: 214, GY: 500, H: 700, person: -8.4, pump: 9.9, sideX: 560, cut: true };
const nightCommon = { S: 20.5, X0: 216, GY: 650, H: 720, person: -7.8, pump: 9.6, cut: false };
const sets = [
  ['sign-day', { ...common, night: false, adam: true, title: 'Adam Trabold, by day', sub: 'Front, and side at right. Tubes off.', notes: ['A person (5\'-9") and the pump for size.'] }],
  ['sign-night', { ...nightCommon, night: true, adam: true, stutter: null, chase: 1, title: 'Adam Trabold, at night', sub: 'The bulbs run down the arrow toward the drive.', notes: [] }],
  ['sign-night-stutter', { ...nightCommon, night: true, adam: true, stutter: 'adam', chase: 2, title: 'The same, a moment later', sub: 'ADAM stutters; Trabold holds.', notes: [] }],
  ['variant-day', { ...common, night: false, adam: false, title: 'Trabold alone, by day', sub: 'The same sign without ADAM.', notes: [] }],
  ['variant-night', { ...nightCommon, night: true, adam: false, chase: 1, title: 'Trabold alone, at night', sub: '', notes: [] }],
];
for (const [name, o] of sets) fs.writeFileSync(OUT + name + '.svg', page(o));
console.log('wrote', sets.map(s => s[0]).join(', '));
