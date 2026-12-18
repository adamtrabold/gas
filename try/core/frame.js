// ONE FRAME: move you (the controls), let each element do its own business, place the camera and the lights that follow you, tell the look which
// lamps are near, draw the scene into tones, print it. Owned with the core (see ../README.md).
import * as T from './three.js';
import { num, STILL, VIEWER, SOLO, PX, NEAR, PLACE, NN } from './routes.js';
import { R, scene, cam, EYE, v } from './stage.js';
import { SU } from './look.js';
import { NIGHT, FARL, sun, youLamp, feet } from './lights.js';
import { k, things, lamps } from './kit.js';
import { quad, ps, pc, rt } from './printer.js';
import { controlsStep, you } from './controls.js';
import { ELEMENTS } from '../elements/index.js';
import { copiesStep } from './copies.js';
import { BENCH, benchPre, renderFrame } from './bench.js';

let last = performance.now();
export function step(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!STILL && !VIEWER) controlsStep(dt, now);
  if (BENCH.on) benchPre(dt);                                   // the speed test's steady turn (core/bench.js); nothing otherwise
  const { heading, pitch, lean, lamp, inside } = you;
  for (const e of ELEMENTS) if (e.frame) e.frame(k, you);
  copiesStep(EYE.x, -EYE.z);                                    // the station, tower and road side also drawn at their copy beyond the world's edge, when it is near (core/copies.js)                 // each element's own business, every frame
  cam.position.set(EYE.x - Math.sin(heading) * lean, EYE.y, EYE.z - Math.cos(heading) * lean); cam.rotation.set(pitch, heading, 0, 'YXZ'); cam.updateMatrixWorld();   // (lean: at the end of a pinch the view leans in a little past the stop and comes back)
  sun.target.position.set(SOLO ? PX : NEAR ? -4 : 0, 0, SOLO ? -11.5 : -8); if (PLACE) sun.target.position.set(-3 + Math.round(Math.max(-40, Math.min(40, EYE.x + 3)) / 2) * 2, 0, -8 + Math.round(Math.max(-40, Math.min(40, EYE.z + 8)) / 2) * 2);   /* in the place the sun's shadows are worked out round you, so the poles down the road throw theirs too; near the lot, round the lot */ sun.position.copy(sun.target.position).addScaledVector(FARL, 150);          // fixed to the lot, so nothing about the shadow moves with you
  const fw = new T.Vector3(0, 0, -1).applyEuler(cam.rotation), rg = new T.Vector3(1, 0, 0).applyEuler(cam.rotation);
  const dark = NIGHT || inside;                               // the lamp shows only where no daylight reaches: indoors and at night
  youLamp.position.copy(EYE).addScaledVector(rg, .3).add(new T.Vector3(0, .45, 0)); youLamp.target.position.copy(EYE).addScaledVector(fw, 30); youLamp.angle = .012 + .1 * lamp; youLamp.intensity = dark && lamp > .05 && !NN ? 3.6 : 0;
  const flat = new T.Vector3(-Math.sin(heading), 0, -Math.cos(heading)); feet.position.copy(EYE).add(new T.Vector3(0, .3, 0)); feet.target.position.copy(EYE).addScaledVector(flat, 2.6 + 1.5 * (1 - lamp)).setY(0); feet.angle = .13 + .29 * lamp; feet.intensity = dark && num('feet', 1) && !NN ? 2.2 : 0;   // stand still and it draws in to a small pool a few steps ahead, and stays. the dark is never a blank screen
  SU.youF.value.set(EYE.x, 0, EYE.z); SU.youR.value.set(rg.x, rg.z).normalize();
  if (NIGHT && lamp > .6 && !STILL && !NN) for (const k in things) { const g = things[k], to = v(g.userData.x, g.userData.n, 1).sub(EYE), dd = to.length(); if (g.visible && dd < 30 && to.normalize().dot(fw) > .992) g.userData.marks.visible = true; }
  const u = quad.material.uniforms; u.t.value = rt.texture; u.td.value = rt.depthTexture; u.inv.value.copy(cam.matrixWorld).multiply(cam.projectionMatrixInverse); u.eye.value.copy(EYE);
  // the fixed lamps near you: the ground round each wears the sheet laid outward from it
  const L = []; const add = (l, r) => { if (l.intensity > 0) L.push([l.position.clone().applyMatrix4(l.parent.matrixWorld), r, l.position.distanceTo(EYE)]); };
  for (const [l, r, when] of lamps) if (!when || when(you)) add(l, r);
  L.sort((a, b) => a[2] - b[2]); SU.nl.value = Math.min(4, L.length); L.slice(0, 4).forEach(([p, r], i) => SU.lampP.value[i].set(p.x, p.y, p.z, r));
  SU.smat.value.copy(sun.shadow.matrix); SU.nightU.value = NIGHT ? 1 : 0;
  u.f.value = STILL ? -1 : 0;
  renderFrame(scene);   // draw the scene into tones, then print it (core/bench.js: the same two lines, with the speed test's switches)
}
