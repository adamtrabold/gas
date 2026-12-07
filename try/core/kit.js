// THE KIT: the shared helpers and stock materials that elements are built with, and `k`, the one object every element's build(k) is handed.
// Owned with the core (see ../README.md). x is east, n is north, u is up, in metres; the sign is at 0, 0.
import * as T from './three.js';
import { makeSheet } from '../strokes.js';
import { Q, num, HASH, STILL, TEAM, TALL, OWN, PX, STUDY, VIEW, VIEWER, VOBJ, PLACE, TOG, SOLO, NEAR, LOOK, LOOKN, PICK, DOTS, NN, CANLIT, GR, DUSK, MODE, LINES } from './routes.js';
import { OLDB, BX0, BX1, FN, BN, BH, WT, RX0, AX0, AX1, ALEN, DZ, IX, IN, PUMPS, LDX, LDN, EDGE, LAT, RAD, TAU } from './plan.js';
import { scene, v } from './stage.js';
import { SU, inkMat } from './look.js';
import { NIGHT, DAY, SUN, MOON, MOONI, FARL, HOUR } from './lights.js';
import { glow } from './glow.js';

// ---- the stock materials. (made here, in this order, before anything is built: the order things are drawn in follows it)
const Wm = inkMat('plaster', { bare: VIEW ? 1 : 0 }), Wg = inkMat('dirt', { drift: true, bare: VIEWER && NIGHT ? 1 : 0, tone: GR ? .62 : 1 }), Wt = inkMat('steel', { tone: .62 }), Wd = inkMat('steel', { tone: .6 }), Wp = inkMat('steel', { vert: true, round: [.7, 4] }), Wl = inkMat('steel', { round: [TAU * .27, Math.PI * .27], fine: .7 }), Wa = inkMat('plaster', { amb: 0 }), Wr = inkMat('blacktop', { tone: GR ? .2 : .42, along: new T.Vector2(1, 0) }),
  Wc = inkMat('concrete'), Wk = inkMat('wood', { tone: .7 }), Wn = inkMat('tin', { tone: .8 }), Wgl = inkMat('glass', { tone: .5 }), K = new T.MeshBasicMaterial({ color: 0 }), LIT = new T.MeshBasicMaterial({ color: 0xffffff });
export const things = {};
// which element a piece of the scene belongs to, so that an element (or a small group of them) can be shown by itself. called at the end of each section
let lmark = 0; export const layer = name => { scene.children.slice(lmark).forEach(o => { o.userData.layer ||= name; }); lmark = scene.children.length; };
const THING = m => PICK && m.isThing && !GR;   // (in the grain look a thing takes real light and real shadows like anything else)
function box(w, d, h, x, n, u, m = Wm, parent = scene) { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.copy(v(x, n, u + h / 2)); o.castShadow = o.receiveShadow = !!m.isInk; if (THING(m)) o.receiveShadow = false; parent.add(o); return o; }
function plane(w, h, x, n, u, m = K, parent = scene, ry = 0) { const o = new T.Mesh(new T.PlaneGeometry(w, h), m); o.position.copy(v(x, n, u)); o.rotation.y = ry; parent.add(o); return o; }
function label(txt, w, h, font, bg = '#fff', fg = '#000') { const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; txt.split('\n').forEach((t, i, a) => g.fillText(t, c.width / 2, c.height * (i + .5) / a.length + 6)); const tx = new T.CanvasTexture(c); tx.colorSpace = T.NoColorSpace; tx.anisotropy = 8; return new T.MeshBasicMaterial({ map: tx, transparent: bg === 'transparent' }); }
function thing(name, x, n, build) { const g = new T.Group(); g.name = name; g.userData = { x, n, marks: new T.Group() }; scene.add(g); build(g); g.userData.marks.visible = false; scene.add(g.userData.marks); things[name] = g; return g; }
function mark(g, x, n, u, w, h, ry = 0) { plane(w, h, x, n, u, LIT, g.userData.marks, ry); }
const rod = (r0, r1, h, x, n, u, m = Wp, parent = scene) => { const p = new T.Mesh(new T.CylinderGeometry(r0, r1, h, 28), m); p.position.copy(v(x, n, u + h / 2)); p.castShadow = true; p.receiveShadow = !THING(m); parent.add(p); return p; };
// ---- the earlier looks' stroke sheet, and the old desert's one random stream. sheetR: the sheet read at a place. dr: the stream the far mesas, the scrub and the old fence all draw from, in that order (so nothing moves)
const sheet = makeSheet(), SD = sheet.data, sheetR = (u, w) => SD[((((Math.floor(w * 1024) % 1024) + 1024) % 1024) * 1024 + ((Math.floor(u * 1024) % 1024) + 1024) % 1024) * 4] / 255;
let ds = 41; const dr = () => (ds = (ds * 16807) % 2147483647) / 2147483647;
const paintTex = c => { const t = new T.CanvasTexture(c); t.colorSpace = T.NoColorSpace; t.anisotropy = 8; return t; };
// a sagging wire from a to b, as n short straight pieces of an InstancedMesh, starting at its i0-th piece
const wo = new T.Object3D(), wire = (im, a, b, sag, i0, n) => { for (let k = 0; k < n; k++) { const t0 = k / n, t1 = (k + 1) / n, p = t => new T.Vector3().lerpVectors(a, b, t).add(new T.Vector3(0, -sag * 4 * t * (1 - t), 0)), p0 = p(t0), p1 = p(t1); wo.position.copy(p0).add(p1).multiplyScalar(.5); wo.scale.set(p0.distanceTo(p1), 1, 1); wo.quaternion.setFromUnitVectors(new T.Vector3(1, 0, 0), p1.clone().sub(p0).normalize()); wo.updateMatrix(); im.setMatrixAt(i0 + k, wo.matrix); } };
// ---- for elements
export const parts = {};                 // things one element makes that another (or the core) needs by name: parts.ground, parts.far, parts.inner
export const lamps = [];                 // the fixed lamps of the place, as [light, reach in metres, when]. core/frame.js hands the nearest four to the look each frame
const lamp = (light, reach, when) => { lamps.push([light, reach, when]); };
const rng = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };   // a random stream of your own, the same every time: const r = k.rng(7); r() is 0 to 1

// THE KIT: everything an element's build(k) may take. README.md lists it.
export const k = {
  T, scene, v, num, Q, HASH, parts, things,
  // making things
  inkMat, box, plane, rod, label, thing, mark, wire, layer, lamp, rng, paintTex, sheetR, dr, THING, SU,
  glow,   // the glow of electricity (core/glow.js): k.glow([x, n, u], radius, strength) -> { set(strength) }. Night only
  // the stock materials
  Wm, Wg, Wt, Wd, Wp, Wl, Wa, Wr, Wc, Wk, Wn, Wgl, K, LIT,
  // the view that is open, and the look
  STILL, TEAM, TALL, OWN, PX, STUDY, VIEW, VIEWER, VOBJ, PLACE, TOG, SOLO, NEAR, LOOK, LOOKN, PICK, DOTS, NN, CANLIT, GR, DUSK, MODE, LINES,
  // the hour
  NIGHT, DAY, SUN, MOON, MOONI, FARL, HOUR,
  // the plan
  OLDB, BX0, BX1, FN, BN, BH, WT, RX0, AX0, AX1, ALEN, DZ, IX, IN, PUMPS, LDX, LDN, EDGE, LAT, RAD, TAU,
};
