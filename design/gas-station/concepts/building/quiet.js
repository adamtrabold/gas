// Round two: three quiet riffs on the standing box. One gesture each; everything else ordinary and as it stands
// (sketches/place/core/plan.js, elements/building.js, elements/canopy.js). Uses the drawing kit in riffs.js.
// Bigger scale than round one (34 px a metre) so the front view gets more room. Run: node quiet.js && node render.js
const { picture, setScale } = require('./riffs.js');
setScale(34, -13.6);

// ---- what stands, shared by all three
const CX0 = -11.6, CX1 = -2.2, CN0 = 8.4;       // the canopy, where it is
const POSTS = [[CX0 + .5, CN0 + .4], [CX1 - .5, CN0 + .4]];
const LAMPS = [[-9.4, 'dead'], [-6.8, 'on'], [-4.2, 'gone']];
const GD = [-10.52, -6.68];                       // the painted garage door, made real
const NOTE = ['From him: more glass, a bay, the canopy joined, a ceiling with', 'more character. Everything else PROPOSED. Pumps and canopy stay put.'];

function frontBase(g, o = {}) {
  g.ground();
  g.rect(-13, 0, 7, 3.8);
  [[3.3, .22], [2.88, .13]].forEach(([z, h]) => g.rect(-13, z - h / 2, 7, z + h / 2, { sw: 1.2 }));  // the two painted stripes, as now
  g.gdoorE(GD[0], GD[1], 3.0);
  const W = o.win || { w: [-4.8, -1.0], e: [1.0, 6.6], sill: .75, head: 2.6 };
  g.glass(W.w[0], W.sill, W.w[1], W.head, o.panesW || 2); g.glass(-.6, .02, .6, 2.25, 1);
  if (W.transom) g.glass(-.6, 2.25, .6, W.head, 1);
  g.glass(W.e[0], W.sill, W.e[1], W.head, o.panesE || 3);
  g.rect(4.2, .3, 6.0, .45, { layer: 'top', sw: 2 }); g.line([[4.4, 0], [4.4, .3]], { layer: 'top' }); g.line([[5.8, 0], [5.8, .3]], { layer: 'top' });  // the bench
}
function canopyFront(g, o = {}) {
  const top = o.flush ? 4.05 : 4.36, und = o.flush ? 3.45 : 3.9;
  if (o.flush) { // one band, building and canopy alike (Richfield)
    g.rect(-13.15, und, 7.15, top, { layer: 'mid', sw: 3 }); g.line([[-13.15, und + .2], [7.15, und + .2]], { sw: 1.5, layer: 'mid' }); g.line([[-13.15, und + .4], [7.15, und + .4]], { sw: 1.5, layer: 'mid' });
  } else g.rect(CX0, und, CX1, top, { layer: 'mid', sw: 3 });
  POSTS.forEach(([x]) => {
    if (o.rings) { g.rect(x - .09, 0, x + .09, und, { layer: 'top', sw: 2 }); [und - .55, und - .35].forEach(z => g.rect(x - .2, z - .06, x + .2, z + .06, { layer: 'top', sw: 2 })); }
    else g.rect(x - .055, 0, x + .055, und, { layer: 'top', sw: 2 });
  });
  LAMPS.forEach(([x, st]) => { if (st === 'gone') { g.line([[x, und], [x, und - .17]], { sw: 1.5, layer: 'top' }); return; } g.pendant(x, und, und - .4); });
  g.pumpE(-8.4); g.pumpE(-5.2);
}
function planBase(g, o = {}) {
  [[-13, 4.6], [6.4, 7]].forEach(([a, b]) => g.wall(a, 24, b, 24));
  g.wall(-13, 16, 7, 16); g.wall(-13, 16, -13, 24); g.wall(7, 16, 7, 24);
  g.text(5.5, 24.7, 'aisle opening, as now', { fs: 19, italic: true });
  g.odoor(GD[0], GD[1], 16);
  const W = o.win || { w: [-4.8, -1.0], e: [1.0, 6.6] };
  g.win('h', W.w[0], W.w[1], 16); g.door('h', -.6, .6, 16, 1); g.win('h', W.e[0], W.e[1], 16);
  if (o.corner) g.win('v', 16.1, o.corner, 7);
  g.wall(-5.2, 16, -5.2, 24, .2); g.door('v', 21.9, 22.8, -5.2, 1);
  g.lift(-8.6, 17.4, 22.4); g.text(-8.6, 23.1, 'lift', { fs: 20, bold: true });
  g.rect(-12.85, 17.2, -12.35, 22.4, { layer: 'top' }); g.text(-11.4, 16.8, 'bench', { fs: 17 });
  g.text(-9.0, 24.7, 'BAY', { fs: 24, bold: true });
  g.part(-5.1, 22.2, -1.0, 22.2); g.part(-3.05, 22.2, -3.05, 24); g.part(-1.0, 22.2, -1.0, 24);
  g.door('h', -4.7, -3.9, 24, -1); g.door('h', -2.3, -1.5, 24, -1, true); g.text(-3.05, 23.15, 'rest rooms', { fs: 17, bold: true });
  g.solid(-5.06, 19.0, -4.94, 20.0, { layer: 'top' }); g.text(-4.7, 19.5, 'Art', { fs: 18, anchor: 'start' });
  g.rect(-2.6, 18.0, .4, 18.55, { layer: 'top' }); g.text(-1.1, 17.4, 'counter', { fs: 17 });
  g.text(3.6, 21.3, 'OFFICE', { fs: 28, bold: true });
  // canopy, pumps, lamps: where they are
  g.over([[CX0, CN0], [CX1, CN0], [CX1, 16], [CX0, 16]]); POSTS.forEach(([x, n]) => g.col(x, n, .3));
  g.rect(-9.9, 10.75, -3.7, 12.25, { layer: 'top' }); g.pump(-8.4, 11.5); g.pump(-5.2, 11.5);
  g.light(-6.8, 13.3);
  g.text(-6.9, 14.75, o.canopyLabel || 'canopy, where it is', { fs: 20 });
  g.rect(4.2, 15.0, 6.0, 15.5, { layer: 'top' }); g.text(5.1, 14.45, 'bench', { fs: 18 });
  g.arrow([[0, 8.6], [0, 16.9]], null); g.text(.4, 9.1, 'way in', { fs: 21, italic: true, anchor: 'start' });
  g.dimw(-13, 7, 25.3, '20 m (66 ft), as now');
}

const quiet = [];

// ============ 1. bigger windows: the glass carries it
quiet.push({
  file: 'quiet-1.svg', title: '1. Bigger windows', sub: ['The box as it stands. The office windows grow and', 'turn the corner. Bare joists overhead.'],
  notes: [...NOTE, 'No triangle.'],
  panels: [
    { head: 'FRONT, FROM THE ROAD', kind: 'e', h0: -13.6, v0: -.7, v1: 6.4, draw(g) {
      const win = { w: [-4.9, -.9], e: [.9, 7.0], sill: .6, head: 2.85, transom: true };
      frontBase(g, { win, panesW: 3, panesE: 4 });
      canopyFront(g);
      g.text(3.95, 5.4, 'office windows, bigger,', { fs: 22, bold: true }); g.text(3.95, 4.75, 'and round the corner', { fs: 22, bold: true }); g.lead(3.95, 4.4, 3.95, 2.4);
      g.text(-8.6, 5.6, 'canopy rests on the front wall, as now', { fs: 20 }); g.lead(-8.6, 5.25, -8.6, 4.36);
      g.text(-12.0, -.4, 'bay door, real now', { fs: 19, anchor: 'start' });
      g.dimv(7.35, 0, 3.8, '3.8 m', 1);
    } },
    { head: 'FLOOR PLAN', kind: 'p', h0: -13.6, v0: 7.4, v1: 25.6, draw(g) {
      planBase(g, { win: { w: [-4.9, -.9], e: [.9, 7.0] }, corner: 20.4 });
      [[-3.4, 20.6], [-.2, 20.6], [2.6, 18.6], [5.6, 18.6]].forEach(([x, n]) => g.light(x, n));
      g.light(-10.6, 20); g.light(-6.6, 20);
      g.line([[-5.2, 20], [7, 20]], { sw: 1.5, dash: '3 6' }); g.text(6.8, 19.45, 'beam over', { fs: 16, italic: true, anchor: 'end' });
    } },
    { head: 'CEILING: CUT THROUGH THE OFFICE', note: ['Front to back, looking toward the bay. Road on the left.'], kind: 's', h0: 13.4, v0: -.7, v1: 5.2, draw(g) {
      g.ground(13.4, 25.0);
      g.solid(15.9, 3.8, 24.1, 4.05); g.solid(23.78, 0, 24, 3.8); g.solid(15.9, 0, 16.1, .6); g.solid(15.9, 2.85, 16.1, 3.8);
      g.glass(15.94, .6, 16.06, 2.85, 1, { layer: 'mid' });
      g.rect(16.1, 3.5, 19.9, 3.8, { sw: 1.5 }); g.rect(20.1, 3.5, 23.78, 3.8, { sw: 1.5 });  // joists beyond, seen side on
      g.solid(19.85, 3.3, 20.15, 3.8);                                                       // the beam, cut
      [17.4, 18.6, 21.4, 22.6].forEach((n, i) => g.pendant(n, 3.5, i % 2 ? 2.7 : 2.9, 'bulb'));
      g.text(15.0, 4.6, 'joists left bare, bulbs on cords between them', { fs: 20, anchor: 'start' }); g.lead(18.0, 4.3, 18.0, 3.65);
      g.text(20.0, 1.5, 'each bulb lights a stripe of ceiling;', { fs: 19, italic: true }); g.text(20.0, .95, 'the joists throw bars of shadow', { fs: 19, italic: true });
      g.text(14.6, -.4, 'road side', { fs: 18 }); g.text(20.0, -.4, 'office', { fs: 18 });
      g.dimv(24.6, 0, 3.5, '3.5 m', -1);
    } },
  ],
});

// ============ 2. the roof carried on: the joint carries it
quiet.push({
  file: 'quiet-2.svg', title: '2. Roof carried on', sub: ['The canopy becomes the roof carried on: one edge', 'band end to end, as on the Richfield.'],
  notes: [...NOTE, 'No triangle.'],
  panels: [
    { head: 'FRONT, FROM THE ROAD', kind: 'e', h0: -13.6, v0: -.7, v1: 6.4, draw(g) {
      frontBase(g, { win: { w: [-4.8, -1.0], e: [1.6, 6.6], sill: .75, head: 2.6 }, panesW: 2, panesE: 3 });
      canopyFront(g, { flush: true, rings: true });
      g.text(-3.0, 5.6, 'one roof edge: building and canopy', { fs: 22, bold: true }); g.lead(-3.0, 5.25, -3.0, 4.05);
      g.text(-12.9, 4.75 + .15, 'posts with rings', { fs: 19, anchor: 'start' }); g.lead(-11.6, 4.6, -11.2, 3.0);
      g.text(4.1, 3.05, 'windows a little bigger', { fs: 19 });
      g.text(-12.0, -.4, 'bay door, real now', { fs: 19, anchor: 'start' });
      g.dimv(7.35, 0, 3.8, '3.8 m', 1);
    } },
    { head: 'FLOOR PLAN', kind: 'p', h0: -13.6, v0: 7.4, v1: 25.6, draw(g) {
      planBase(g, { win: { w: [-4.8, -1.0], e: [1.6, 6.6] }, canopyLabel: 'canopy: the roof, carried on' });
      [-3.0, .5, 4.0].forEach(x => { g.light(x, 18.0 + (x > 0 ? 0 : 2.6)); });
      g.light(-10.6, 19.5); g.light(-6.6, 19.5);
    } },
    { head: 'CEILING: CUT THROUGH THE BAY AND CANOPY', note: ['Front to back, looking toward the office. Road on the left.'], kind: 's', h0: 7.0, v0: -.7, v1: 5.2, draw(g) {
      g.ground(7.0, 25.2);
      g.solid(8.25, 3.8, 24.1, 4.05); g.solid(8.25, 3.45, 8.4, 4.05);
      g.solid(23.78, 0, 24, 3.8); g.solid(15.9, 3.0, 16.1, 3.8);
      // open-web steel joists beyond, one structure inside and out
      const bj = (a, b) => { g.line([[a, 3.8], [b, 3.8]], { sw: 1.5 }); g.line([[a, 3.45], [b, 3.45]], { sw: 2 }); const pts = []; for (let n = a, i = 0; n <= b + 1e-6; n += .45, i++) pts.push([n, i % 2 ? 3.45 : 3.8]); g.line(pts, { sw: 1.2 }); };
      bj(8.5, 15.9); bj(16.1, 23.7);
      [8.8].forEach(n => { g.rect(n - .09, 0, n + .09, 3.45, { sw: 2 }); [2.9, 3.1].forEach(z => g.rect(n - .2, z - .06, n + .2, z + .06, { sw: 2, layer: 'top' })); });
      g.pendant(12.0, 3.45, 3.0); g.pendant(18.5, 3.45, 2.9); g.pendant(21.5, 3.45, 2.9);
      g.text(16.0, 4.65, 'the same open steel joists inside and out', { fs: 20 }); g.lead(19.6, 4.35, 19.6, 3.6);
      g.text(19.9, 1.3, 'enamel shades: the webs throw', { fs: 19, italic: true }); g.text(19.9, .75, 'a zigzag of shadow on the roof', { fs: 19, italic: true });
      g.text(12.0, -.4, 'canopy', { fs: 18 }); g.text(19.9, -.4, 'bay', { fs: 18 }); g.text(16.0, 2.6, 'bay\ndoor', { fs: 16, anchor: 'start' });
    } },
  ],
});

// ============ 3. a small raised corner on the right: the triangle carries it
const zr = x => x <= 1.4 ? 3.8 : 3.8 + (x - 1.4) / 5.6 * 1.4;
quiet.push({
  file: 'quiet-3.svg', title: '3. Raised corner', sub: ['One small move: over the right end of the office the', 'roof tips up into a triangle, glazed underneath.'],
  notes: [...NOTE, 'The corner rises to 5.2 m; the rest stays 3.8 m.'],
  panels: [
    { head: 'FRONT, FROM THE ROAD', kind: 'e', h0: -13.6, v0: -.7, v1: 6.4, draw(g) {
      frontBase(g, { win: { w: [-4.8, -1.0], e: [1.6, 6.6], sill: .75, head: 2.6 }, panesW: 2, panesE: 3 });
      g.poly([[1.4, 3.8], [7, 3.8], [7, zr(7)]], { sw: 2 });
      for (const x of [3.3, 5.2]) g.line([[x, 3.8], [x, zr(x)]], { sw: 2.5, layer: 'back' });
      g.line([[5.6, 3.95], [5.95, 4.3]], { sw: 1.5, layer: 'back' }); g.line([[6.0, 3.95], [6.5, 4.45]], { sw: 1.5, layer: 'back' });
      g.poly([[1.2, zr(1.2)], [7.25, zr(7.25)], [7.25, zr(7.25) + .25], [1.2, zr(1.2) + .25]], { layer: 'mid', sw: 3 });
      canopyFront(g);
      g.text(4.2, 6.15, 'the one move: a raised corner', { fs: 22, bold: true }); g.lead(4.2, 5.8, 5.2, 4.5);
      g.text(-8.6, 5.6, 'canopy rests on the front wall, as now', { fs: 20 }); g.lead(-8.6, 5.25, -8.6, 4.36);
      g.text(-12.0, -.4, 'bay door, real now', { fs: 19, anchor: 'start' });
      g.dimv(7.6, 0, zr(7) + .25, '5.2 m', -1);
    } },
    { head: 'FLOOR PLAN', kind: 'p', h0: -13.6, v0: 7.4, v1: 25.6, draw(g) {
      planBase(g, { win: { w: [-4.8, -1.0], e: [1.6, 6.6] } });
      g.over([[1.4, 16], [7, 16], [7, 24], [1.4, 24]], { dash: '4 6' }); g.text(4.2, 23.0, 'roof raised over here', { fs: 17, italic: true });
      g.light(-3.0, 20.4); g.light(-.6, 18.4); g.light(5.6, 19.6);
      g.light(-10.6, 19.5); g.light(-6.6, 19.5);
    } },
    { head: 'CEILING: CUT ALONG THE OFFICE', note: ['End to end, looking at the back wall.'], kind: 's', h0: -6.4, v0: -.7, v1: 6.0, draw(g) {
      g.ground(-6.4, 7.9);
      g.solid(-5.3, 3.8, 1.4, 4.05); g.poly([[1.4, 3.8], [7.2, zr(7.2)], [7.2, zr(7.2) + .25], [1.4, 4.05]], { fill: '#000', sw: 0, layer: 'mid' });
      g.solid(-5.3, 0, -5.1, 3.8); g.solid(6.9, 0, 7.1, zr(7));
      g.line([[-5.1, 3.55], [1.4, 3.55]], { sw: 1.5 });                    // plain flat ceiling
      for (let x = 1.8; x < 7; x += .6) g.line([[x, zr(x) - .25], [x, zr(x)]], { sw: 1.2 });   // rafters, bare, under the raised part
      g.line([[1.4, 3.55], [7, zr(7) - .25]], { sw: 1.5 });
      g.pendant(-3.0, 3.55, 2.8, 'bulb'); g.pendant(-.6, 3.55, 2.8, 'bulb'); g.pendant(5.6, zr(5.6) - .25, 2.6);
      g.text(-2.0, 5.0, 'flat and plain, then it lifts', { fs: 20 });
      g.text(5.0, 5.75, 'bare rafters, one long light', { fs: 20, anchor: 'middle' }); g.lead(4.2, 5.4, 4.2, zr(4.2) - .1);
      g.text(-1.8, 1.4, 'the one high light reaches', { fs: 19, italic: true }); g.text(-1.8, .85, 'furthest: the longest shadows', { fs: 19, italic: true });
      g.text(-4.1, -.4, 'bay wall', { fs: 18 }); g.text(6.5, -.4, 'end wall', { fs: 18, anchor: 'end' });
    } },
  ],
});

for (const r of quiet) console.log(picture(r));
