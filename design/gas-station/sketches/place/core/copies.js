// THE WORLD'S COPIES: the world is 258 m square and joins itself edge to edge (core/plan.js EDGE), so a thing 70 m from you on one side of the edge is, once you cross, 70 m from you on the other.
// The road, its poles and the wire fence run on past the edge along the road (so crossing in x moves nothing), but across it, and for the station and the tower, there was only one of each: crossing made them
// vanish from one side and turn up on the other. Here each of them is also drawn at its copy beyond the edge (clones: no new geometry, materials, shadows or lights, moved 258 m). The station's and the tower's copies are drawn
// whenever the copy is within 140 m of you, however near the edge you are, so a copy never comes or goes nearer than that; the road's poles, fence and road: within 20 m of an edge of the world. In the middle of the world, and
// at the arrival, nothing nearer than 140 m is copied, so nothing is touched. The printer (core/printer.js) takes a copy into one flat air tone between 115 and 140 m from you (the far ground's below the horizon, the low sky's above;
// never a mix with what is behind it), and not at all at the edge itself, so crossing moves nothing. The original is never faded.
// Not copied: lights, glows, the rings and sparks of the tower. Owned with the core (see ../README.md).
import * as T from './three.js';
import { PLACE } from './routes.js';
import { EDGE } from './plan.js';
import { scene, cam, EYE } from './stage.js';
import { you } from './controls.js';
import { quad } from './printer.js';
import { GLOWS } from './glow.js';
import { ELEMENTS } from '../elements/index.js';

const W = 2 * EDGE, Z = 20, REACH = 140, LOTX = 34, LOTN0 = -3.3, LOTN1 = 56, TOWR = 10, LOT = ['shell', 'canopy', 'slab', 'pumps', 'streetlights'];   // Z: how far in from an edge the road's own copies are drawn; REACH: how near (to its nearest edge: the lot's square, the tower's feet) a copy of the station or the tower must be to be drawn; LOT*: the lot's square; TOWR: how far the tower's feet reach
const sets = { station: [], tower: [] };   // [original, copy, alongRoad]
const glows = { station: [], tower: [] };   // [glow, its copies (its two draws), its place when drawn there]
let tower = null, was = '';

export function makeCopies() {
  if (!PLACE) return;
  tower = ELEMENTS.find(e => e.name === 'radio-tower')?.st || null;
  scene.children.slice().forEach(o => {
    if (!o.isMesh || !o.visible || o.userData.noCopy) return;
    const isTower = o.userData.layer === 'tower', alongRoad = !!o.userData.edgeN; if (!isTower && !alongRoad && !LOT.includes(o.userData.layer)) return;
    const c = o.clone(); c.castShadow = false; c.visible = false; c.frustumCulled = true; c.userData = {}; scene.add(c); sets[isTower ? 'tower' : 'station'].push([o, c, alongRoad]);
  });
  // the glows of the lamps and the tower (night only): the same two draws again, their own place, the same strength (the material is cloned, which builds no new shader)
  const [tx, tn] = tower && tower.where ? tower.where() : [1e4, 1e4];
  GLOWS.forEach(gl => { const isTower = Math.abs(gl.at.x - tx) < 12 && Math.abs(-gl.at.z - tn) < 12, cs = gl.all.map(o => { const c = o.clone(); c.material = o.material.clone(); c.visible = false; c.userData = {}; scene.add(c); return c; }); glows[isTower ? 'tower' : 'station'].push([gl, cs]); });
}

// called every frame with where you stand (x east, n north)
const FR = new T.Frustum(), PV = new T.Matrix4(), CM = new T.Matrix4(), SPH = new T.Sphere(), Q4 = new T.Quaternion(), EU = new T.Euler(0, 0, 0, 'YXZ'), P3 = new T.Vector3(), ONE = new T.Vector3(1, 1, 1);
// how far you are from a square on the ground (x0..x1, n0..n1), as the crow flies along the ground
const boxD = (ex, en, x0, x1, n0, n1) => Math.hypot(Math.max(x0 - ex, 0, ex - x1), Math.max(n0 - en, 0, en - n1));
export function copiesStep(ex, en) {
  const u = quad.material.uniforms, near = 129 - Math.max(Math.abs(ex), Math.abs(en)) < Z;
  // the road's own side (poles, fence, road): the side of the edge you are near, in each direction you are near one
  const ox = ex < -(EDGE - Z) ? -W : ex > EDGE - Z ? W : 0, on = en < -(EDGE - Z) ? -W : en > EDGE - Z ? W : 0;
  // the station and the tower: the copy (one of the other eight squares) nearest to each, if it is within REACH of you (measured to its nearest edge, so what is drawn is never nearer than REACH when it is let go)
  let sx = 0, sn = 0, ss = 0, tx = 0, tn = 0, ts = 0, cx = 0, cn = 0, bs = REACH, bt = REACH;
  const [x, n] = tower && tower.where && sets.tower.length ? tower.where() : [1e4, 1e4];
  for (const a of [-W, 0, W]) for (const b of [-W, 0, W]) { if (!a && !b) continue;
    const ds = boxD(ex, en, a - LOTX, a + LOTX, b - LOTN0, b + LOTN1); if (ds < bs) { bs = ds; sx = a; sn = b; ss = 1; }
    if (x < 1e3) { const dt = boxD(ex, en, x + a - TOWR, x + a + TOWR, n + b - TOWR, n + b + TOWR); if (dt < bt) { bt = dt; tx = a; tn = b; ts = 1; cx = x + a; cn = n + b; } } }
  const key = `${near ? ox + ',' + on : '-'}|${ss ? sx + ',' + sn : '-'}|${tx},${tn}`;
  if (key === '-|-|0,0' && was === key) return; was = key;
  u.cpA.value.set(sx, sn, ss); u.cpT.value.set(cx, cn, TOWR, ts);
  for (const [o, c, road] of sets.station) { const px = road ? 0 : sx, pn = road ? (near ? on : 0) : sn, show = road ? near && !!on : !!ss; c.visible = show && o.visible; if (c.visible) c.position.set(o.position.x + px, o.position.y, o.position.z - pn); }
  // the glows: only the ones whose disc is in view (they are not culled by three.js, and each is two draws), so a glow behind you costs nothing
  EU.set(you.pitch, you.heading, 0); Q4.setFromEuler(EU); P3.set(EYE.x, EYE.y, EYE.z); CM.compose(P3, Q4, ONE).invert(); PV.multiplyMatrices(cam.projectionMatrix, CM); FR.setFromProjectionMatrix(PV);
  const rampE = Math.min(1, Math.max(0, (129 - Math.max(Math.abs(ex), Math.abs(en))) / 20)); const rampS = rampE * rampE * (3 - 2 * rampE);
  const gs = (list, x, n, on_) => { for (const [gl, cs] of list) cs.forEach((c, i) => { const o = gl.all[i]; c.visible = !!on_ && o.visible && o.parent.visible; if (c.visible) { c.material.uniforms.at.value.set(gl.at.x + x, gl.at.y, gl.at.z - n); SPH.center.copy(c.material.uniforms.at.value); SPH.radius = gl.u.size.value * 1.5 + 2; if (!FR.intersectsSphere(SPH)) { c.visible = false; return; } const dd = SPH.center.distanceTo(P3), sm = Math.min(1, Math.max(0, (dd - 115) / 25)), ft = sm * sm * (3 - 2 * sm) * rampS; if (ft >= 1) { c.visible = false; return; } c.material.uniforms.str.value = gl.u.str.value * (1 - ft);   /* a copy's glow thins out with the copy, 115 to 140 m, whole at the edge */ c.material.uniforms.gk.value = gl.u.gk.value; } }); };
  gs(glows.station, sx, sn, ss);
  gs(glows.tower, tx, tn, ts);
  for (const [o, c] of sets.tower) { c.visible = !!ts && o.visible; if (c.visible) c.position.set(o.position.x + tx, o.position.y, o.position.z - tn); }
}
