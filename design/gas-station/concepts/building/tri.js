// Round three: quiet riff 2 ("roof carried on") with its proportions corrected (base.svg), and four solid Googie
// triangles on its right end (tri-1..4.svg). Uses the drawing kit in riffs.js. Run: node tri.js && node render.js
const { picture, setScale } = require('./riffs.js');
setScale(33, -11.8);

// ---------------------------------------------------------------- the corrected building (metres; x east, n north, z up)
const B = { x0: -11, x1: 7, n0: 16, n1: 24 };    // 18 m x 8 m: the west end comes in 2 m
const ZB = 3.5, ZT = 4.4;                         // the roof edge band, 0.9 m deep, from 3.5 to 4.4
const HEAD = 3.0, TRANS = 2.25, SILL = .6;        // one head line for doors and windows; the transom bar lines up with the door head
const BAYS = [[-10.1, -7.1], [-6.5, -3.5]];       // two bays, 3 m x 3 m doors
const PART = -2.6;                                // bays | office
const OFF = { w: [-2.2, -.65], d: [-.6, .6], e: [.65, 6.6] };   // office front: glass, door, glass
const C = { x0: -2.0, x1: 7.0, n0: 9.0 };         // the canopy: as wide as the office, 7 m deep, the roof carried on
const POSTS = [[-1.3, 9.7], [6.3, 9.7]], PR = .16;
const PUMPS = [2.0, 3.8], ISL = [1.2, 4.6, 11.6, 12.4];
const LAMPS = [[.4, 'dead'], [2.9, 'on'], [5.4, 'gone']], LN = 13.6;

// ---- front view
function front(g, tri) {
  g.ground();
  if (tri && tri.behind) tri.front(g);
  g.rect(B.x0, 0, B.x1, ZB);
  BAYS.forEach(([a, b]) => g.gdoorE(a, b, HEAD));
  g.glass(OFF.w[0], SILL, OFF.w[1], TRANS, 1); g.glass(OFF.w[0], TRANS, OFF.w[1], HEAD, 1);
  g.glass(OFF.d[0], .02, OFF.d[1], TRANS, 1); g.glass(OFF.d[0], TRANS, OFF.d[1], HEAD, 1);
  g.glass(OFF.e[0], SILL, OFF.e[1], TRANS, 5); g.glass(OFF.e[0], TRANS, OFF.e[1], HEAD, 5);
  g.line([[B.x0, HEAD], [B.x1, HEAD]], { sw: 1, dash: '2 5', layer: 'back' });
  // the roof edge, one band over building and canopy, two stripes in it
  g.rect(B.x0 - .15, ZB, B.x1 + .15, ZT, { layer: 'mid', sw: 3 });
  [ZB + .3, ZB + .55].forEach(z => g.line([[B.x0 - .15, z], [B.x1 + .15, z]], { sw: 1.5, layer: 'mid' }));
  POSTS.forEach(([x]) => { if (!(tri && tri.noPost && x > 0)) post(g, x); });
  LAMPS.forEach(([x, st]) => { if (st === 'gone') { g.line([[x, ZB], [x, ZB - .17]], { sw: 1.5, layer: 'top' }); return; } g.pendant(x, ZB, ZB - .45); });
  PUMPS.forEach(x => g.pumpE(x));
  if (tri && !tri.behind) tri.front(g);
}
function post(g, x) {
  g.rect(x - .28, 0, x + .28, .3, { layer: 'top', sw: 2 });
  g.rect(x - PR, .3, x + PR, ZB, { layer: 'top', sw: 2.5 });
  [[2.75, .26], [3.05, .3], [3.3, .26]].forEach(([z, w]) => g.rect(x - w, z - .07, x + w, z + .07, { layer: 'top', sw: 2 }));
}
// ---- three-quarter sketch: an oblique view from the front right. d = n - 16 (positive = behind the front)
const OBL = (x, n, z) => [x + (n - 16) * .55, z + (n - 16) * .12];
function threeQuarter(g, tri) {
  const P = (x, n, z) => OBL(x, n, z), face = (pts, o = {}) => g.poly(pts.map(p => P(...p)), { sw: 2, ...o, layer: o.layer || 'top' });
  const ln = (pts, o = {}) => g.line(pts.map(p => P(...p)), { sw: 1.5, ...o });
  if (tri && tri.behind3) tri.three(g, P, face, ln);
  // building
  face([[B.x0, B.n1, ZT], [B.x1, B.n1, ZT], [B.x1, B.n0, ZT], [B.x0, B.n0, ZT]]);
  face([[B.x1, B.n0, 0], [B.x1, B.n1, 0], [B.x1, B.n1, ZT], [B.x1, B.n0, ZT]]);
  ln([[B.x1, B.n0, ZB], [B.x1, B.n1, ZB]]);
  face([[B.x0, B.n0, 0], [B.x1, B.n0, 0], [B.x1, B.n0, ZT], [B.x0, B.n0, ZT]]);
  ln([[B.x0, B.n0, ZB], [B.x1, B.n0, ZB]]);
  BAYS.forEach(([a, b]) => face([[a, 16, 0], [b, 16, 0], [b, 16, HEAD], [a, 16, HEAD]], { sw: 1.5 }));
  face([[OFF.w[0], 16, SILL], [OFF.e[1], 16, SILL], [OFF.e[1], 16, HEAD], [OFF.w[0], 16, HEAD]], { sw: 1.5 });
  face([[B.x1, 17, SILL], [B.x1, 20, SILL], [B.x1, 20, HEAD], [B.x1, 17, HEAD]], { sw: 1.5 });
  // canopy: its underside is hidden; top, front band, right band
  face([[C.x0, C.n0, ZT], [C.x1, C.n0, ZT], [C.x1, 16, ZT], [C.x0, 16, ZT]]);
  face([[C.x1, C.n0, ZB], [C.x1, 16, ZB], [C.x1, 16, ZT], [C.x1, C.n0, ZT]]);
  face([[C.x0, C.n0, ZB], [C.x1, C.n0, ZB], [C.x1, C.n0, ZT], [C.x0, C.n0, ZT]]);
  POSTS.forEach(([x, n]) => { if (!(tri && tri.noPost && x > 0)) ln([[x, n, 0], [x, n, ZB]], { sw: 3.5 }); });
  PUMPS.forEach(x => face([[x - .3, 12, 0], [x + .3, 12, 0], [x + .3, 12, 1.55], [x - .3, 12, 1.55]], { sw: 1.5 }));
  if (tri && !tri.behind3) tri.three(g, P, face, ln);
}
// ---- plan
function plan(g) {
  [[B.x0, 4.6], [6.4, B.x1]].forEach(([a, b]) => g.wall(a, 24, b, 24));
  g.wall(B.x0, 16, B.x1, 16); g.wall(B.x0, 16, B.x0, 24); g.wall(B.x1, 16, B.x1, 24);
  BAYS.forEach(([a, b]) => g.odoor(a, b, 16));
  g.win('h', OFF.w[0], OFF.w[1], 16); g.door('h', OFF.d[0], OFF.d[1], 16, 1); g.win('h', OFF.e[0], OFF.e[1], 16); g.win('v', 17, 20, B.x1);
  g.wall(PART, 16, PART, 24, .2); g.door('v', 21.9, 22.8, PART, 1);
  g.lift(-8.6, 17.4, 22.4);
  g.text(-6.8, 24.75, 'TWO BAYS', { fs: 20, bold: true });
  g.part(-2.5, 22.2, 1.6, 22.2); g.part(-.45, 22.2, -.45, 24); g.part(1.6, 22.2, 1.6, 24);
  g.door('h', -2.1, -1.3, 24, -1); g.door('h', .4, 1.2, 24, -1, true);
  g.solid(-2.56, 19.0, -2.44, 20.0, { layer: 'top' });
  g.text(3.3, 19.9, 'OFFICE', { fs: 22, bold: true });
  g.over([[C.x0, C.n0], [C.x1, C.n0], [C.x1, 16], [C.x0, 16]]); POSTS.forEach(([x, n]) => g.col(x, n, .34));
  g.rect(ISL[0], ISL[2], ISL[1], ISL[3], { layer: 'top' }); PUMPS.forEach(x => g.pump(x, 12));
  g.light(2.9, LN);
  g.arrow([[-1.0, 8.2], [-.2, 11], [0, 16.9]], null);
  g.dimw(B.x0, B.x1, 25.6, '18 m (59 ft)');
}
// ---- ceiling cut through the office and canopy, front to back
function ceiling(g) {
  g.ground(8.0, 25.2);
  g.solid(9.0, ZB, 24.1, ZT); g.solid(23.78, 0, 24, ZB); g.solid(15.9, HEAD, 16.1, ZB); g.solid(15.9, 0, 16.1, SILL);
  g.glass(15.94, SILL, 16.06, HEAD, 1, { layer: 'mid' });
  const bj = (a, b) => { g.line([[a, ZB - .4], [b, ZB - .4]], { sw: 2 }); const pts = []; for (let n = a, i = 0; n <= b + 1e-6; n += .45, i++) pts.push([n, i % 2 ? ZB - .4 : ZB]); g.line(pts, { sw: 1.2 }); };
  bj(9.2, 15.9); bj(16.1, 23.7);
  g.rect(9.7 - PR, 0, 9.7 + PR, ZB - .4, { sw: 2 });
  g.pendant(13.6, ZB - .4, 2.6); g.pendant(18.6, ZB - .4, 2.6); g.pendant(21.6, ZB - .4, 2.6);
  g.text(8.0, 4.95, 'the same open steel joists inside and out', { fs: 20, anchor: 'start' });
  g.text(12.3, -.45, 'canopy', { fs: 18 }); g.text(19.9, -.45, 'office', { fs: 18 });
}
// ---- side view from the right (road on the left)
function side(g) {
  g.ground(8.0, 25.2);
  g.rect(16, 0, 24, ZB);
  g.glass(17, SILL, 20, TRANS, 2); g.glass(17, TRANS, 20, HEAD, 2);
  g.rect(C.n0 - .0, ZB, 24.15, ZT, { layer: 'mid', sw: 3 }); [ZB + .3, ZB + .55].forEach(z => g.line([[C.n0, z], [24.15, z]], { sw: 1.5, layer: 'mid' }));
  post(g, 9.7);
  g.pumpE(12.0);
  g.pendant(LN, ZB, ZB - .45);
  g.dimv(24.7, 0, ZT, '4.4 m', 1);
  g.dimw(C.n0, 16, 5.0, 'canopy 7 m'); g.dimw(16, 24, 5.0, 'building 8 m');
  g.text(8.6, -.45, 'road side', { fs: 18, anchor: 'start' });
}

const NOTE = ['From him: like number two; a canopy joined; more glass; a bay;', 'a Googie triangle, solid. Everything else PROPOSED.'];
const pics = [];

pics.push({
  file: 'base.svg', title: 'Number two, set right', sub: ['The canopy and roof as one, now over the office;', 'one head line; a deeper roof edge; stout posts.'],
  barS: 33, scaleNote: false,
  notes: ['Scale bar: front and side. Plan and ceiling cut at half.', ...NOTE, 'Changes: 2 m shorter, 0.6 m taller; canopy and pumps', 'move over to the office, at the right end.'],
  panels: [
    { head: 'FRONT, FROM THE ROAD', kind: 'e', v0: -.7, v1: 6.0, draw(g) {
      front(g);
      g.text(-4.5, 5.4, 'one roof edge, 0.9 m deep, building and canopy', { fs: 20 }); g.lead(-4.5, 5.05, -4.5, ZT);
      g.text(-6.8, -.45, 'two bays, doors 3 m by 3 m', { fs: 18 });
      g.text(3.0, -.45, 'every head at 3 m', { fs: 18 });
    } },
    { head: 'SIDE, FROM THE RIGHT', kind: 's', h0: 7.4, v0: -.7, v1: 5.6, draw: side },
    { head: 'FLOOR PLAN', kind: 'p', S: 16.5, h0: -11.8, v0: 7.6, v1: 28.0, draw(g) { plan(g); } },
    { head: 'CEILING CUT', note: ['Through the office and canopy, front to back.'], kind: 's', S: 16.5, h0: 7.6, v0: -.8, v1: 5.4, draw: ceiling },
  ],
});

// ---------------------------------------------------------------- the four triangles (all solid, all on the right end)
const TRI = [];
// 1. a raked blade: one solid plane rising off the canopy to a point past the corner (DKNG poster; the diner's raked roof)
TRI.push({ file: 'tri-1.svg', title: '1. Raked blade', sub: ['A solid roof plane lifts off the right of the canopy', 'and rises to a point past the corner.'],
  front(g) { g.poly([[3.0, ZT], [B.x1 + .15, ZT], [8.9, 7.0]], { layer: 'top', sw: 3 }); g.line([[3.0, ZT], [8.9, 7.0]], { sw: 4, layer: 'top' });
    g.text(9.6, 7.5, 'blade to a point, about 7 m', { fs: 20, anchor: 'end' }); },
  three(g, P, face) { face([[2.6, 16, ZT], [7.0, 16, ZT], [8.9, 9.0, 7.0]]); face([[7.0, 16, ZT], [7.0, 9.4, ZT], [8.9, 9.0, 7.0]], { fill: '#000' }); } });
// 2. a fin rising out of the roof, end-on to the road, its edge raked forward (Bob's sign fin rising from the roof)
TRI.push({ file: 'tri-2.svg', title: '2. Roof fin', sub: ['A solid fin rises out of the roof at the right end,', 'its front edge raked out over the canopy.'],
  front(g) { g.rect(6.75, ZT, 7.05, 7.8, { layer: 'top', sw: 2.5 }); g.text(5.9, 7.4, 'the fin, seen end on', { fs: 20, anchor: 'end' }); g.lead(5.95, 7.4, 6.75, 7.2); },
  three(g, P, face) { face([[6.9, 23.0, ZT], [6.9, 11.0, ZT], [6.9, 13.0, 7.8], [6.9, 20.5, 7.8]], { fill: '#fff', sw: 2.5 }); face([[6.9, 11.0, ZT], [6.9, 13.0, 7.8], [7.2, 13.0, 7.8], [7.2, 11.0, ZT]], { fill: '#000', sw: 1 }); } });
// 3. an angled dark panel, wider at the top, on a slanted post, standing off the right end (the Desert Hills sign)
TRI.push({ file: 'tri-3.svg', title: '3. Angled panel', sub: ['A blank dark panel, wider at the top, leans off the', 'right end on one slanted post.'],
  front(g) { g.line([[7.6, 0], [8.5, 4.6]], { sw: 6, layer: 'top' }); g.line([[B.x1 + .15, 3.9], [7.9, 4.0]], { sw: 3, layer: 'top' });
    g.poly([[7.3, 4.4], [9.3, 4.6], [9.7, 7.2], [6.9, 6.5]], { fill: '#000', sw: 0, layer: 'top' });
    g.text(5.9, 7.2, 'blank panel', { fs: 20, anchor: 'end' }); g.lead(5.95, 7.2, 7.1, 6.6); },
  three(g, P, face, ln) { ln([[7.6, 16.6, 0], [8.5, 16.6, 4.6]], { sw: 4 }); face([[7.3, 16.6, 4.4], [9.3, 16.6, 4.6], [9.7, 16.6, 7.2], [6.9, 16.6, 6.5]], { fill: '#000', sw: 0 }); } });
// 4. a wedge pylon, standing on its point, rising through the canopy's right front corner (the rusted motel's tapered post)
TRI.push({ file: 'tri-4.svg', title: '4. Wedge pylon', sub: ['The right front post becomes a solid wedge that', 'stands on its point and rises above the roof.'],
  front(g) { g.poly([[6.3, 0], [6.55, 0], [7.5, 7.4], [5.9, 7.0]], { fill: '#fff', sw: 3, layer: 'top' }); g.line([[6.42, 0], [6.7, 7.2]], { sw: 1.2, layer: 'top' });
    g.text(5.3, 7.5, 'wedge, about 7.4 m', { fs: 20, anchor: 'end' }); },
  noPost: true,
  three(g, P, face) { face([[6.3, 9.7, 0], [6.55, 9.7, 0], [7.5, 9.7, 7.4], [5.9, 9.7, 7.0]], { fill: '#fff', sw: 2.5 }); face([[6.55, 9.7, 0], [6.55, 10.1, 0], [7.5, 10.1, 7.4], [7.5, 9.7, 7.4]], { fill: '#000', sw: 1 }); } });

TRI.forEach(t => pics.push({
  file: t.file, title: t.title, sub: t.sub, noKey: true, barS: 33, scaleNote: false,
  notes: ['Scale bar: front view. The sketch is not to scale.', 'The building is number two, set right. The triangle is solid,', 'no glass. PROPOSED, from his pictures.'],
  panels: [
    { head: 'FRONT, FROM THE ROAD', kind: 'e', v0: -.7, v1: 8.2, draw(g) { front(g, t); } },
    { head: 'FROM THE FRONT RIGHT', kind: 's', S: 27, h0: -13.4, v0: -1.2, v1: 8.4, draw(g) { threeQuarter(g, t); } },
  ],
}));

for (const p of pics) console.log(picture(p));
