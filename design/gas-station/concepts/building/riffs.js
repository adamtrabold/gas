// Draws the four building riffs: front view, floor plan and a ceiling section, one tall picture each.
// Same conventions, line weights, key and scale bar as ../interior/plans.js. Metres. Plan: x east, n north (front of the
// building at n = 16, as in sketches/place/core/plan.js). Front view and section: z up.
// Run: node riffs.js && node render.js
const fs = require('fs');
const OUT = '/home/user/gas/design/gas-station/concepts/building/';
let S = 30, X0 = -14.5, OUTF = null; const VW = 800, M = 40, FONT = 'Inter, Helvetica, Arial, sans-serif';
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const f1 = v => +v.toFixed(1);

function picture(r) {
  const out = [];
  let y = 0;
  // ---- head
  out.push(`<text x="${M}" y="66" font-size="39" font-weight="700" class="t">${esc(r.title)}</text>`);
  r.sub.forEach((l, i) => out.push(`<text x="${M}" y="${106 + i * 31}" font-size="24" class="t">${esc(l)}</text>`));
  y = 106 + r.sub.length * 31 - 8;
  out.push(`<line x1="${M}" y1="${y}" x2="${VW - M}" y2="${y}" stroke="#000" stroke-width="2"/>`);
  y += 20;
  for (const pn of r.panels) {
    out.push(`<text x="${M}" y="${y + 26}" font-size="24" font-weight="700" class="t" letter-spacing="1">${esc(pn.head)}</text>`);
    const nl = pn.note ? [].concat(pn.note) : [];
    nl.forEach((l, i) => out.push(`<text x="${M}" y="${y + 56 + i * 27}" font-size="20" font-style="italic" class="t">${esc(l)}</text>`));
    const top = y + 44 + nl.length * 27;
    const S0 = S; if (pn.S) S = pn.S;
    const h0 = pn.h0 ?? X0, v1 = pn.v1;
    const P = (h, v) => [f1(M + (h - h0) * S), f1(top + (v1 - v) * S)];
    const g = kit(P, pn.kind);
    pn.draw(g);
    out.push(g.render());
    y = top + (v1 - pn.v0) * S + 26;
    S = S0;
  }
  // ---- footer: scale bar, key, notes
  const foot = [];
  let fy = y + 34;
  const SB = r.barS || S, bw = SB;
  foot.push(`<text x="${M}" y="${fy}" font-size="22" font-weight="700" class="t">SCALE</text>`);
  for (let i = 0; i < 10; i++) foot.push(`<rect x="${M + 100 + i * bw}" y="${fy - 18}" width="${bw}" height="14" fill="${i % 2 ? '#fff' : '#000'}" stroke="#000" stroke-width="2"/>`);
  for (let i = 0; i <= 10; i += 2) foot.push(`<text x="${M + 100 + i * bw}" y="${fy + 18}" font-size="20" text-anchor="middle" class="t">${i}</text>`);
  foot.push(`<text x="${M + 100 + 10 * bw + 14}" y="${fy - 4}" font-size="20" class="t">metres</text>`);
  const ft = 3.048;
  foot.push(`<line x1="${M + 100}" y1="${fy + 34}" x2="${M + 100 + 3 * ft * SB}" y2="${fy + 34}" stroke="#000" stroke-width="2"/>`);
  for (let i = 0; i <= 3; i++) foot.push(`<line x1="${f1(M + 100 + i * ft * SB)}" y1="${fy + 28}" x2="${f1(M + 100 + i * ft * SB)}" y2="${fy + 40}" stroke="#000" stroke-width="2"/><text x="${f1(M + 100 + i * ft * SB)}" y="${fy + 62}" font-size="20" text-anchor="middle" class="t">${i * 10}</text>`);
  foot.push(`<text x="${f1(M + 100 + 3 * ft * SB + 30)}" y="${fy + 40}" font-size="20" class="t">feet</text>`);
  if (r.scaleNote !== false) foot.push(`<text x="${VW - M}" y="${fy}" font-size="20" text-anchor="end" font-style="italic" class="t">${(r.scaleNote || ['all three drawings', 'at this one scale'])[0]}</text><text x="${VW - M}" y="${fy + 26}" font-size="20" text-anchor="end" font-style="italic" class="t">${(r.scaleNote || ['all three drawings', 'at this one scale'])[1]}</text>`);
  fy += 100;
  if (!r.noKey) { foot.push(`<text x="${M}" y="${fy}" font-size="22" font-weight="700" class="t">KEY</text>`); fy += 36; }
  const keyRows = [
    [`<line x1="0" y1="0" x2="0" y2="-34" stroke="#000" stroke-width="3"/><path d="M0,-34 A34,34 0 0 1 34,0" fill="none" stroke="#000" stroke-width="1.5" stroke-dasharray="5 4"/>`, 'door, and the way it swings'],
    [`<rect x="0" y="-8" width="44" height="12" fill="#fff" stroke="#000" stroke-width="2"/><line x1="0" y1="-2" x2="44" y2="-2" stroke="#000" stroke-width="2"/>`, 'window or glass wall'],
    [`<line x1="0" y1="-2" x2="44" y2="-2" stroke="#000" stroke-width="2.5" stroke-dasharray="14 7"/>`, 'garage door, or roof over'],
    [`<g transform="translate(20,-4)"><circle r="9" fill="#fff" stroke="#000" stroke-width="2"/><path d="M-16,0 H-9 M9,0 H16 M0,-16 V-9 M0,9 V16" stroke="#000" stroke-width="2"/></g>`, 'a light that is really there'],
    [`<rect x="12" y="-14" width="16" height="16" fill="#000"/>`, 'column'],
    [`<g><rect x="0" y="-22" width="44" height="28" fill="#fff" stroke="#000" stroke-width="2"/><path d="M8,-2 L20,-16 M18,0 L32,-16" stroke="#000" stroke-width="1.5"/></g>`, 'glass, in the front view'],
    ...(r.keyExtra || []),
  ];
  if (r.noKey) keyRows.length = 0; else keyRows.forEach(([gg, t], i) => { const col = i % 2, row = Math.floor(i / 2); const gx = M + col * 380, gy = fy + row * 46; foot.push(`<g transform="translate(${gx},${gy})">${gg}</g><text x="${gx + 60}" y="${gy}" font-size="21" class="t">${t}</text>`); });
  fy += Math.ceil(keyRows.length / 2) * 46 + 14;
  r.notes.forEach(l => { foot.push(`<text x="${M}" y="${fy}" font-size="21" class="t" font-style="italic">${esc(l)}</text>`); fy += 30; });
  const H = Math.ceil(fy + 10);
  const north = `<g transform="translate(${VW - M - 24},${20})"><path d="M0,0 L-12,34 L0,26 L12,34 Z" fill="#000"/><text x="0" y="58" font-size="18" font-weight="700" text-anchor="middle" class="t">BACK</text></g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VW} ${H}" width="${VW}" height="${H}">
<defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#000"/></marker>
<style>.t{font-family:${FONT};fill:#000;paint-order:stroke;stroke:#fff;stroke-width:6px;stroke-linejoin:round}</style></defs>
<rect width="100%" height="100%" fill="#fff"/>
${out.join('\n')}${north}${foot.join('')}
</svg>`;
  fs.writeFileSync((OUTF || OUT) + r.file, svg);
  return r.file;
}

// Drawing kit for one panel. Layers: back (fills), mid (walls, solid), top (symbols), text (always last).
function kit(P, kind) {
  const L = { back: [], mid: [], top: [], text: [] };
  const pts = a => a.map(q => P(q[0], q[1]).join(',')).join(' ');
  const rectPts = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];
  const k = {
    P,
    poly(a, o = {}) { (L[o.layer || 'back']).push(`<polygon points="${pts(a)}" fill="${o.fill || '#fff'}" stroke="${o.sw === 0 ? 'none' : '#000'}" stroke-width="${o.sw ?? 2.5}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ''} stroke-linejoin="round"/>`); },
    rect(a, b, c, d, o = {}) { k.poly(rectPts(a, b, c, d), o); },
    solid(a, b, c, d, o = {}) { k.poly(rectPts(a, b, c, d), { fill: '#000', sw: 0, layer: 'mid', ...o }); },
    line(a, o = {}) { (L[o.layer || 'top']).push(`<polyline points="${pts(a)}" fill="none" stroke="${o.stroke || '#000'}" stroke-width="${o.sw ?? 2}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ''} stroke-linejoin="round" stroke-linecap="${o.cap || 'butt'}"/>`); },
    text(h, v, t, o = {}) {
      const fsz = o.fs || 22, lines = String(t).split('\n'), lh = fsz * 1.14; const [x, y] = P(h, v);
      const y0 = y - (lines.length - 1) * lh / 2 + fsz * .36;
      L.text.push(lines.map((ln, i) => `<text x="${x}" y="${f1(y0 + i * lh)}" font-size="${fsz}" font-weight="${o.bold ? 700 : 500}" text-anchor="${o.anchor || 'middle'}" ${o.italic ? 'font-style="italic"' : ''} class="t">${esc(ln)}</text>`).join(''));
    },
    lead(h1, v1, h2, v2) { const [a, b] = P(h1, v1), [c, d] = P(h2, v2); L.top.push(`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#000" stroke-width="1.5"/><circle cx="${c}" cy="${d}" r="4" fill="#000"/>`); },
    // ---- plan
    wall(a, b, c, d, t = .25) { const h = t / 2; a === c ? k.solid(a - h, b, a + h, d) : k.solid(a, b - h, c, b + h); },
    part(a, b, c, d) { k.wall(a, b, c, d, .12); },
    win(o, a0, a1, at) { const t = .125; if (o === 'h') { k.rect(a0, at - t, a1, at + t, { sw: 2, layer: 'top' }); k.line([[a0, at], [a1, at]]); } else { k.rect(at - t, a0, at + t, a1, { sw: 2, layer: 'top' }); k.line([[at, a0], [at, a1]]); } },
    gap(o, a0, a1, at) { const t = .2; o === 'h' ? k.rect(a0, at - t, a1, at + t, { sw: 0, layer: 'top' }) : k.rect(at - t, a0, at + t, a1, { sw: 0, layer: 'top' }); },
    door(o, a0, a1, at, sw, flip) {
      const w = a1 - a0; k.gap(o, a0, a1, at);
      if (o === 'h') { const hx = flip ? a1 : a0, ox = flip ? a0 : a1, ey = at + sw * w; k.line([[hx, at], [hx, ey]], { sw: 3 });
        const [p1, p2] = P(hx, ey), [p3, p4] = P(ox, at); L.top.push(`<path d="M${p1},${p2} A${w * S},${w * S} 0 0 ${((sw > 0) !== !!flip) ? 1 : 0} ${p3},${p4}" fill="none" stroke="#000" stroke-width="1.5" stroke-dasharray="5 4"/>`); }
      else { const hy = flip ? a1 : a0, oy = flip ? a0 : a1, ex = at + sw * w; k.line([[at, hy], [ex, hy]], { sw: 3 });
        const [p1, p2] = P(ex, hy), [p3, p4] = P(at, oy); L.top.push(`<path d="M${p1},${p2} A${w * S},${w * S} 0 0 ${((sw > 0) === !!flip) ? 1 : 0} ${p3},${p4}" fill="none" stroke="#000" stroke-width="1.5" stroke-dasharray="5 4"/>`); }
    },
    odoor(a0, a1, at) { k.gap('h', a0, a1, at); k.line([[a0, at], [a1, at]], { sw: 2.5, dash: '14 7' }); },
    over(a, o = {}) { k.poly(a, { fill: 'none', sw: 2, dash: '10 7', layer: 'top', ...o }); },
    col(h, v, w = .4) { k.solid(h - w / 2, v - w / 2, h + w / 2, v + w / 2, { layer: 'top' }); },
    light(h, v) { const [x, y] = P(h, v), r = 9; L.top.push(`<g transform="translate(${x},${y})"><circle r="${r}" fill="#fff" stroke="#000" stroke-width="2"/><path d="M${-r - 7},0 H${-r} M${r},0 H${r + 7} M0,${-r - 7} V${-r} M0,${r} V${r + 7}" stroke="#000" stroke-width="2"/></g>`); },
    tube(h, v, len = 1.2) { k.rect(h - len / 2, v - .07, h + len / 2, v + .07, { sw: 2, layer: 'top' }); },
    pump(h, v) { k.rect(h - .3, v - .25, h + .3, v + .25, { sw: 2, layer: 'top' }); },
    lift(cx, a, b) { k.rect(cx - .75, a, cx - .3, b, { layer: 'top' }); k.rect(cx + .3, a, cx + .75, b, { layer: 'top' }); const [x, y] = P(cx, (a + b) / 2); L.top.push(`<circle cx="${x}" cy="${y}" r="${.22 * S}" fill="#fff" stroke="#000" stroke-width="2.5"/>`); },
    arrow(a, lab) { L.top.push(`<polyline points="${pts(a)}" fill="none" stroke="#000" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" marker-end="url(#ah)"/>`); if (lab) k.text(lab[0], lab[1], lab[2], { fs: 22, italic: true, anchor: lab[3] }); },
    dimw(a, b, v, t) { const [x1, y1] = P(a, v), [x2] = P(b, v); L.top.push(`<g stroke="#000" stroke-width="1.5"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y1}"/><line x1="${x1}" y1="${y1 - 10}" x2="${x1}" y2="${y1 + 10}"/><line x1="${x2}" y1="${y1 - 10}" x2="${x2}" y2="${y1 + 10}"/></g>`); if (t) { L.text.push(`<text x="${f1((x1 + x2) / 2)}" y="${y1 - 12}" font-size="21" text-anchor="middle" class="t">${esc(t)}</text>`); } },
    dimv(h, a, b, t, side = 1) { const [x, y1] = P(h, a), [, y2] = P(h, b); L.top.push(`<g stroke="#000" stroke-width="1.5"><line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/><line x1="${x - 8}" y1="${y1}" x2="${x + 8}" y2="${y1}"/><line x1="${x - 8}" y1="${y2}" x2="${x + 8}" y2="${y2}"/></g>`); if (t) L.text.push(`<text x="${x + side * 10}" y="${f1((y1 + y2) / 2 + 7)}" font-size="20" text-anchor="${side > 0 ? 'start' : 'end'}" class="t">${esc(t)}</text>`); },
    // ---- front view and section
    ground(a = X0, b = X0 + (VW - 2 * M) / S) { k.line([[a, 0], [b, 0]], { sw: 4, layer: 'mid' }); },
    glass(a, b, c, d, n = 1, o = {}) { // a pane field from (a,b) to (c,d), split into n panes, with two reflection strokes in each
      k.rect(a, b, c, d, { sw: 2, layer: o.layer || 'back' }); const w = (c - a) / n;
      for (let i = 0; i < n; i++) { const x = a + i * w; if (i) k.line([[x, b], [x, d]], { sw: 2.5, layer: o.layer || 'back' });
        const hh = d - b; if (hh > .5 && w > .5) { k.line([[x + w * .25, b + hh * .25], [x + w * .25 + Math.min(.5, w * .3), b + hh * .25 + Math.min(.5, w * .3)]], { sw: 1.5, layer: o.layer || 'back' }); k.line([[x + w * .42, b + hh * .25], [x + w * .42 + Math.min(.7, w * .4), b + hh * .25 + Math.min(.7, w * .4)]], { sw: 1.5, layer: o.layer || 'back' }); } }
    },
    gdoorE(a, c, h) { k.rect(a, 0, c, h, { sw: 2.5 }); for (let i = 1; i < 5; i++) k.line([[a, h * i / 5], [c, h * i / 5]], { sw: 1.5, layer: 'back' }); },
    portholeDoor(a, c, h) { k.rect(a, 0, c, h, { sw: 2.5 }); const [x, y] = P((a + c) / 2, h * .7); L.back.push(`<circle cx="${x}" cy="${y}" r="${.24 * S}" fill="#fff" stroke="#000" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${.17 * S}" fill="none" stroke="#000" stroke-width="1.5"/>`); },
    tile(a, b, c, d) { k.rect(a, b, c, d, { fill: '#000', sw: 0 }); for (let x = a + .4; x < c - .05; x += .4) k.line([[x, b], [x, d]], { sw: 1, layer: 'back', stroke: '#fff' }); },
    pumpE(h) { k.rect(h - .3, 0, h + .3, 1.55, { sw: 2.5, layer: 'top' }); k.rect(h - .2, 1.0, h + .2, 1.3, { sw: 1.5, layer: 'top' }); const [x, y] = P(h, 1.78); L.top.push(`<circle cx="${x}" cy="${y}" r="${.22 * S}" fill="#fff" stroke="#000" stroke-width="2.5"/>`); },
    pendant(h, zc, zb, kind = 'shade') { // a real light hanging from the ceiling at height zc, its bulb at zb
      k.line([[h, zc], [h, zb + .12]], { sw: 1.5 });
      if (kind === 'shade') k.poly([[h - .08, zb + .14], [h + .08, zb + .14], [h + .26, zb], [h - .26, zb]], { layer: 'top', sw: 2 });
      if (kind === 'reflector') k.poly([[h - .06, zb + .22], [h + .06, zb + .22], [h + .34, zb], [h - .34, zb]], { layer: 'top', sw: 2 });
      const [x, y] = P(h, zb - .05); L.top.push(`<circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="#000" stroke-width="2"/>`);
    },
    tubeEnd(h, z) { const [x, y] = P(h, z); L.top.push(`<circle cx="${x}" cy="${y}" r="3.5" fill="#fff" stroke="#000" stroke-width="2"/>`); },
    raw(str, layer = 'top') { L[layer].push(str); },
    scale() { return S; },
    render() { return L.back.join('') + L.mid.join('') + L.top.join('') + L.text.join(''); },
  };
  return k;
}

// shared bits of the floor plan: the shell and the things that stay where they are
function shell(g, o = {}) {
  const back = [[-13, 4.6], [6.4, 7]];
  back.forEach(([a, b]) => g.wall(a, 24, b, 24));
  g.wall(-13, 16, 7, 16); g.wall(-13, 16, -13, 24); if (!o.noEast) g.wall(7, 16, 7, 24);
  g.text(5.5, 24.75, 'aisle opening, as now', { fs: 19, italic: true });
}
const EOTM = (g, x, n, side = 1) => { g.solid(x - .06 + side * .12, n - .5, x + .06 + side * .12, n + .5, { layer: 'top' }); };

const riffs = [];

// ===================================================================== 1. the roof runs on out (Richfield)
riffs.push({
  file: 'riff-1.svg', title: '1. Roof that runs on out', sub: ['The flat roof carries straight on as the canopy, on', 'stepped columns, as on the 1934 Richfield.'],
  keyExtra: [[`<rect x="2" y="-10" width="40" height="8" fill="#fff" stroke="#000" stroke-width="2"/>`, 'fluorescent tube'], [`<rect x="0" y="-18" width="44" height="22" fill="#000"/><path d="M15,-18 V4 M29,-18 V4" stroke="#fff" stroke-width="1"/>`, 'black tile']],
  notes: ['From him: more glass, a bay, the canopy joined, a triangle', 'on the right, a ceiling worth looking up at. The rest is PROPOSED.', 'Footprint as now. The canopy and the pumps move to the middle.'],
  panels: [
    { head: 'FRONT, FROM THE ROAD', kind: 'e', v0: -.6, v1: 9.2, draw(g) {
      g.ground();
      g.rect(-13, 0, 7, 3.8);
      g.tile(-13, 0, 7, .5);                                    // black tile base along the front (the miniature bar)
      g.gdoorE(-11.8, -8.2, 3.0);
      g.portholeDoor(-7.6, -6.7, 2.2);
      g.glass(-5.8, .5, -1.0, 2.6, 3); g.glass(-5.8, 2.6, -1.0, 3.25, 3);
      g.glass(-.6, .02, .6, 2.25, 1); g.glass(-.6, 2.25, .6, 3.25, 1);
      g.glass(1.0, .5, 6.8, 2.6, 3); g.glass(1.0, 2.6, 6.8, 3.25, 3);
      // the wing: a raked triangle standing on the roof, leaning out past the corner
      g.poly([[2.4, 4.05], [7.0, 4.05], [8.2, 8.7]], { layer: 'mid', sw: 3 });
      g.line([[3.8, 4.05], [7.95, 7.75]], { sw: 1.5, layer: 'mid' });
      // roof edge: one band, building and canopy alike, with the Richfield's two stripes
      g.rect(-13.2, 3.3, 7.2, 4.05, { layer: 'mid', sw: 3 }); g.line([[-13.2, 3.55], [7.2, 3.55]], { sw: 1.5, layer: 'mid' }); g.line([[-13.2, 3.78], [7.2, 3.78]], { sw: 1.5, layer: 'mid' });
      // the stepped columns, in front
      [-4.3, 4.3].forEach(x => { g.rect(x - .25, 0, x + .25, .35, { layer: 'top' }); g.rect(x - .14, .35, x + .14, 2.35, { layer: 'top' }); g.rect(x - .24, 2.35, x + .24, 2.55, { layer: 'top' }); g.rect(x - .2, 2.55, x + .2, 2.75, { layer: 'top' }); g.rect(x - .34, 2.75, x + .34, 2.95, { layer: 'top' }); g.rect(x - .28, 2.95, x + .28, 3.3, { layer: 'top' }); });
      g.pumpE(1.8); g.pumpE(3.4);
      g.text(-11.0, 5.0, 'one bay', { fs: 22, bold: true }); g.lead(-10.6, 4.6, -10, 2.4);
      g.text(-7.15, 6.3, 'porthole door', { fs: 20 }); g.lead(-7.15, 5.95, -7.15, 1.7);
      g.text(-4.0, 7.7, 'roof edge and canopy edge: one band', { fs: 21 }); g.lead(-2.6, 7.35, -2.6, 4.05);
      g.text(-.6, 5.3, 'stepped columns', { fs: 20 }); g.lead(-2.0, 4.95, -4.15, 3.0);
      g.text(5.0, 9.0, 'wing wall', { fs: 22, bold: true, anchor: 'end' }); g.lead(5.0, 8.65, 6.6, 6.4);
      g.text(-10.3, -.35, 'black tile base', { fs: 19 });
      g.dimv(9.2, 0, 3.8, '3.8 m', -1);
    } },
    { head: 'FLOOR PLAN', kind: 'p', v0: 7.6, v1: 25.4, draw(g) {
      shell(g);
      g.odoor(-11.8, -8.2, 16); g.door('h', -7.6, -6.7, 16, 1, true);
      g.win('h', -5.8, -1.0, 16); g.door('h', -.6, .6, 16, 1); g.win('h', 1.0, 6.8, 16); g.win('v', 16.2, 21.4, 7);
      g.wall(-6.5, 16, -6.5, 24, .2); g.door('v', 21.6, 22.5, -6.5, 1);
      g.lift(-10, 17.4, 22.4); g.text(-10, 23.1, 'lift', { fs: 20, bold: true });
      g.light(-11.6, 20); g.light(-8.4, 20);
      // the office: tubes in a grid
      for (let x = -5.75; x < 6.8; x += 1.5) for (let n = 16.75; n < 23.5; n += 1.5) if (!(x > .5 && n > 21.5)) g.tube(x, n, 1.0);
      g.rect(-4.6, 17.25, -1.4, 17.8, { layer: 'top' }); g.text(-3.0, 19.0, 'counter', { fs: 19 });
      g.part(.5, 22, 4.6, 22); g.part(2.55, 22, 2.55, 24); g.part(4.6, 22, 4.6, 24); g.door('h', .8, 1.6, 24, -1); g.door('h', 2.85, 3.65, 24, -1, true);
      g.text(2.55, 23.0, 'rest rooms', { fs: 18, bold: true });
      EOTM(g, -6.5, 20.5); g.text(-6.1, 20.5, 'Art, Employee\nof the Month', { fs: 17, anchor: 'start' });
      g.text(3.2, 20.5, 'OFFICE', { fs: 28, bold: true }); g.text(-9.8, 24.75, 'BAY', { fs: 24, bold: true });
      // canopy
      g.over([[-5, 9], [5, 9], [5, 16], [-5, 16]]); g.col(-4.3, 9.7); g.col(4.3, 9.7);
      [10.6, 12.6, 14.6].forEach(n => [-3, 0, 3].forEach(x => g.tube(x, n, 1.0)));
      g.rect(1.0, 11.0, 4.2, 12.0, { layer: 'top' }); g.pump(1.8, 11.5); g.pump(3.4, 11.5);
      g.text(9.4, 8.35, 'canopy: the roof, carried on', { fs: 20, anchor: 'end' });
      g.line([[7, 16], [8.2, 16]], { sw: 2, dash: '6 5' }); g.text(8.1, 14.9, 'wing\nleans out', { fs: 18, anchor: 'end' });
      g.arrow([[-1.6, 7.7], [-1.6, 9.6], [0, 11], [0, 16.9]], null);
      g.text(-2.0, 8.0, 'way in', { fs: 21, italic: true, anchor: 'end' });
      g.dimw(-13, 7, 25.25, '20 m (66 ft), as now');
    } },
    { head: 'CEILING: SECTION THROUGH THE OFFICE', note: ['Cut front to back, looking toward the bay. Road on the left.', 'One tube left on: one soft shadow. All on: faint shadows every way.'], kind: 's', h0: 7.2, v0: -.6, v1: 6.2, draw(g) {
      g.ground(7.2, 25);
      g.solid(8.9, 3.3, 24.1, 4.05, {}); // slab, cut
      g.solid(23.78, 0, 24, 3.8); g.solid(15.9, 0, 16.1, .5);
      g.glass(15.92, .5, 16.08, 3.3, 1, { layer: 'mid' });
      for (let n = 16; n <= 23.9; n += 1.5) g.solid(n - .07, 2.95, n + .07, 3.3);   // the grid of beams, cut
      for (let n = 16.75; n < 23.8; n += 1.5) g.tubeEnd(n, 3.12);
      for (let n = 10.0; n < 15.9; n += 1.5) { g.solid(n - .07, 3.0, n + .07, 3.3); g.tubeEnd(n + .75, 3.15); }
      // stepped column beyond
      const x = 9.7; g.rect(x - .25, 0, x + .25, .35); g.rect(x - .14, .35, x + .14, 2.35); g.rect(x - .24, 2.35, x + .24, 2.55); g.rect(x - .34, 2.75, x + .34, 2.95); g.rect(x - .28, 2.95, x + .28, 3.3);
      g.text(24.8, 5.7, 'a grid of beams, a tube in every square', { fs: 21, anchor: 'end' }); g.lead(19.75, 5.35, 19.75, 3.15);
      g.text(11.5, 4.75, 'the grid carries on out', { fs: 21 }); g.lead(11.5, 4.4, 11.5, 3.3);
      g.dimv(24.6, 0, 2.95, '2.95 m', -1);
      g.text(12.4, -.35, 'canopy', { fs: 19 }); g.text(19.9, -.35, 'office', { fs: 19 });
    } },
  ],
});

// ===================================================================== 2. one long blade (DKNG poster)
const z2 = x => 2.9 + (x + 13) * .155;          // the roof rises west to east
const zc2 = (x, n) => z2(-4) + (x + 4) * .155 + (16 - n) * .3;  // the canopy also lifts toward the road
riffs.push({
  file: 'riff-2.svg', title: '2. One long blade', sub: ['One roof rises from the bay end and runs out past', 'the right corner over the pumps, as in the poster.'],
  notes: ['From him: more glass, a bay, the canopy joined, a triangle', 'on the right, a ceiling worth looking up at. The rest is PROPOSED.', 'Same footprint; the roof is new and the walls rise to 6 m at the', 'right end. The canopy and the pumps move to the right.'],
  panels: [
    { head: 'FRONT, FROM THE ROAD', kind: 'e', v0: -.6, v1: 9.3, draw(g) {
      g.ground();
      g.poly([[-13, 0], [7, 0], [7, z2(7)], [-13, z2(-13)]]);
      g.gdoorE(-11.8, -8.6, 2.6);
      g.glass(-5.8, .9, -1.0, 2.5, 4); g.glass(-.6, .02, .6, 2.25, 1); g.glass(1.0, .9, 6.8, 2.5, 5);
      // clerestory under the rising roof
      g.glass(-5.8, 2.8, 6.8, 2.8, 1);
      g.poly([[-5.8, 2.8], [6.8, 2.8], [6.8, z2(6.8) - .35], [-5.8, z2(-5.8) - .35]], { sw: 2 });
      for (let x = -4.0; x < 6.8; x += 1.8) g.line([[x, 2.8], [x, z2(x) - .35]], { sw: 2.5, layer: 'back' });
      // roof edge
      g.poly([[-13.3, z2(-13.3) - .3], [-4, z2(-4) - .3], [-4, z2(-4) + .05], [-13.3, z2(-13.3) + .05]], { layer: 'mid', sw: 3 });
      // canopy underside seen from the front, and its edge
      const tip = [9.4, zc2(9.4, 9)], rc = [9.4, zc2(9.4, 16)];
      g.poly([[-4, z2(-4) - .3], tip, rc, [7, z2(7) - .3]], { layer: 'mid', sw: 2 });
      for (let i = 1; i < 8; i++) { const t = i / 8; g.line([[-4 + 13.4 * t, z2(-4) - .3 + (tip[1] - z2(-4)) * t], [-4 + 13.4 * t, Math.min(z2(-4 + 13.4 * t) - .3, 99)]], { sw: 1, layer: 'mid' }); }
      g.poly([[-4, z2(-4) - .3], tip, [tip[0], tip[1] + .45], [-4, z2(-4) + .05]], { layer: 'mid', sw: 3 });
      g.line([[8.2, 0], [8.0, zc2(8.0, 10.2)]], { sw: 5, layer: 'mid' });
      g.pumpE(4.4); g.pumpE(6.4);
      g.text(-10.2, 4.8, 'one bay, low end', { fs: 21, bold: true }); g.lead(-10.2, 4.45, -10.2, 2.0);
      g.text(-8.6, 6.4, 'one roof line, rising', { fs: 22 }); g.lead(-6.0, 6.05, -5.0, 4.15);
      g.text(1.0, 8.0, 'tall glass under the high end', { fs: 20 }); g.lead(1.6, 7.65, 3.0, 3.9);
      g.text(9.4, -.35, 'one column', { fs: 19, anchor: 'end' });
      g.text(9.5, 9.0, 'the point', { fs: 22, bold: true, anchor: 'end' });
    } },
    { head: 'FLOOR PLAN', kind: 'p', v0: 7.6, v1: 25.4, draw(g) {
      shell(g);
      g.odoor(-11.8, -8.6, 16); g.win('h', -5.8, -1.0, 16); g.door('h', -.6, .6, 16, 1); g.win('h', 1.0, 6.8, 16); g.win('v', 16.2, 23.8, 7);
      g.wall(-6.5, 16, -6.5, 24, .2); g.door('v', 21.6, 22.5, -6.5, 1);
      g.rect(-12.85, 17, -12.3, 22.5, { layer: 'top' }); g.text(-11.2, 23.1, 'bench', { fs: 18 });
      g.light(-10.2, 18.5); g.light(-10.2, 21.5);
      [-4, -1, 2, 5].forEach(x => { g.light(x, 18.2); g.light(x, 21.0); });
      g.rect(-4.8, 19.25, -1.8, 19.75, { layer: 'top' });
      g.part(-6.4, 22.2, -2.6, 22.2); g.part(-4.5, 22.2, -4.5, 24); g.part(-2.6, 22.2, -2.6, 24);
      g.door('h', -6.1, -5.3, 24, -1); g.door('h', -3.4, -2.75, 24, -1, true); g.text(-4.5, 23.15, 'rest rooms', { fs: 17, bold: true });
      EOTM(g, -6.5, 19.5); g.text(-6.1, 20.7, 'Art', { fs: 18, anchor: 'start' });
      g.text(2.2, 19.6, 'OFFICE', { fs: 28, bold: true }); g.text(-9.8, 24.75, 'BAY', { fs: 24, bold: true });
      g.text(3.0, 23.1, 'glass end wall', { fs: 18, italic: true }); g.lead(5.0, 22.7, 6.9, 22.2);
      // canopy: a triangle off the front
      g.over([[-4, 16], [9.4, 16], [9.4, 9]]); g.col(8.0, 10.2, .3);
      g.light(5.6, 12.0);
      g.rect(3.6, 12.6, 7.2, 13.6, { layer: 'top' }); g.pump(4.4, 13.1); g.pump(6.4, 13.1);
      g.text(-7.0, 12.6, 'canopy: a long\ntriangle, lifting\nto the point', { fs: 20 }); g.lead(-4.3, 12.6, 2.0, 14.3);
      g.arrow([[0, 7.8], [0, 16.9]], null); g.text(.4, 8.4, 'way in', { fs: 21, italic: true, anchor: 'start' });
      g.dimw(-13, 7, 25.25, '20 m (66 ft), as now');
    } },
    { head: 'CEILING: LONG SECTION', note: 'Cut along the length, looking at the back wall.', kind: 's', v0: -.6, v1: 7.2, draw(g) {
      g.ground(-14.2, 9.6);
      g.poly([[-13.3, z2(-13.3)], [7.3, z2(7.3)], [7.3, z2(7.3) + .3], [-13.3, z2(-13.3) + .3]], { fill: '#000', sw: 0, layer: 'mid' });
      // boards up the slope: lines under the deck
      g.line([[-13, z2(-13) - .14], [7, z2(7) - .14]], { sw: 1.5 });
      for (let x = -12.5; x < 7; x += .5) g.line([[x, z2(x) - .14], [x, z2(x)]], { sw: 1 });
      g.solid(-13.11, 0, -12.89, z2(-13)); g.solid(-6.6, 0, -6.4, z2(-6.5));
      g.glass(6.92, 0, 7.08, z2(7), 1, { layer: 'mid' });
      [-11.2, -8.6].forEach(x => g.pendant(x, z2(x) - .14, 2.45));
      [-5, -3, -1, 1, 3, 5].forEach(x => g.pendant(x, z2(x) - .14, 2.6));
      g.line([[-6.4, 2.6], [6.9, 2.6]], { sw: 1, dash: '3 6' });
      g.text(-2.8, 6.6, 'tongue-and-groove boards run up the slope', { fs: 21 }); g.lead(-2.8, 6.25, -1.0, z2(-1) - .1);
      g.text(-.1, 1.5, 'stems get longer toward the glass:\nevery bulb hangs at one height', { fs: 20, italic: true });
      g.text(-9.9, -.35, 'bay', { fs: 19 }); g.text(-.1, -.35, 'office', { fs: 19 });
      g.dimv(-13.8, 0, z2(-13), '', 1); g.text(-13.6, z2(-13) + .7, '2.9 m', { fs: 19, anchor: 'start' }); g.dimv(8.0, 0, z2(7), '6.0 m', 1);
    } },
  ],
});

// ===================================================================== 3. folded roof and a glass prow (the angular diner)
const F3 = [[-3, 3.9], [-.5, 5.1], [2.0, 3.9], [7.9, 6.5]];
const zf3 = x => { for (let i = 0; i < F3.length - 1; i++) { const [a, za] = F3[i], [b, zb] = F3[i + 1]; if (x <= b) return za + (zb - za) * (x - a) / (b - a); } return F3[F3.length - 1][1]; };
riffs.push({
  file: 'riff-3.svg', title: '3. Folded roof and a glass prow', sub: ['A zigzag roof over a glass office runs out as the', 'canopy; the right end is a leaning wall of glass.'],
  notes: ['From him: more glass, a bay, the canopy joined, a triangle', 'on the right, a ceiling worth looking up at. The rest is PROPOSED.', 'Same footprint; the office roof is new and the glass end', 'leans out about 1 m. The canopy and pumps move to the right.'],
  panels: [
    { head: 'FRONT, FROM THE ROAD', kind: 'e', v0: -.6, v1: 8.0, draw(g) {
      g.ground();
      g.rect(-13, 0, -3, 3.9); g.rect(-13.15, 3.55, -3, 3.95, { sw: 2.5 });
      g.gdoorE(-12.4, -9.2, 3.0); g.gdoorE(-7.6, -4.4, 3.0);
      // office: glass right up to the folds
      const top = x => zf3(x) - .3;
      g.poly([[-3, 0], [7, 0], [7.85, top(7.85)], [2.0, top(2.0)], [-.5, top(-.5)], [-3, top(-3)]], { sw: 2 });
      for (const x of [-2.0, -1.0, .6, 1.4, 3.0, 4.2, 5.4, 6.6]) g.line([[x, 0], [x, top(x)]], { sw: 2.5, layer: 'back' });
      g.rect(-.6, 0, .6, 2.25, { sw: 2.5 });
      [[-2.6, 1.0], [3.4, 1.2], [5.0, 1.6]].forEach(([x, z]) => { g.line([[x, z], [x + .5, z + .5]], { sw: 1.5, layer: 'back' }); g.line([[x + .2, z], [x + .9, z + .7]], { sw: 1.5, layer: 'back' }); });
      // the folds, edge on (building and canopy share it)
      g.poly([...F3, ...F3.slice().reverse().map(([x, z]) => [x, z - .3])], { layer: 'mid', sw: 3 });
      // V columns at the valleys
      [-3, 2.0].forEach(x => { g.line([[x, 0], [x, 2.2], [x - .7, zf3(x - .7) - .3]], { sw: 5, layer: 'mid' }); g.line([[x, 2.2], [x + .7, zf3(x + .7) - .3]], { sw: 5, layer: 'mid' }); });
      g.pumpE(4.0); g.pumpE(5.6);
      g.text(-9.5, 5.0, 'two bays', { fs: 22, bold: true }); g.lead(-9.5, 4.6, -8.0, 3.0);
      g.text(-1.8, 7.3, 'folds: the roof, and the canopy', { fs: 21 }); g.lead(-.5, 6.95, -.5, 5.1);
      g.text(-5.2, 5.9, 'V columns', { fs: 20 }); g.lead(-5.2, 5.55, -3.3, 2.6);
      g.text(9.6, 7.6, 'glass prow', { fs: 22, bold: true, anchor: 'end' }); g.lead(8.4, 7.25, 7.6, 5.0);
      g.text(-1.2, -.35, 'glass from the floor to the folds', { fs: 19 });
    } },
    { head: 'FLOOR PLAN', kind: 'p', v0: 7.6, v1: 25.4, draw(g) {
      shell(g, { noEast: true });
      g.win('v', 16.1, 23.9, 7); g.line([[7.9, 16], [7.9, 24]], { sw: 2, dash: '6 5' }); g.text(9.5, 15.2, 'glass leans out to here', { fs: 17, anchor: 'end', italic: true }); g.lead(8.6, 15.55, 7.9, 17.0);
      g.odoor(-12.4, -9.2, 16); g.odoor(-7.6, -4.4, 16);
      g.wall(-3, 16, -3, 24, .2); g.door('v', 21.8, 22.7, -3, 1);
      g.win('h', -2.85, -.65, 16); g.door('h', -.6, .6, 16, 1); g.win('h', .65, 6.9, 16);
      g.lift(-10.8, 17.2, 22.2); g.text(-10.8, 22.9, 'lift', { fs: 19, bold: true });
      g.rect(-6.6, 23.2, -4.0, 23.75, { layer: 'top' }); g.text(-5.3, 22.75, 'bench', { fs: 17 });
      g.light(-8.0, 18.2); g.light(-8.0, 21.2);
      g.text(-8.0, 24.75, 'TWO BAYS', { fs: 22, bold: true });
      // fold lines (roof over) and bulbs
      [-.5, 2.0].forEach(x => g.line([[x, 9.4], [x, 24]], { sw: 1.5, dash: '3 6' }));
      [-.5, 2.0, 5.0].forEach(x => { g.light(x, 17.6); g.light(x, 20.6); });
      g.rect(-2.3, 19.3, .0, 19.85, { layer: 'top' }); g.text(-1.15, 18.8 - .2, '', {});
      EOTM(g, -3, 18.7); g.text(-2.6, 17.6, 'Art', { fs: 18, anchor: 'start' });
      g.part(2.6, 22.2, 4.6, 22.2); g.part(3.6, 22.2, 3.6, 24); g.part(2.6, 22.2, 2.6, 24); g.door('h', 2.75, 3.45, 24, -1); g.door('h', 3.75, 4.45, 24, -1, true);
      g.text(3.6, 21.6, 'rest rooms', { fs: 16, bold: true });
      g.text(3.5, 19.1, 'OFFICE', { fs: 28, bold: true });
      // canopy
      g.over([[-3, 9.4], [7.9, 9.4], [7.9, 16], [-3, 16]]); g.col(-3, 10.1); g.col(2.0, 10.1);
      g.light(-.5, 12.6); g.light(5.0, 13.6);
      g.rect(3.2, 11.4, 6.4, 12.4, { layer: 'top' }); g.pump(4.0, 11.9); g.pump(5.6, 11.9);
      g.text(-7.4, 12.0, 'the folds run on\nout as the canopy', { fs: 20 });
      g.text(-6.3, 8.45, 'way in', { fs: 21, italic: true }); g.arrow([[-4.8, 8.45], [.0, 8.45], [0, 16.9]], null);
      g.dimw(-13, 7, 25.25, '');
    } },
    { head: 'CEILING: SECTION ACROSS THE FOLDS', note: 'Cut along the length, looking at the back wall.', kind: 's', v0: -.6, v1: 7.2, draw(g) {
      g.ground(-14.2, 9.6);
      g.solid(-13.1, 3.55, -3, 3.9); g.solid(-13.11, 0, -12.89, 3.9); g.solid(-3.1, 0, -2.9, 3.9);
      g.poly([...F3, ...F3.slice().reverse().map(([x, z]) => [x, z - .25])], { fill: '#000', sw: 0, layer: 'mid' });
      g.poly([[7, 0], [7.1, 0], [7.95, zf3(7.9) - .2], [7.82, zf3(7.82) - .2]], { fill: '#fff', sw: 2, layer: 'mid' });
      g.pendant(-10.6, 3.55, 2.5); g.pendant(-6.2, 3.55, 2.5);
      g.pendant(-.5, 4.85, 2.7, 'bulb'); g.pendant(2.0, 3.65, 2.7, 'bulb'); g.pendant(5.0, zf3(5) - .25, 2.7, 'bulb');
      g.text(-4.6, 6.6, 'each face of the folds takes a different tone:', { fs: 20 });
      g.text(-4.6, 6.0, 'from below you see which way every bulb shines', { fs: 20 });
      g.text(3.7, 1.6, 'bare bulbs\non long cords', { fs: 20, italic: true });
      g.text(8.2, 2.4, 'glass\nleans\nout', { fs: 18, anchor: 'start' });
      g.text(-8.4, -.35, 'bays', { fs: 19 }); g.text(2.0, -.35, 'office', { fs: 19 });
      g.dimv(-13.8, 0, 3.9, '', 1); g.text(-13.6, 4.4, '3.9 m', { fs: 19, anchor: 'start' });
    } },
  ],
});

// ===================================================================== 4. barrel-roofed garage and a pointed canopy
const arc4 = x => { const c = -7, hw = 6, rise = 2.0; return 3.8 + rise * (1 - ((x - c) / hw) ** 2); };
const zc4 = n => 3.8 + (16 - n) / 7.8 * 3.0;
riffs.push({
  file: 'riff-4.svg', title: '4. Curved roof, pointed canopy', sub: ['A curved roof on bowstring trusses over the bays; a', 'low glass office; a triangle canopy lifting to a point.'],
  keyExtra: [[`<path d="M2,-2 Q22,-26 42,-2 Z" fill="#fff" stroke="#000" stroke-width="2"/><path d="M2,-2 L12,-14 L22,-2 L32,-14 L42,-2" fill="none" stroke="#000" stroke-width="1.2"/>`, 'bowstring truss']],
  notes: ['From him: more glass, a bay, the canopy joined, a triangle', 'on the right, a ceiling worth looking up at. The rest is PROPOSED.', 'Same footprint; the bays’ roof rises to about 5.8 m.', 'The canopy and the pumps move to the right.'],
  panels: [
    { head: 'FRONT, FROM THE ROAD', kind: 'e', v0: -.6, v1: 7.6, draw(g) {
      g.ground();
      const arcPts = []; for (let x = -13.2; x <= -.8 + 1e-6; x += .3) arcPts.push([x, arc4(x) + .25]);
      g.poly([[-13, 0], [-1, 0], [-1, 3.8], ...arcPts.slice().reverse().map(([x, z]) => [Math.min(Math.max(x, -13), -1), z - .25]), [-13, 3.8]]);
      g.line(arcPts.map(([x, z]) => [x, z]), { sw: 3, layer: 'mid' });
      // fan window in the curve
      const fan = []; for (let a = 0; a <= 180; a += 10) { const r = a * Math.PI / 180; fan.push([-7 + 3.2 * Math.cos(r), 4.0 + 1.3 * Math.sin(r)]); }
      g.poly(fan, { sw: 2.5 }); [30, 60, 90, 120, 150].forEach(a => { const r = a * Math.PI / 180; g.line([[-7, 4.0], [-7 + 3.2 * Math.cos(r), 4.0 + 1.3 * Math.sin(r)]], { sw: 2, layer: 'back' }); });
      g.gdoorE(-12.0, -8.8, 3.0); g.gdoorE(-5.2, -2.0, 3.0);
      // low office
      g.rect(-1, 0, 7, 3.8); g.rect(-1.1, 3.4, 7.15, 3.8, { sw: 2.5 });
      g.glass(-.6, .5, 1.6, 3.0, 2); g.glass(2.0, .02, 3.2, 2.3, 1); g.glass(3.6, .5, 6.8, 3.0, 3);
      // canopy: underside triangle and its edges
      const ap = [9.3, zc4(8.2)];
      g.poly([[-1, 3.4], [7, 3.4], ap], { layer: 'mid', sw: 2 });
      for (let i = 1; i < 6; i++) { const t = i / 6; g.line([[-1 + 8 * t, 3.4], [-1 + 10.3 * t, 3.4 + (ap[1] - 3.4) * t]], { sw: 1, layer: 'mid' }); }
      g.poly([[-1, 3.4], ap, [ap[0], ap[1] + .3], [-1, 3.65]], { layer: 'mid', sw: 3 });
      g.line([[4.0, 0], [7.8, zc4(10.0) - .1]], { sw: 5, layer: 'mid' });
      g.pumpE(5.4 + .0); g.pumpE(6.8);
      g.text(-7, 7.0, 'curved roof, fan window', { fs: 21 }); g.lead(-7, 6.65, -7, 5.0);
      g.text(-7, -.35, 'two bays', { fs: 19, bold: true });
      g.text(.5, 6.6, 'low glass office', { fs: 20 }); g.lead(.5, 6.25, 1.0, 2.5);
      g.text(9.5, 7.3, 'pointed canopy', { fs: 22, bold: true, anchor: 'end' }); g.lead(8.0, 6.95, 8.6, 5.9);
      g.text(9.5, -.35, 'one leaning column', { fs: 19, anchor: 'end' });
    } },
    { head: 'FLOOR PLAN', kind: 'p', v0: 7.2, v1: 25.4, draw(g) {
      shell(g);
      g.odoor(-12.0, -8.8, 16); g.odoor(-5.2, -2.0, 16);
      g.wall(-1, 16, -1, 24, .2); g.door('v', 21.8, 22.7, -1, 1);
      g.win('h', -.6, 1.6, 16); g.door('h', 2.0, 3.0, 16, 1); g.win('h', 3.4, 6.8, 16); g.win('v', 16.2, 20.4, 7);
      [18.6, 21.2].forEach(n => g.line([[-13, n], [-1, n]], { sw: 1.5, dash: '3 6' }));
      g.text(-7, 19.9, 'trusses span\nside to side', { fs: 18, italic: true });
      g.lift(-10.4, 17.2, 22.2); g.text(-10.4, 22.9, 'lift', { fs: 19, bold: true });
      [-8.6, -5.4, -2.4].forEach(x => { g.light(x, 17.3); g.light(x, 22.6); });
      g.text(-7, 24.75, 'TWO BAYS', { fs: 22, bold: true });
      g.rect(.0, 19.4, 2.6, 19.95, { layer: 'top' });
      EOTM(g, -1, 18.2); g.text(-.6, 17.1, 'Art', { fs: 18, anchor: 'start' });
      g.light(3.4, 18.0);
      g.part(.0, 22.2, 4.0, 22.2); g.part(2.0, 22.2, 2.0, 24); g.part(4.0, 22.2, 4.0, 24); g.door('h', .3, 1.1, 24, -1); g.door('h', 2.3, 3.1, 24, -1, true);
      g.text(2.0, 23.15, 'rest rooms', { fs: 17, bold: true }); g.text(4.6, 20.2, 'OFFICE', { fs: 26, bold: true });
      // the pointed canopy
      g.over([[-1, 16], [7, 16], [9.3, 8.2]]); g.col(7.8, 10.0, .3); g.col(4.0, 10.0, .3); g.line([[4.0, 10], [7.8, 10]], { sw: 2 });
      g.text(5.9, 9.35, 'leaning column', { fs: 18 });
      g.light(6.6, 11.3);
      g.rect(4.6, 12.4, 7.4, 13.2, { layer: 'top' }); g.pump(5.4, 12.8); g.pump(6.8, 12.8);
      g.text(-4.4, 12.4, 'canopy: a triangle\nfrom the office front,\nlifting to its point', { fs: 20 });
      g.arrow([[2.5, 7.6], [2.5, 16.9]], null); g.text(2.1, 8.0 + .1, 'way in', { fs: 21, italic: true, anchor: 'end' });
      g.dimw(-13, 7, 25.25, '');
    } },
    { head: 'CEILING: SECTION THROUGH THE BAYS', note: 'Cut along the length, looking at the back wall.', kind: 's', v0: -.6, v1: 6.8, draw(g) {
      g.ground(-14.2, 9.6);
      const top = []; for (let x = -13; x <= -1 + 1e-6; x += .25) top.push([x, arc4(x)]);
      g.poly([...top, ...top.slice().reverse().map(([x, z]) => [x, z + .22])], { fill: '#000', sw: 0, layer: 'mid' });
      g.line([[-13, 3.8], [-1, 3.8]], { sw: 3.5, layer: 'mid' });
      for (let i = 0; i < 12; i++) { const a = -13 + i, b = a + 1; g.line([[a, i % 2 ? arc4(a) : 3.8], [b, i % 2 ? 3.8 : arc4(b)]], { sw: 1.5 }); g.line([[a, 3.8], [a, arc4(a)]], { sw: 1 }); }
      g.solid(-13.11, 0, -12.89, 3.8); g.solid(-1.1, 0, -.9, 3.8);
      g.solid(-1, 3.4, 7.1, 3.75); g.glass(6.92, 0, 7.08, 3.4, 1, { layer: 'mid' }); g.line([[-.9, 3.0], [6.9, 3.0]], { sw: 1.5 });
      [-10.4, -8.6, -5.4, -2.4].slice(1).forEach(x => g.pendant(x, 3.8, 2.9, 'reflector'));
      g.pendant(3.4, 3.0, 2.6);
      g.text(3.4, 6.0, 'bowstring trusses:\na curved top, a straight tie', { fs: 20 });
      g.text(-7, 1.8, 'reflectors on chains:\nhard light, sharp shadows', { fs: 20, italic: true });
      g.text(3.0, 4.3, 'office: low and flat', { fs: 19 });
      g.text(-7, -.35, 'bays', { fs: 19 }); g.text(3.0, -.35, 'office', { fs: 19 });
      g.dimv(-13.8, 0, arc4(-7), '', 1); g.text(-13.6, 6.3, '5.8 m', { fs: 19, anchor: 'start' });
    } },
  ],
});

if (require.main === module) for (const r of riffs) console.log(picture(r));
module.exports = { picture, setScale: (s, x0) => { S = s; X0 = x0; } };
