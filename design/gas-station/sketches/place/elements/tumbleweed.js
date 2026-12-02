// A TUMBLEWEED, NOW AND THEN (owner.md 53: "Maybe an occasional tumbleweed"). PROPOSED in its details. Rare: the first crosses a half to two minutes after you arrive,
// then one every one to three minutes, never two at once. Blown by the one wind (globalThis.GAS_WIND, from elements/distance.js: the clouds' way): it comes from
// about 70 m upwind of where you stand, passes you a few metres to thirty metres off to one side, rolls and hops a little, and goes on 70 m downwind, then is gone.
// It never rolls through the station or the canopy (a path that would is not taken). Flat black paint like the scrub, a tangle of twigs you can see through,
// and it throws a real shadow from the sun or the moon (the shadow is cut out of the same tangle).
// ?tumble=0 switches it off. In a still it never appears, unless ?tumble=2: then one sits 6 m in front of you, for the record.
let tw = null, rnd = null, next = 0, cur = null, on = 1, often = 1;   // often: the panel's dial, more than 1 is more often
export default {
  name: 'tumbleweed',
  shownIn: ['place'],
  // THE DIALS (README.md, "Controls"): how often one comes, and one now
  controls(k) { if (!tw) return []; return [{ group: 'wind', label: 'wind', order: 13, dials: [
    { id: 'tumble', label: 'tumbleweeds: how often', min: .25, max: 8, step: .25, value: 1, format: v => v === 1 ? 'one every 1 to 3 minutes' : 'x' + v, set: v => { const t = performance.now() / 1000; if (!cur) next = t + (next - t) * often / v; often = v; } },
    { id: 'tumble-now', kind: 'buttons', label: 'tumbleweed', buttons: [{ label: 'send one now', run: () => { if (!cur) next = 0; } }] } ] }]; },
  build(k) {
    const { T, scene, paintTex, num, rng } = k; on = num('tumble', 1); if (!on) return;   // on by default (the director's fixes are in, judge.md); ?tumble=0 switches it off
    const W = globalThis.GAS_WIND || { x: 1, z: 0, seed: 1 }; rnd = rng(9000 + (W.seed % 1000));
    // the tangle: many thin curved twigs inside a circle, denser toward the rim, as a dry tumbleweed is
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.strokeStyle = '#000'; g.lineCap = 'round'; const tr = rng(77);
    for (let i = 0; i < 150; i++) { const a0 = tr() * 6.283, r0 = 30 + 92 * Math.sqrt(tr()), a1 = a0 + (tr() - .5) * 2.2, r1 = 30 + 92 * Math.sqrt(tr()), am = (a0 + a1) / 2 + (tr() - .5), rm = (r0 + r1) / 2 * (.7 + .5 * tr());
      g.lineWidth = .8 + 2.2 * tr() * tr(); g.beginPath(); g.moveTo(128 + Math.cos(a0) * r0, 128 + Math.sin(a0) * r0); g.quadraticCurveTo(128 + Math.cos(am) * rm, 128 + Math.sin(am) * rm, 128 + Math.cos(a1) * r1, 128 + Math.sin(a1) * r1); g.stroke(); }
    const map = paintTex(c);
    // three discs' worth of tangle, crossed on three axes, in one mesh
    const P = [], U = [], I = [], quad = (ax) => { const b = P.length / 3, q = [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]]; q.forEach(([s, t]) => { const p = ax === 0 ? [0, s, t] : ax === 1 ? [s, 0, t] : [s, t, 0]; P.push(...p); U.push(s + .5, t + .5); }); I.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    [0, 1, 2].forEach(quad); const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(P, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); geo.setIndex(I);
    tw = new T.Mesh(geo, new T.MeshBasicMaterial({ color: 0, map, alphaTest: .5, side: T.DoubleSide })); tw.frustumCulled = false; tw.visible = false;
    // its shadow: the paint's own cut-out casts nothing here (tried: a black-paint mesh, with or without a cut-out depth material, threw no shadow in the look; the scrub has the same fault),
    // so a round body inside the tangle, in the look's own stuff, casts it. The eye never sees it (it writes neither colour nor depth); only the sun's or moon's shadow does
    const bm = k.inkMat('steel', { tone: .5 }); bm.colorWrite = false; bm.depthWrite = false;
    // the body is a loose shell of small knots, as big as the ball (radius .46 of its 1-unit size: the tangle reaches .5), so its shadow starts right under the ball and is broken, not a solid hole (judge.md)
    const kp = [], kr = rng(31); for (let i = 0; i < 46; i++) { const u = kr() * 2 - 1, a = kr() * 6.283, rr = i < 38 ? .4 + .06 * kr() : .22 * kr(), cx = Math.sqrt(1 - u * u) * Math.cos(a) * rr, cy = u * rr, cz = Math.sqrt(1 - u * u) * Math.sin(a) * rr, sz = .045 + .05 * kr();
      const o8 = new T.OctahedronGeometry(sz, 0).toNonIndexed().attributes.position; for (let j = 0; j < o8.count; j++) kp.push(o8.getX(j) + cx, o8.getY(j) + cy, o8.getZ(j) + cz); }
    const kg = new T.BufferGeometry(); kg.setAttribute('position', new T.Float32BufferAttribute(kp, 3)); kg.computeVertexNormals();
    const body = new T.Mesh(kg, bm); body.castShadow = true; tw.add(body);
    scene.add(tw); next = 30 + 90 * rnd();
  },
  frame(k, you) {
    if (!tw) return; const W = globalThis.GAS_WIND || { x: 1, z: 0 }, t = performance.now() / 1000;
    if (k.STILL) { if (k.num('tumble', 1) === 2) { const fx = -Math.sin(you.heading), fz = -Math.cos(you.heading); tw.scale.setScalar(.9); tw.position.set(you.eye.x + fx * 6, .4, you.eye.z + fz * 6); tw.rotation.set(.4, .7, .2); tw.visible = true; } return; }
    if (!cur) { if (t < next) return;
      // a path: along the wind, passing you to one side; refused if it would cross the station, canopy or slab (x -18..16, n -3.4..29), up to a few tries
      for (let i = 0; i < 6 && !cur; i++) { const off = (rnd() < .5 ? -1 : 1) * (5 + 25 * rnd()), sx = you.eye.x - W.x * 70 - W.z * off, sz = you.eye.z - W.z * 70 + W.x * off; let hit = false;
        for (let s = 0; s <= 140; s += 2) { const x = sx + W.x * s, n = -(sz + W.z * s); if (x > -19 && x < 17 && n > -4.4 && n < 30) { hit = true; break; } }
        if (!hit) cur = { sx, sz, t0: t, v: 2.5 + 2 * rnd(), r: .32 + .16 * rnd(), hop: 1.4 + 1.2 * rnd() }; }
      if (!cur) { next = t + 20; return; } tw.scale.setScalar(cur.r * 2); tw.visible = true; }
    const s = (t - cur.t0) * cur.v * (1 + .25 * Math.sin((t - cur.t0) * .7));   // it goes faster and slower with the gusts
    if (s > 140) { cur = null; tw.visible = false; next = t + (60 + 120 * rnd()) / often; return; }
    const hop = Math.abs(Math.sin(s / cur.hop * Math.PI)) * .22 * (.5 + .5 * Math.sin(s * .37));
    tw.position.set(cur.sx + W.x * s, cur.r * .9 + hop, cur.sz + W.z * s);   // it sits a little into the dirt (a tumbleweed is not a true ball), so its shadow starts under it
    tw.rotation.set(0, 0, 0); tw.rotateOnWorldAxis(new k.T.Vector3(W.z, 0, -W.x).normalize(), s / cur.r); tw.rotateY(cur.t0);   // it rolls about the line across the wind
  },
};
