// THE WORLD'S COPIES: the world is 258 m square and joins itself edge to edge (core/plan.js EDGE), so a thing 70 m from you on one side of the edge is, once you cross, 70 m from you on the other.
// The road, its poles and the wire fence run on past the edge along the road (so crossing in x moves nothing), but across it, and for the station and the tower, there was only one of each: crossing made them
// vanish from one side and turn up on the other. Here each of them is also drawn at its copy beyond the edge, when you are near enough to the edge for that copy to be near you: the same meshes' geometry and
// materials (clones: no new geometry, materials, shadows or lights), moved 258 m. The station, the road's poles and fence, and the road: while you are within 20 m of an edge of the world. The tower: while its
// copy is within about 135 m of you. In the middle of the world nothing is drawn extra and nothing is touched, so the arrival is as it was. The printer (core/printer.js) lets a copy thin into what is behind it as you
// walk away from the edge, only where it is far from you: whole at the edge itself (so crossing moves nothing), gone by the time it stops being drawn. The original is never faded.
// Not copied: lights, glows, the rings and sparks of the tower. Owned with the core (see ../README.md).
import { PLACE } from './routes.js';
import { EDGE } from './plan.js';
import { scene } from './stage.js';
import { quad } from './printer.js';
import { GLOWS } from './glow.js';
import { ELEMENTS } from '../elements/index.js';

const W = 2 * EDGE, Z = 20, REACH = 135, LOT = ['shell', 'canopy', 'slab', 'pumps', 'streetlights'];   // Z: how far in from an edge the station's copy is drawn; REACH: how near a copy of the tower must be to be drawn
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
export function copiesStep(ex, en) {
  const u = quad.material.uniforms, near = 129 - Math.max(Math.abs(ex), Math.abs(en)) < Z;
  // the station: the side of the edge you are near, in each direction you are near one
  const ox = ex < -(EDGE - Z) ? -W : ex > EDGE - Z ? W : 0, on = en < -(EDGE - Z) ? -W : en > EDGE - Z ? W : 0;
  // the tower: the copy (one of the other eight squares) nearest it, if it is near enough
  let tx = 0, tn = 0, ts = 0, cx = 0, cn = 0;
  if (tower && tower.where && sets.tower.length) { const [x, n] = tower.where(); let best = REACH;
    for (const a of [-W, 0, W]) for (const b of [-W, 0, W]) { if (!a && !b) continue; const d = Math.hypot(x + a - ex, n + b - en); if (d < best) { best = d; tx = a; tn = b; ts = 1; cx = x + a; cn = n + b; } } }
  const key = near ? `${ox},${on}|${tx},${tn}` : `-|${tx},${tn}`;
  if (key === '-|0,0' && was === key) return; was = key;
  u.cpA.value.set(near ? ox : 0, near ? on : 0, near && (ox || on) ? 1 : 0); u.cpT.value.set(cx, cn, 10, ts);
  for (const [o, c, road] of sets.station) { const x = road ? 0 : ox, n = near ? on : 0; c.visible = near && !!(x || n) && o.visible; if (c.visible) c.position.set(o.position.x + x, o.position.y, o.position.z - n); }
  const gs = (list, x, n, on_) => { for (const [gl, cs] of list) cs.forEach((c, i) => { const o = gl.all[i]; c.visible = !!on_ && o.visible && o.parent.visible; if (c.visible) { c.material.uniforms.at.value.set(gl.at.x + x, gl.at.y, gl.at.z - n); c.material.uniforms.str.value = gl.u.str.value; c.material.uniforms.gk.value = gl.u.gk.value; } }); };
  gs(glows.station, ox, near ? on : 0, near);
  gs(glows.tower, tx, tn, ts);
  for (const [o, c] of sets.tower) { c.visible = !!ts && o.visible; if (c.visible) c.position.set(o.position.x + tx, o.position.y, o.position.z - tn); }
}
