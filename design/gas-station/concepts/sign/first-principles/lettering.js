// The lettering: a painted brush script (thick downstrokes, hairline upstrokes) with one neon tube
// riding its centre. Script units: baseline y 0, x-height 10, ascenders 22, y down is positive.
// Upright here; the 12 degree slant is applied by the caller's transform.
//
// Tube logic: each UNIT is one bent tube with an electrode at each end. A piece is
//   lit   - tube, lit
//   black - tube that doubles back over another stroke, painted out (dark at night)
//   paint - painted letter only, no tube (a join the bender didn't follow)

// cubic path from a flat list: x0,y0, then groups of six (c1x c1y c2x c2y x y)
function cub(...n) { const segs = []; let p = [n[0], n[1]]; for (let i = 2; i < n.length; i += 6) { const s = [p, [n[i], n[i + 1]], [n[i + 2], n[i + 3]], [n[i + 4], n[i + 5]]]; segs.push(s); p = s[3]; } return segs; }
const line = (x0, y0, x1, y1) => cub(x0, y0, x0 + (x1 - x0) / 3, y0 + (y1 - y0) / 3, x0 + 2 * (x1 - x0) / 3, y0 + 2 * (y1 - y0) / 3, x1, y1);
const dOf = segs => 'M' + segs[0][0].join(',') + segs.map(s => ' C' + s[1].join(',') + ' ' + s[2].join(',') + ' ' + s[3].join(',')).join('');
function bez(s, t) { const u = 1 - t; return [0, 1].map(k => u * u * u * s[0][k] + 3 * u * u * t * s[1][k] + 3 * u * t * t * s[2][k] + t * t * t * s[3][k]); }
function samplePiece(segs, step = 0.1) {
  const pts = [];
  for (const s of segs) { const n = Math.max(4, Math.ceil(approxLen(s) / step)); for (let i = (pts.length ? 1 : 0); i <= n; i++) pts.push(bez(s, i / n)); }
  return pts;
}
function approxLen(s) { let L = 0, p = s[0]; for (let i = 1; i <= 12; i++) { const q = bez(s, i / 12); L += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; } return L; }

// ---------------- the letters ----------------
// thick and thin, in script units
const THICK = 3.35, THIN = 0.95;

function buildTrabold() {
  const U = []; // units: { name, pieces: [{segs, type, w?}] }
  // T: a brushed crossbar that swells in the middle, then a heavy stem hooking left
  U.push({ name: 'T1', pieces: [{ segs: cub(-3.2, -19.2, -0.6, -23.2, 5.4, -21.8, 11.6, -21.4, 18.6, -20.9, 24.6, -24.0, 30.6, -21.8), type: 'lit', w: t => 1.0 + 1.9 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.15)), 0.7) }] });
  U.push({ name: 'T2', pieces: [{ segs: cub(13.8, -21.2, 13.4, -14.4, 12.7, -7.4, 12.0, -2.6, 11.4, 1.0, 8.2, 1.6, 6.0, -0.8), type: 'lit', w: t => t < 0.78 ? 1.6 + 1.6 * Math.min(1, t * 5) : 3.2 - (t - 0.78) / 0.22 * 1.9 }] });

  // r: hairline entry, heavy stem, the stem's return painted out, then a clear rounded shoulder ending in a drop
  const rx = 16.6;
  U.push({ name: 'r', pieces: [
    { segs: cub(rx, 0, rx + 1.0, -3.6, rx + 2.0, -8.0, rx + 2.6, -10.2), type: 'lit' },
    { segs: cub(rx + 2.6, -10.2, rx + 2.7, -6.6, rx + 2.8, -3.2, rx + 2.8, 0), type: 'lit' },
    { segs: line(rx + 2.8, 0, rx + 2.72, -6.4), type: 'black' },
    { segs: cub(rx + 2.72, -6.4, rx + 3.6, -9.6, rx + 5.9, -10.9, rx + 7.8, -9.8, rx + 8.5, -9.4, rx + 8.7, -8.6, rx + 8.6, -7.6), type: 'lit', w: t => t < 0.75 ? THIN + 0.35 : THIN + 0.35 + (t - 0.75) / 0.25 * 1.4 },
  ] });

  // a: oval drawn anticlockwise from its top right, the right side's climb painted out, heavy stem, exit up into b
  const ax = 28.0;
  const bx = ax + 10.6; // b's stem
  U.push({ name: 'ab', pieces: [
    { segs: cub(ax + 6.6, -9.2, ax + 5.4, -10.7, ax + 1.4, -10.5, ax + 0.4, -5.8, ax - 0.2, -1.8, ax + 1.8, 0.4, ax + 3.6, 0.0, ax + 5.0, -0.3, ax + 6.2, -2.8, ax + 6.6, -6.0), type: 'lit' },
    { segs: line(ax + 6.6, -6.0, ax + 6.9, -10.2), type: 'black' },
    { segs: cub(ax + 6.9, -10.2, ax + 6.8, -6.6, ax + 6.5, -3.6, ax + 6.6, -1.4), type: 'lit' },
    // one smooth exit: out of the a's foot and straight up into the b's loop
    { segs: cub(ax + 6.6, -1.4, ax + 6.9, 0.6, ax + 8.8, 0.5, bx - 0.4, -2.8, bx + 1.0, -7.0, bx + 2.6, -15.4, bx + 3.1, -19.2, bx + 3.5, -22.6, bx + 0.6, -23.3, bx + 0.2, -19.8), type: 'lit' },
    { segs: cub(bx + 0.2, -19.8, bx - 0.1, -14.0, bx - 0.3, -6.2, bx, 0), type: 'lit' },
    { segs: line(bx, 0, bx + 0.2, -6.0), type: 'black' },
    { segs: cub(bx + 0.2, -6.0, bx + 1.6, -9.6, bx + 6.0, -10.8, bx + 6.5, -6.4, bx + 6.8, -2.8, bx + 4.4, 0.2, bx + 2.2, 0.0, bx + 1.4, -0.1, bx + 0.8, -0.6, bx + 0.5, -1.3), type: 'lit' },
  ] });

  // o l: oval, a looped exit over its top running into l's loop, l's stem, exit
  const ox = bx + 6.8 + 2.9;
  const lx = ox + 10.0;
  U.push({ name: 'ol', pieces: [
    { segs: cub(ox + 5.4, -9.2, ox + 4.4, -10.7, ox + 0.6, -10.4, ox + 0.1, -5.6, ox - 0.2, -1.6, ox + 1.8, 0.3, ox + 3.4, 0.0, ox + 5.6, -0.4, ox + 6.6, -3.8, ox + 6.3, -6.8, ox + 6.0, -9.0, ox + 4.8, -10.0, ox + 3.8, -9.9), type: 'lit' },
    { segs: cub(ox + 3.8, -9.9, ox + 5.8, -10.5, ox + 7.6, -9.9, lx - 0.6, -9.0, lx + 1.0, -12.6, lx + 2.4, -18.0, lx + 2.8, -20.4, lx + 3.2, -23.0, lx + 0.4, -23.3, lx + 0.2, -20.2), type: 'lit' },
    { segs: cub(lx + 0.2, -20.2, lx - 0.1, -14.0, lx - 0.3, -6.0, lx, -1.6, lx + 0.3, 0.5, lx + 2.1, 0.5, lx + 3.4, -1.4), type: 'lit' },
  ] });
  // the join from l into d is painted only: the bender starts d as its own tube
  const dx = lx + 4.9;
  const paintJoins = [{ segs: cub(lx + 3.4, -1.4, lx + 4.4, -4.4, dx + 1.4, -9.8, dx + 3.6, -10.2), type: 'paint', w: () => THIN }];

  // d: bowl from its top right, the stem's climb painted out, the stem coming down heavy, and out of its foot the swash
  U.push({ name: 'd', pieces: [
    { segs: cub(dx + 5.6, -9.4, dx + 4.6, -10.7, dx + 0.6, -10.4, dx + 0.1, -5.6, dx - 0.2, -1.6, dx + 1.8, 0.3, dx + 3.4, 0.0, dx + 4.8, -0.3, dx + 5.8, -2.6, dx + 6.1, -5.6), type: 'lit' },
    { segs: cub(dx + 6.1, -5.6, dx + 6.4, -11.0, dx + 7.0, -17.0, dx + 7.6, -22.4), type: 'black' },
    { segs: cub(dx + 7.6, -22.4, dx + 7.1, -15.0, dx + 6.6, -7.0, dx + 6.7, -1.8), type: 'lit' },
  ] });
  // the swash: the heaviest stroke on the sign. It runs off the cabinet onto the arrow.
  U.push({ name: 'tail', pieces: [{ segs: cub(dx + 6.7, -1.8, dx + 6.9, 1.6, dx + 9.4, 3.0, dx + 13.0, 2.7, dx + 17.0, 2.4, dx + 21.0, 1.6, dx + 26.0, 1.4), type: 'lit', w: t => t < 0.12 ? 3.0 + t / 0.12 * 0.8 : 3.8 - (t - 0.12) * 0.5 }] });
  return { units: U, paintJoins, end: dx + 26 };
}

// small block capitals, slanted with the script; cap height 10, y down, single-stroke tube centrelines
const CAPS = {
  A: () => [cub(0, 10, 1, 6.7, 2, 3.3, 3, 0), cub(3, 0, 4, 3.3, 5, 6.7, 6, 10), line(1.25, 6.2, 4.75, 6.2)],
  D: () => [line(0.4, 10, 0.4, 0), cub(0.4, 0, 3.4, 0, 6.2, -0.2, 6.2, 5, 6.2, 10.2, 3.4, 10, 0.4, 10)],
  M: () => [line(0, 10, 0, 0), line(0, 0, 3.6, 6.4), line(3.6, 6.4, 7.2, 0), line(7.2, 0, 7.2, 10)],
};
const CAPS_W = { A: 6, D: 6.2, M: 7.2 };
function buildAdam(x0, yBase, h) {
  const k = h / 10, out = [];
  let x = x0;
  for (const ch of 'ADAM') {
    const strokes = CAPS[ch]().map(segs => segs.map(s => s.map(p => [x + p[0] * k, yBase - h + p[1] * k])));
    out.push({ ch, strokes });
    x += (CAPS_W[ch] + 2.3) * k;
  }
  return out;
}

// width along a piece from stroke direction (downstrokes heavy), smoothed
function widths(pts, wfn) {
  const n = pts.length, w = new Array(n);
  for (let i = 0; i < n; i++) {
    if (wfn) { w[i] = wfn(i / (n - 1)); continue; }
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
    const down = Math.max(0, dy / L);
    w[i] = THIN + (THICK - THIN) * Math.pow(down, 1.6);
  }
  if (wfn) return w;
  const r = 7, sm = new Array(n);
  for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let j = Math.max(0, i - r); j <= Math.min(n - 1, i + r); j++) { s += w[j]; c++; } sm[i] = s / c; }
  return sm;
}
// a painted brush stroke: a chain of short round-capped segments of varying width
function brush(pts, w, col, dx = 0, dy = 0) {
  let s = '';
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    s += `M${(a[0] + dx).toFixed(2)},${(a[1] + dy).toFixed(2)}L${(b[0] + dx).toFixed(2)},${(b[1] + dy).toFixed(2)}`;
    // group by rounded width to keep the file small
  }
  return s;
}
function brushGroups(pts, w, col, dx, dy) {
  // bucket segments by width (0.1 steps), one path per bucket
  const buckets = new Map();
  for (let i = 1; i < pts.length; i++) {
    const ww = Math.round(((w[i] + w[i - 1]) / 2) * 10) / 10;
    const a = pts[i - 1], b = pts[i];
    const seg = `M${(a[0] + dx).toFixed(2)},${(a[1] + dy).toFixed(2)}L${(b[0] + dx).toFixed(2)},${(b[1] + dy).toFixed(2)}`;
    buckets.set(ww, (buckets.get(ww) || '') + seg);
  }
  let s = '';
  for (const [ww, d] of buckets) s += `<path d="${d}" stroke="${col}" stroke-width="${ww}" stroke-linecap="round" fill="none"/>`;
  return s;
}

// Render. tr: the script's transform (string). capsSlant: caps use the same transform.
// Returns { paint, tubeDay, tubeNight(stutterKey), electrodes }
function render({ adam = true, night = false, stutter = null, tr, colors }) {
  const T = buildTrabold();
  const caps = adam ? buildAdam(19.0, -13.9, 4.2) : [];
  const allPieces = [];
  for (const u of T.units) u.pieces.forEach(p => allPieces.push({ ...p, unit: u.name }));
  T.paintJoins.forEach(p => allPieces.push({ ...p, unit: 'join' }));
  // sample once
  for (const p of allPieces) { p.pts = samplePiece(p.segs); p.w = widths(p.pts, p.w); }

  let paint = '';
  // shade (sign painter's drop shade, down and right), then the letter
  for (const pass of [{ col: colors.shade, dx: 0.62, dy: 0.62 }, { col: colors.paint, dx: 0, dy: 0 }]) {
    for (const p of allPieces) paint += brushGroups(p.pts, p.w, pass.col, pass.dx, pass.dy);
    for (const L of caps) for (const st of L.strokes) { const pts = samplePiece(st, 0.15); const w = pts.map(() => 1.15); paint += `<path d="${dOf(st)}" transform="translate(${pass.dx * 0.8},${pass.dy * 0.8})" stroke="${pass.col}" stroke-width="1.25" stroke-linecap="square" stroke-linejoin="miter" fill="none"/>`; }
  }

  const TW = 0.40; // tube, script units
  const tubeD = (segs) => dOf(segs);
  const unitPaths = []; // {unit, d, type}
  for (const p of allPieces) {
    if (p.type === 'paint') continue;
    if (p.unit === 'tail') { // the heaviest stroke gets two tubes side by side, as shops did for a heavy line
      for (const off of [-0.62, 0.62]) unitPaths.push({ unit: p.unit, d: tubeD(p.segs.map(s => s.map(q => [q[0], q[1] + off]))), type: p.type });
      continue;
    }
    unitPaths.push({ unit: p.unit, d: tubeD(p.segs), type: p.type });
  }
  for (const L of caps) for (const st of L.strokes) unitPaths.push({ unit: 'adam', d: tubeD(st), type: 'lit', caps: true });

  // electrodes: the first and last tube point of each unit (caps: one tube for the word, ends at A's foot and M's foot)
  const electrodes = [];
  for (const u of T.units) { const tp = u.pieces.filter(p => p.type !== 'paint'); electrodes.push(tp[0].segs[0][0]); const ls = tp[tp.length - 1].segs; electrodes.push(ls[ls.length - 1][3]); }
  if (caps.length) { electrodes.push(caps[0].strokes[0][0][0]); const m = caps[3].strokes[3]; electrodes.push(m[m.length - 1][3]); }

  let tubeDay = '', glowNight = { g3: '', g2: '', g1: '', core: '', dark: '' };
  for (const u of unitPaths) {
    const w = u.caps ? TW * 0.8 : TW;
    if (u.type === 'black') {
      tubeDay += `<path d="${u.d}" stroke="#1a1a1a" stroke-width="${w * 1.7}" stroke-linecap="round" fill="none"/>`;
      glowNight.dark += `<path d="${u.d}" stroke="#1e1e1e" stroke-width="${w * 1.1}" stroke-linecap="round" fill="none"/>`;
      continue;
    }
    tubeDay += `<path d="${u.d}" stroke="${colors.rim}" stroke-width="${w * 2.0}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${u.d}" stroke="${colors.glass}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    const off = stutter && u.unit === stutter;
    if (off) { glowNight.dark += `<path d="${u.d}" stroke="#3a3a3a" stroke-width="${w * 1.2}" stroke-linecap="round" fill="none"/>`; continue; }
    glowNight.g3 += `<path d="${u.d}" stroke="#fff" stroke-width="${u.caps ? 2.4 : 4.2}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    glowNight.g2 += `<path d="${u.d}" stroke="#fff" stroke-width="${u.caps ? 1.2 : 2.0}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    glowNight.g1 += `<path d="${u.d}" stroke="#fff" stroke-width="${w * 2.4}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    glowNight.core += `<path d="${u.d}" stroke="#fff" stroke-width="${w * 1.15}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  }
  // stand-offs (day): small dark clips every few units along lit tube
  let clips = '';
  for (const p of allPieces) if (p.type === 'lit') { for (let i = 40; i < p.pts.length - 20; i += 80) clips += `<circle cx="${p.pts[i][0].toFixed(2)}" cy="${p.pts[i][1].toFixed(2)}" r="0.2" fill="#55524d"/>`; }
  let elec = '';
  for (const e of electrodes) elec += `<circle cx="${e[0].toFixed(2)}" cy="${e[1].toFixed(2)}" r="0.42" fill="${night ? '#151515' : '#3a3834'}"/>`;

  const wrap = inner => `<g transform="${tr}">${inner}</g>`;
  if (!night) return { paint: wrap(paint), tube: wrap(tubeDay + clips + elec) };
  return {
    paint: wrap(paint),
    tube: `${wrap(glowNight.dark + elec)}<g filter="url(#g3)" opacity=".5">${wrap(glowNight.g3)}</g><g filter="url(#g2)" opacity=".75">${wrap(glowNight.g2)}</g><g filter="url(#g1)">${wrap(glowNight.g1)}</g>${wrap(glowNight.core)}`,
  };
}

module.exports = { render, buildTrabold };
