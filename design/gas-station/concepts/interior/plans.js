// Generates the interior blueprint drawings. Metres; x east, y north (away from the road). Front of each building is y = 0, at the bottom of the drawing.
const fs = require('fs');
const OUT = '/home/user/gas/design/gas-station/concepts/interior/';
const VW = 800, M = 40, FONT = 'Inter, Helvetica, Arial, sans-serif';

function draw(p) {
  const { x0, x1, y0, y1 } = p.ext;
  const s = (VW - 2 * M) / (x1 - x0);
  const T = 190;
  const X = x => +(M + (x - x0) * s).toFixed(1), Y = y => +(T + (y1 - y) * s).toFixed(1), L = d => +(d * s).toFixed(1);
  const planH = (y1 - y0) * s;
  const out = [], walls = [], gaps = [], top = [];
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const txt = (x, y, t, o = {}) => {
    const f = o.fs || 26, lines = String(t).split('\n');
    const lh = f * 1.12, y0p = (o.py ?? Y(y)) - (lines.length - 1) * lh / 2 + f * 0.36;
    return lines.map((ln, i) => `<text x="${o.px ?? X(x)}" y="${(y0p + i * lh).toFixed(1)}" font-size="${f}" font-weight="${o.bold ? 700 : 500}" text-anchor="${o.anchor || 'middle'}" ${o.italic ? 'font-style="italic"' : ''} class="t">${esc(ln)}</text>`).join('');
  };
  const R = (a, b, c, d, attrs = '') => `<rect x="${X(Math.min(a, c))}" y="${Y(Math.max(b, d))}" width="${L(Math.abs(c - a))}" height="${L(Math.abs(d - b))}" ${attrs}/>`;
  for (const it of p.items) {
    const k = it[0], a = it.slice(1);
    if (k === 'wall') { const [xa, ya, xb, yb, t = .25] = a; const h = t / 2; walls.push(xa === xb ? R(xa - h, ya, xa + h, yb, 'fill="#000"') : R(xa, ya - h, xb, yb + h, 'fill="#000"')); }
    else if (k === 'part') { const [xa, ya, xb, yb] = a; walls.push(xa === xb ? R(xa - .06, ya, xa + .06, yb, 'fill="#000"') : R(xa, ya - .06, xb, yb + .06, 'fill="#000"')); }
    else if (k === 'door') { // ['door', 'h'|'v', a0, a1, at, swing(+1/-1), hingeAtA1?]
      const [o, a0, a1, at, sw, flip] = a, w = a1 - a0, t = .2;
      if (o === 'h') {
        gaps.push(R(a0, at - t, a1, at + t, 'fill="#fff"'));
        const hx = flip ? a1 : a0, ox = flip ? a0 : a1, ey = at + sw * w;
        top.push(`<line x1="${X(hx)}" y1="${Y(at)}" x2="${X(hx)}" y2="${Y(ey)}" stroke="#000" stroke-width="3"/>`);
        top.push(`<path d="M${X(hx)},${Y(ey)} A${L(w)},${L(w)} 0 0 ${((sw > 0) !== !!flip) ? 1 : 0} ${X(ox)},${Y(at)}" fill="none" stroke="#000" stroke-width="1.5" stroke-dasharray="5 4"/>`);
      } else {
        gaps.push(R(at - t, a0, at + t, a1, 'fill="#fff"'));
        const hy = flip ? a1 : a0, oy = flip ? a0 : a1, ex = at + sw * w;
        top.push(`<line x1="${X(at)}" y1="${Y(hy)}" x2="${X(ex)}" y2="${Y(hy)}" stroke="#000" stroke-width="3"/>`);
        top.push(`<path d="M${X(ex)},${Y(hy)} A${L(w)},${L(w)} 0 0 ${((sw > 0) === !!flip) ? 1 : 0} ${X(at)},${Y(oy)}" fill="none" stroke="#000" stroke-width="1.5" stroke-dasharray="5 4"/>`);
      }
    }
    else if (k === 'win') { const [o, a0, a1, at] = a, t = .125;
      if (o === 'h') { gaps.push(R(a0, at - t, a1, at + t, 'fill="#fff" stroke="#000" stroke-width="2"')); top.push(`<line x1="${X(a0)}" y1="${Y(at)}" x2="${X(a1)}" y2="${Y(at)}" stroke="#000" stroke-width="2"/>`); }
      else { gaps.push(R(at - t, a0, at + t, a1, 'fill="#fff" stroke="#000" stroke-width="2"')); top.push(`<line x1="${X(at)}" y1="${Y(a0)}" x2="${X(at)}" y2="${Y(a1)}" stroke="#000" stroke-width="2"/>`); } }
    else if (k === 'odoor') { const [o, a0, a1, at] = a, t = .2; // overhead / garage door: open gap, door drawn dashed just inside
      gaps.push(R(a0, at - t, a1, at + t, 'fill="#fff"'));
      top.push(`<line x1="${X(a0)}" y1="${Y(at)}" x2="${X(a1)}" y2="${Y(at)}" stroke="#000" stroke-width="2.5" stroke-dasharray="14 7"/>`); }
    else if (k === 'box') { const [xa, ya, xb, yb, label, o = {}] = a;
      out.push(R(xa, ya, xb, yb, `fill="${o.fill || '#fff'}" stroke="#000" stroke-width="${o.sw || 2.5}" ${o.dash ? 'stroke-dasharray="10 7"' : ''}`));
      if (label) top.push(txt((xa + xb) / 2 + (o.dx || 0), (ya + yb) / 2 + (o.dy || 0), label, { fs: o.fs || 24, bold: o.bold })); }
    else if (k === 'dash') { const [xa, ya, xb, yb] = a; out.push(R(xa, ya, xb, yb, 'fill="none" stroke="#000" stroke-width="2" stroke-dasharray="10 7"')); }
    else if (k === 'room') { const [x, y, label, f = 32] = a; top.push(txt(x, y, label, { fs: f, bold: true })); }
    else if (k === 'label') { const [x, y, label, o = {}] = a; top.push(txt(x, y, label, { fs: o.fs || 24, anchor: o.anchor, italic: o.italic, bold: o.bold })); }
    else if (k === 'vlabel') { const [x, y, label, o = {}] = a; top.push(`<g transform="translate(${X(x)},${Y(y)}) rotate(-90)">${txt(0, 0, label, { fs: o.fs || 18, px: 0, py: 0 })}</g>`); }
    else if (k === 'lead') { const [xa, ya, xb, yb] = a; top.push(`<line x1="${X(xa)}" y1="${Y(ya)}" x2="${X(xb)}" y2="${Y(yb)}" stroke="#000" stroke-width="1.5"/><circle cx="${X(xb)}" cy="${Y(yb)}" r="4" fill="#000"/>`); }
    else if (k === 'toilet') { const [x, y, rot = 0] = a; // tank against the wall at (x,y), bowl pointing rot degrees (0 = into -y)
      top.push(`<g transform="translate(${X(x)},${Y(y)}) rotate(${rot})"><rect x="${-L(.25)}" y="${-L(.1)}" width="${L(.5)}" height="${L(.2)}" fill="#fff" stroke="#000" stroke-width="2"/><ellipse cx="0" cy="${L(.38)}" rx="${L(.2)}" ry="${L(.28)}" fill="#fff" stroke="#000" stroke-width="2"/></g>`); }
    else if (k === 'sink') { const [x, y, rot = 0] = a;
      top.push(`<g transform="translate(${X(x)},${Y(y)}) rotate(${rot})"><rect x="${-L(.25)}" y="0" width="${L(.5)}" height="${L(.4)}" fill="#fff" stroke="#000" stroke-width="2"/><circle cx="0" cy="${L(.2)}" r="${L(.12)}" fill="none" stroke="#000" stroke-width="1.5"/></g>`); }
    else if (k === 'lift') { const [cx, ya, yb] = a; // hydraulic lift: two runways and the ram
      out.push(R(cx - .75, ya, cx - .3, yb, 'fill="#fff" stroke="#000" stroke-width="2.5"'), R(cx + .3, ya, cx + .75, yb, 'fill="#fff" stroke="#000" stroke-width="2.5"'));
      out.push(`<circle cx="${X(cx)}" cy="${Y((ya + yb) / 2)}" r="${L(.22)}" fill="#fff" stroke="#000" stroke-width="2.5"/>`); }
    else if (k === 'pit') { const [xa, ya, xb, yb] = a; // grease pit, steps down at the far (yb) end
      out.push(R(xa, ya, xb, yb, 'fill="#fff" stroke="#000" stroke-width="2.5" stroke-dasharray="12 6"'));
      for (let i = 1; i <= 4; i++) out.push(`<line x1="${X(xa)}" y1="${Y(yb - i * .25)}" x2="${X(xb)}" y2="${Y(yb - i * .25)}" stroke="#000" stroke-width="1.5"/>`); }
    else if (k === 'drain') { const [x, y] = a; out.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="${L(.18)}" fill="#fff" stroke="#000" stroke-width="2"/><path d="M${X(x) - L(.12)},${Y(y) - L(.12)} L${X(x) + L(.12)},${Y(y) + L(.12)} M${X(x) - L(.12)},${Y(y) + L(.12)} L${X(x) + L(.12)},${Y(y) - L(.12)}" stroke="#000" stroke-width="1.5"/>`); }
    else if (k === 'light') { const [x, y] = a, r = 9; top.push(`<g transform="translate(${X(x)},${Y(y)})"><circle r="${r}" fill="#fff" stroke="#000" stroke-width="2"/><path d="M${-r - 7},0 H${-r} M${r},0 H${r + 7} M0,${-r - 7} V${-r} M0,${r} V${r + 7}" stroke="#000" stroke-width="2"/></g>`); }
    else if (k === 'chimney') { const [xa, ya, xb, yb] = a; walls.push(R(xa, ya, xb, yb, 'fill="#000"')); }
    else if (k === 'pump') { const [x, y] = a; out.push(R(x - .3, y - .25, x + .3, y + .25, 'fill="#fff" stroke="#000" stroke-width="2"')); }
    else if (k === 'arrow') { const pts = a[0], lab = a[1]; const d = pts.map((q, i) => (i ? 'L' : 'M') + X(q[0]) + ',' + Y(q[1])).join(' ');
      top.push(`<path d="${d}" fill="none" stroke="#000" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" marker-end="url(#ah)"/>`);
      if (lab) top.push(txt(lab[0], lab[1], lab[2], { fs: 24, italic: true, anchor: lab[3] })); }
    else if (k === 'dimw') { const [xa, xb, y, label] = a; // horizontal dimension line
      top.push(`<g stroke="#000" stroke-width="1.5"><line x1="${X(xa)}" y1="${Y(y)}" x2="${X(xb)}" y2="${Y(y)}"/><line x1="${X(xa)}" y1="${Y(y) - 10}" x2="${X(xa)}" y2="${Y(y) + 10}"/><line x1="${X(xb)}" y1="${Y(y) - 10}" x2="${X(xb)}" y2="${Y(y) + 10}"/></g>`);
      if (label) top.push(txt((xa + xb) / 2, y, label, { fs: 22, py: Y(y) - 20 })); }
    else if (k === 'dimh') { const [ya, yb, x, label] = a;
      top.push(`<g stroke="#000" stroke-width="1.5"><line x1="${X(x)}" y1="${Y(ya)}" x2="${X(x)}" y2="${Y(yb)}"/><line x1="${X(x) - 10}" y1="${Y(ya)}" x2="${X(x) + 10}" y2="${Y(ya)}"/><line x1="${X(x) - 10}" y1="${Y(yb)}" x2="${X(x) + 10}" y2="${Y(yb)}"/></g>`);
      top.push(`<g transform="translate(${X(x) - 20},${Y((ya + yb) / 2)}) rotate(-90)">${txt(0, 0, label, { fs: 22, px: 0, py: 0 })}</g>`); }
  }
  // footer: scale bar, key, source
  let fy = T + planH + 50;
  const foot = [];
  const step = p.bar || 1, n = p.barN || 5, bw = L(step);
  foot.push(`<text x="${M}" y="${fy}" font-size="22" font-weight="700" class="t">SCALE</text>`);
  for (let i = 0; i < n; i++) foot.push(`<rect x="${M + 100 + i * bw}" y="${fy - 18}" width="${bw}" height="14" fill="${i % 2 ? '#fff' : '#000'}" stroke="#000" stroke-width="2"/>`);
  for (let i = 0; i <= n; i += (n > 5 ? 2 : 1)) foot.push(`<text x="${M + 100 + i * bw}" y="${fy + 18}" font-size="20" text-anchor="middle" class="t">${i * step}</text>`);
  foot.push(`<text x="${M + 100 + n * bw + 14}" y="${fy - 4}" font-size="20" class="t">metres</text>`);
  const ft = 3.048 / 1, fN = Math.floor(n * step / ft); // ten-foot marks
  foot.push(`<line x1="${M + 100}" y1="${fy + 34}" x2="${M + 100 + L(fN * ft)}" y2="${fy + 34}" stroke="#000" stroke-width="2"/>`);
  for (let i = 0; i <= fN; i++) { foot.push(`<line x1="${M + 100 + L(i * ft)}" y1="${fy + 28}" x2="${M + 100 + L(i * ft)}" y2="${fy + 40}" stroke="#000" stroke-width="2"/><text x="${M + 100 + L(i * ft)}" y="${fy + 62}" font-size="20" text-anchor="middle" class="t">${i * 10}</text>`); }
  foot.push(`<text x="${M + 100 + L(fN * ft) + 30}" y="${fy + 40}" font-size="20" class="t">feet</text>`);
  fy += 100;
  // key
  const kx = M; let ky = fy;
  foot.push(`<text x="${kx}" y="${ky}" font-size="22" font-weight="700" class="t">KEY</text>`); ky += 36;
  const keyRows = [
    [`<line x1="0" y1="0" x2="0" y2="-34" stroke="#000" stroke-width="3"/><path d="M0,-34 A34,34 0 0 1 34,0" fill="none" stroke="#000" stroke-width="1.5" stroke-dasharray="5 4"/>`, 'door, and the way it swings'],
    [`<rect x="0" y="-8" width="44" height="12" fill="#fff" stroke="#000" stroke-width="2"/><line x1="0" y1="-2" x2="44" y2="-2" stroke="#000" stroke-width="2"/>`, 'window'],
    [`<line x1="0" y1="-2" x2="44" y2="-2" stroke="#000" stroke-width="2.5" stroke-dasharray="14 7"/>`, 'garage door, or roof over'],
    [`<g transform="translate(20,-4)"><circle r="9" fill="#fff" stroke="#000" stroke-width="2"/><path d="M-16,0 H-9 M9,0 H16 M0,-16 V-9 M0,9 V16" stroke="#000" stroke-width="2"/></g>`, 'ceiling light'],
  ];
  if (p.keyExtra) keyRows.push(...p.keyExtra);
  keyRows.forEach(([g, t], i) => { const col = i % 2, row = Math.floor(i / 2); const gx = kx + col * 420, gy = ky + row * 46; foot.push(`<g transform="translate(${gx},${gy})">${g}</g><text x="${gx + 60}" y="${gy}" font-size="21" class="t">${t}</text>`); });
  ky += Math.ceil(keyRows.length / 2) * 46 + 10;
  (p.notes || []).forEach(l => { foot.push(`<text x="${kx}" y="${ky}" font-size="21" class="t" font-style="italic">${esc(l)}</text>`); ky += 30; });
  const H = Math.ceil(ky + 20);
  const head = `<text x="${M}" y="70" font-size="44" font-weight="700" class="t">${esc(p.title)}</text>` +
    (p.sub || []).map((l, i) => `<text x="${M}" y="${112 + i * 32}" font-size="25" class="t">${esc(l)}</text>`).join('') +
    `<line x1="${M}" y1="${160}" x2="${VW - M}" y2="${160}" stroke="#000" stroke-width="2"/>`;
  const north = `<g transform="translate(${VW - M - 24},${22})"><path d="M0,0 L-12,34 L0,26 L12,34 Z" fill="#000"/><text x="0" y="58" font-size="18" font-weight="700" text-anchor="middle" class="t">BACK</text></g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VW} ${H}" width="${VW}" height="${H}">
<defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#000"/></marker>
<style>.t{font-family:${FONT};fill:#000;paint-order:stroke;stroke:#fff;stroke-width:6px;stroke-linejoin:round}</style></defs>
<rect width="100%" height="100%" fill="#fff"/>
${head}${out.join('')}${walls.join('')}${gaps.join('')}${top.join('')}${north}${foot.join('')}
</svg>`;
  fs.writeFileSync(OUT + p.file, svg);
  return p.file;
}

// ---------------------------------------------------------------- the four common types, and our building
const plans = [];

// A. House-type ("cottage") station. A reconstruction of the type, not one building.
plans.push({
  file: 'plan-a.svg', title: 'Cottage station', sub: ['1920s–1930s. A small house with a door, one room', 'to sell from, a store room, rest rooms at the back.'],
  ext: { x0: -1.6, x1: 6.8, y0: -5.4, y1: 9.4 }, bar: 1, barN: 5,
  items: [
    ['wall', 0, 0, 5.2, 0], ['wall', 0, 7, 5.2, 7], ['wall', 0, 0, 0, 7], ['wall', 5.2, 0, 5.2, 7],
    ['part', 0, 4.6, 5.2, 4.6], ['part', 2.2, 4.6, 2.2, 7], ['part', 3.7, 4.6, 3.7, 7],
    ['win', 'h', .45, 1.6, 0], ['door', 'h', 2.0, 2.9, 0, 1], ['chimney', 3.05, -.45, 3.6, .12], ['win', 'h', 3.85, 4.85, 0],
    ['win', 'v', 1.6, 3.2, 0], ['win', 'v', 1.6, 3.2, 5.2],
    ['door', 'h', .5, 1.3, 4.6, 1],
    ['door', 'h', 2.45, 3.2, 7, -1, true], ['door', 'h', 3.95, 4.7, 7, -1],
    ['box', 3.0, .15, 3.7, .75, 'stove', { fs: 20 }],
    ['box', .3, 2.9, 2.9, 3.5, 'counter', { fs: 22 }], ['box', .6, 3.5, 1.1, 3.9, '', {}], ['label', 1.85, 3.75, 'till', { fs: 20 }],
    ['box', 4.6, 1.2, 5.05, 4.4, '', {}], ['label', 3.95, 3.9, 'oil\ncans', { fs: 20 }],
    ['light', 2.6, 2.3],
    ['room', 2.6, 1.55, 'OFFICE AND\nSALES ROOM', 28],
    ['room', 1.1, 6.0, 'STORE\nROOM', 22], ['label', 1.1, 5.1, 'oil, grease', { fs: 18 }],
    ['toilet', 2.32, 5.3, -90], ['sink', 3.58, 5.4, 90], ['toilet', 3.82, 5.3, -90], ['sink', 5.08, 5.4, 90],
    ['label', 2.95, 6.35, 'MEN', { fs: 20, bold: true }], ['label', 4.45, 6.35, 'WOMEN', { fs: 18, bold: true }],
    ['label', 3.7, 8.25, 'rest rooms: doors outside', { fs: 22, italic: true }],
    ['label', 4.2, -.85, 'chimney', { fs: 20, anchor: 'start' }],
    ['dash', -.8, -4.6, 6.0, 0], ['box', 1.0, -3.3, 4.2, -2.5, '', {}], ['pump', 1.8, -2.9], ['pump', 3.4, -2.9],
    ['label', 2.6, -4.05, 'canopy over the pumps (on many)', { fs: 22 }], ['label', 2.6, -1.8, 'pump island', { fs: 20 }],
    ['arrow', [[-1.1, -1.2], [2.45, -1.2], [2.45, .9]], [-1.1, -.75, 'way in', 'start']],
    ['dimw', 0, 5.2, 9.05, 'about 5 m (17 ft)'], ['dimh', 0, 7, -1.25, 'about 7 m (23 ft)'],
  ],
  notes: ['Our reconstruction of the type, not a copy of one building.'],
});

// B. House with bays: the cottage with a flat-roofed service bay added to one side.
plans.push({
  file: 'plan-b.svg', title: 'Cottage with a bay', sub: ['1930s–1940s. The same small house, with a plain', 'flat-roofed garage bay built on to one side.'],
  ext: { x0: -1.4, x1: 10.4, y0: -3.6, y1: 9.0 }, bar: 1, barN: 5,
  items: [
    // bay
    ['wall', 0, 0, 4.4, 0], ['wall', 0, 7.3, 4.4, 7.3], ['wall', 0, 0, 0, 7.3], ['wall', 4.4, 0, 4.4, 7.3],
    // house
    ['wall', 4.4, 0, 9.6, 0], ['wall', 4.4, 6.0, 9.6, 6.0], ['wall', 9.6, 0, 9.6, 6.0],
    ['part', 4.4, 4.2, 9.6, 4.2], ['part', 5.9, 4.2, 5.9, 6.0], ['part', 7.4, 4.2, 7.4, 6.0],
    ['odoor', 'h', .5, 3.9, 0], ['win', 'v', 2.6, 4.6, 0], ['win', 'h', 1.2, 3.2, 7.3],
    ['door', 'v', 1.4, 2.25, 4.4, -1],
    ['win', 'h', 4.9, 6.0, 0], ['door', 'h', 6.45, 7.3, 0, 1], ['win', 'h', 7.8, 9.0, 0], ['win', 'v', 1.4, 3.0, 9.6],
    ['door', 'h', 7.8, 8.6, 4.2, 1],
    ['door', 'h', 4.75, 5.45, 6.0, -1], ['door', 'h', 6.15, 6.85, 6.0, -1, true],
    ['pit', 1.45, 1.0, 2.95, 6.0], ['label', 2.2, 3.0, 'grease\npit', { fs: 22, bold: true }],
    ['box', .15, 1.0, .75, 5.4, '', {}], ['label', .45, 6.05, 'bench', { fs: 18 }],
    ['box', 3.4, 6.4, 4.2, 7.1, 'air', { fs: 18 }],
    ['light', 2.2, 4.6], ['light', 2.2, 1.6],
    ['room', 2.2, -.8, 'SERVICE BAY', 26],
    ['box', 4.7, 2.7, 7.0, 3.3, 'counter', { fs: 22 }], ['box', 9.0, .9, 9.45, 3.6, '', {}], ['label', 8.6, 3.1, 'oil\ncans', { fs: 20 }],
    ['light', 7.0, 1.9], ['room', 7.0, 1.2, 'OFFICE', 28],
    ['label', 8.5, 5.1, 'STORE', { fs: 20, bold: true }],
    ['toilet', 4.55, 4.9, -90], ['toilet', 7.25, 4.9, 90],
    ['label', 5.25, 5.45, 'MEN', { fs: 18, bold: true }], ['label', 6.6, 5.45, 'WOMEN', { fs: 17, bold: true }],
    ['label', 7.9, 7.0, 'rest room doors\nat the back', { fs: 21, italic: true }],
    ['arrow', [[10.2, -1.6], [6.9, -1.6], [6.9, .9]], [10.2, -2.2, 'way in', 'end']],
    ['dimw', 0, 9.6, 8.3, 'about 10 m (32 ft)'], ['dimh', 0, 7.3, -.95, 'about 7 m (24 ft)'],
  ],
  notes: ['Our reconstruction of the type, not a copy of one building.', 'A bay was often a pit before lifts were common; later, a lift.'],
});

// C. Oblong box, two bays (the standard oil-company station, e.g. Teague's Texaco, 1937 on).
plans.push({
  file: 'plan-c.svg', title: 'Box with two bays', sub: ['1930s–1960s, the most common. A flat-roofed box:', 'glass office at the corner, two garage bays.'],
  ext: { x0: -1.0, x1: 18.8, y0: -4.4, y1: 11.4 }, bar: 1, barN: 10,
  items: [
    ['wall', 0, 0, 17, 0], ['wall', 0, 8.5, 17, 8.5], ['wall', 0, 0, 0, 8.5], ['wall', 17, 0, 17, 8.5],
    ['wall', 11.5, 0, 11.5, 8.5, .2], ['part', 11.5, 5.0, 17, 5.0], ['part', 13.3, 5.0, 13.3, 8.5], ['part', 15.15, 5.0, 15.15, 8.5],
    ['odoor', 'h', 1.2, 4.6, 0], ['odoor', 'h', 7.0, 10.4, 0],
    ['win', 'h', 1.5, 4.3, 8.5], ['win', 'h', 7.3, 10.1, 8.5], ['win', 'v', 2.5, 5.5, 0],
    ['win', 'h', 11.9, 13.5, 0], ['door', 'h', 13.7, 14.6, 0, 1], ['win', 'h', 14.8, 16.85, 0], ['win', 'v', .15, 4.6, 17],
    ['door', 'v', 1.3, 2.15, 11.5, -1],
    ['door', 'h', 12.0, 12.85, 5.0, 1],
    ['door', 'h', 13.8, 14.6, 8.5, 1], ['door', 'h', 15.7, 16.5, 8.5, 1],
    ['lift', 2.9, 1.6, 6.4], ['label', 2.9, 7.05, 'lift', { fs: 22, bold: true }],
    ['drain', 8.7, 4.2], ['label', 8.7, 3.45, 'floor drain', { fs: 20 }], ['label', 8.7, 5.4, 'wash and\ngrease bay', { fs: 22, bold: true }],
    ['box', .15, 1.2, .7, 6.6, '', {}], ['label', 1.05, 7.6, 'bench', { fs: 18 }], ['lead', 1.0, 7.3, .45, 6.4],
    ['box', 4.9, 7.2, 10.9, 7.9, 'oil drums, tires', { fs: 20 }],
    ['light', 2.9, 4.0], ['light', 8.7, 6.6],
    ['room', 5.75, -1.0, 'TWO SERVICE BAYS', 28],
    ['box', 11.9, 2.6, 14.4, 3.2, 'counter', { fs: 22 }], ['box', 15.6, 1.0, 16.75, 4.7, '', {}], ['vlabel', 16.17, 2.85, 'tires, batteries', { fs: 17 }],
    ['box', 11.75, .25, 13.3, .75, '', {}], ['label', 12.5, 1.15, 'display', { fs: 18 }],
    ['light', 14.1, 1.7], ['room', 13.2, 4.15, 'OFFICE', 28],
    ['label', 12.42, 6.4, 'store', { fs: 15, bold: true }], ['box', 12.55, 7.6, 13.15, 8.2, '', {}], ['label', 12.0, 7.9, 'air', { fs: 18 }],
    ['toilet', 14.22, 5.15, 180], ['toilet', 16.07, 5.15, 180],
    ['label', 14.22, 6.8, 'WOMEN', { fs: 16, bold: true }], ['label', 16.07, 6.8, 'MEN', { fs: 16, bold: true }],
    ['label', 18.6, 10.05, 'rest room doors at the back', { fs: 21, italic: true, anchor: 'end' }],
    ['dash', 11.0, -3.8, 16.6, 0], ['box', 12.2, -2.6, 15.6, -1.8, '', {}], ['pump', 13.1, -2.2], ['pump', 14.7, -2.2],
    ['label', 13.8, -3.25, 'canopy (on some)', { fs: 20 }],
    ['arrow', [[18.6, -1.2], [14.15, -1.2], [14.15, .9]], [18.7, -2.1, 'way in', 'end']],
    ['dimw', 0, 17, 10.9, 'about 17 m (56 ft)'], ['dimh', 0, 8.5, -.6, 'about 8.5 m (28 ft)'],
  ],
  notes: ['Our reconstruction of the type, not a copy of one building.', 'Some had one bay, busy roads three or more.'],
});

// D. Station with the operator's house just behind (as at Osterman's, Peach Springs AZ, c. 1928).
plans.push({
  file: 'plan-d.svg', title: 'Station with a house behind', sub: ['Rural roads, 1920s–1950s. The people who ran', 'it lived on the spot: here, a small house behind.'],
  ext: { x0: -1.4, x1: 11.4, y0: -3.8, y1: 18.6 }, bar: 1, barN: 5,
  items: [
    ['wall', 0, 0, 10.4, 0], ['wall', 0, 7.3, 10.4, 7.3], ['wall', 0, 0, 0, 7.3], ['wall', 10.4, 0, 10.4, 7.3],
    ['wall', 5.4, 0, 5.4, 7.3, .2], ['part', 5.4, 4.8, 10.4, 4.8], ['part', 7.9, 4.8, 7.9, 7.3],
    ['odoor', 'h', .9, 4.5, 0], ['win', 'v', 2.5, 4.8, 0],
    ['win', 'h', 5.9, 7.3, 0], ['door', 'h', 7.6, 8.5, 0, 1], ['win', 'h', 8.8, 10.0, 0],
    ['door', 'v', 1.2, 2.05, 5.4, -1], ['door', 'h', 6.0, 6.85, 4.8, 1], ['door', 'h', 6.0, 6.85, 7.3, -1, true],
    ['door', 'v', 5.6, 6.4, 10.4, -1],
    ['pit', 2.0, 1.0, 3.4, 6.0], ['label', 2.7, 3.0, 'pit\nor lift', { fs: 22, bold: true }], ['box', .15, 1.0, .7, 6.0, '', {}], ['label', .9, 6.6, 'bench', { fs: 18 }],
    ['light', 2.7, 4.6], ['room', 2.7, -1.0, 'SERVICE BAY', 26],
    ['box', 5.8, 2.5, 8.3, 3.1, 'counter', { fs: 22 }], ['light', 7.9, 1.6], ['room', 7.9, 3.95, 'OFFICE', 28],
    ['label', 6.65, 6.0, 'STORE', { fs: 20, bold: true }],
    ['toilet', 9.15, 7.12, 0], ['label', 9.15, 5.6, 'REST\nROOM', { fs: 18, bold: true }],
    // the yard and the house
    ['arrow', [[6.4, 8.0], [6.4, 10.0]], null], ['label', 6.9, 8.85, 'yard, about 3 m', { fs: 22, italic: true, anchor: 'start' }],
    ['wall', 1.0, 10.3, 9.6, 10.3], ['wall', 1.0, 17.3, 9.6, 17.3], ['wall', 1.0, 10.3, 1.0, 17.3], ['wall', 9.6, 10.3, 9.6, 17.3],
    ['part', 1.0, 13.9, 9.6, 13.9], ['part', 5.6, 10.3, 5.6, 13.9], ['part', 6.4, 13.9, 6.4, 17.3],
    ['door', 'h', 6.0, 6.85, 10.3, 1], ['win', 'h', 2.0, 4.4, 10.3], ['win', 'h', 7.6, 9.0, 10.3],
    ['door', 'v', 12.4, 13.2, 5.6, -1], ['door', 'h', 3.3, 4.1, 13.9, 1], ['door', 'h', 7.0, 7.8, 13.9, 1],
    ['win', 'h', 2.4, 4.6, 17.3], ['win', 'v', 15.0, 16.4, 9.6], ['win', 'v', 11.2, 12.8, 1.0],
    ['room', 3.3, 12.1, 'LIVING\nROOM', 26], ['room', 7.6, 12.7, 'KITCHEN', 22],
    ['box', 8.7, 10.6, 9.35, 11.3, '', {}], ['label', 8.0, 11.0, 'stove', { fs: 18 }],
    ['room', 4.6, 15.4, 'BEDROOM', 24], ['box', 1.3, 14.3, 3.0, 16.4, '', {}], ['label', 2.15, 16.9, 'bed', { fs: 18 }],
    ['room', 8.0, 15.0, 'WASH', 20], ['light', 3.3, 13.0], ['light', 3.7, 16.4],
    ['arrow', [[11.1, -1.4], [8.05, -1.4], [8.05, .9]], [11.1, -2.0, 'way in', 'end']],
    ['dimw', 0, 10.4, -3.1, 'about 10 m (34 ft)'],
  ],
  notes: ['Our reconstruction of the type, not a copy of one building.', 'Others lived upstairs (Provine Station, Hydro OK).'],
});

// E. Our building as it stands in the prototype, empty: what is fixed.
plans.push({
  file: 'plan-ours.svg', title: 'Our building, as it stands', sub: ['The walls, doors and windows already built in the', 'walkable station. The inside is empty: nothing decided.'],
  ext: { x0: -14.4, x1: 8.4, y0: 7.6, y1: 27.0 }, bar: 1, barN: 10,
  items: [
    ['wall', -13, 16, 7, 16], ['wall', -13, 24, 7, 24], ['wall', -13, 16, -13, 24], ['wall', 7, 16, 7, 24],
    ['box', -10.52, 15.88, -6.68, 16.12, '', { fill: '#fff', sw: 2 }], ['label', -8.6, 17.2, 'garage door\n(painted on; no hole yet)', { fs: 20 }],
    ['win', 'h', -4.6, -2.0, 16], ['door', 'h', -.6, .6, 16, 1], ['win', 'h', 4.0, 6.2, 16],
    ['label', -3.3, 17.0, 'window', { fs: 20 }], ['label', 0, 17.75, 'door', { fs: 20 }], ['label', 5.1, 17.0, 'window,\nlow sill', { fs: 20 }],
    
    ['room', -3.0, 20.4, 'ONE EMPTY BOX', 30], ['label', -3.0, 21.7, 'inside walls not decided', { fs: 22, italic: true }],
    ['dash', -11.6, 8.4, -2.2, 16], ['label', -6.9, 14.2, 'canopy (joined to the front)', { fs: 22 }],
    ['box', -9.9, 10.75, -3.7, 12.25, '', {}], ['pump', -8.4, 11.5], ['pump', -5.2, 11.5], ['label', -6.8, 9.6, 'pump island', { fs: 20 }],
    ['box', 4.2, 15.0, 6.0, 15.5, '', {}], ['label', 5.1, 14.5, 'bench', { fs: 20 }],
    ['arrow', [[0, 9.0], [0, 16.9]], [.5, 9.6, 'way in, from the road', 'start']],
    ['dimw', -13, 7, 26.0, '20 m (66 ft)'], ['dimh', 16, 24, -13.8, '8 m (26 ft)'],
  ],
  notes: ['One storey, 3.8 m high, stucco over brick. Front faces the road.', 'One side window is to be boarded; which side is open.'],
});

for (const p of plans) console.log(draw(p));
