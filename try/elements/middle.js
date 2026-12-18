// ELEMENT 7 (part), THE MIDDLE GROUND: boulders and brush between the lot and the ranges (his "clouds boulders mountains and brush in the distance yes", owner.md 16;
// the distance picked, owner.md 52). A first pass; placing, sizes and tones PROPOSED. Boulder piles of two to five, and low dark clumps of brush (creosote-like),
// scattered from about 40 m out to the world's edge, none on the lot or the road.
// The world is 258 m square and joins edge to edge, so every frame each one is drawn at its nearest copy to you; and between 95 and 120 m from you it sinks into
// the ground, so nothing pops where a copy changes sides. In the look's own stuff, so real light and real shadow (shadows only within the sun's shadow reach, about 50 m).
// ?middle=0 leaves it out.
const E = 129, B = [], S = [];   // B: boulders [x, n, size, turn], S: brush [x, n, size, turn]
let bim, sim; const o = { last: null };
const inLot = (x, n) => (x > -24 && x < 22 && n > -14 && n < 34) || Math.hypot(x - 2.6, n + 21) < 9 || (n > -12 && n < -1.5);   // the lot and what is round it, the road, where you arrive
export default {
  name: 'middle',
  layer: 'env',
  shownIn: ['place'],
  solid: k => k.PLACE ? B.filter(b => b[2] > .7).map(b => [b[0], b[1], b[2] * 1.1 + .2]) : [],
  build(k) {
    const { T, inkMat, scene, rng, num } = k; const r = rng(4242); if (!num('middle', 1)) return;   // on by default (the director's two fixes are in, judge.md); ?middle=0 leaves it out
    for (let p = 0; p < 24; p++) { let x, n; do { x = (r() * 2 - 1) * E; n = (r() * 2 - 1) * E; } while (inLot(x, n) || Math.hypot(x, n - 10) < 40);
      const c = 2 + Math.floor(r() * 4); for (let i = 0; i < c; i++) { const s = i === 0 ? .9 + r() * 1.4 : .35 + r() * .8, a = r() * 6.283, d = i === 0 ? 0 : 1 + r() * 2.2; B.push([x + Math.cos(a) * d, n + Math.sin(a) * d, s, r() * 6.283]); } }
    while (S.length < 280) { const x = (r() * 2 - 1) * E, n = (r() * 2 - 1) * E; if (inLot(x, n) || Math.hypot(x, n - 10) < 30) continue; S.push([x, n, .7 + r() * r() * 1.5, r() * 6.283]); }
    // a rock: a lumpy round body, not a low-poly block (judge.md: "a faceted low-poly block ... reads as a computer model"). Finer mesh, pushed in and out by a smooth
    // lumpiness at two sizes, and normals averaged where faces meet, so its light turns round it in grain rather than stepping face to face. A brush clump the same way, flatter and more ragged
    const lumpy = (det, a1, a2, sd) => { const g = new T.IcosahedronGeometry(1, det), P = g.attributes.position, key = (x, y, z) => Math.round(x * 1e3) + ',' + Math.round(y * 1e3) + ',' + Math.round(z * 1e3);
      const L = (x, y, z) => Math.sin(x * 2.1 + sd) * Math.sin(y * 2.7 + sd * 1.3) * Math.sin(z * 2.3 + sd * .7) * a1 + Math.sin(x * 6.1 + sd * 2.) * Math.sin(y * 5.3 + sd) * Math.sin(z * 6.7 + sd * 3.) * a2;
      for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), j = 1 + L(x, y, z); P.setXYZ(i, x * j, Math.max(y * j, -.2), z * j); }
      g.computeVertexNormals(); const N = g.attributes.normal, acc = new Map();
      for (let i = 0; i < P.count; i++) { const kk = key(P.getX(i), P.getY(i), P.getZ(i)), a = acc.get(kk) || [0, 0, 0]; a[0] += N.getX(i); a[1] += N.getY(i); a[2] += N.getZ(i); acc.set(kk, a); }
      for (let i = 0; i < P.count; i++) { const a = acc.get(key(P.getX(i), P.getY(i), P.getZ(i))), l = Math.hypot(...a) || 1; N.setXYZ(i, a[0] / l, a[1] / l, a[2] / l); } return g; };
    const rock = lumpy(2, .5, .12, 1.7), bush = lumpy(2, .35, .3, 4.2);
    bim = new T.InstancedMesh(rock, inkMat('plaster', { tone: .42, stain: 1 }), B.length);   // the day tone of stone in sun: about the slab's, never bare paper; stains for its matter
    sim = new T.InstancedMesh(bush, inkMat('plaster', { tone: .2 }), S.length);
    [bim, sim].forEach(m => { m.castShadow = true; m.receiveShadow = false;   /* their own rounded light, without self-shadow: on a smooth-normalled lumpy shape the shadow map striped the moonlit side */ m.frustumCulled = false; scene.add(m); });
  },
  frame(k, you) {
    if (!bim) return; const ex = you.eye.x, en = -you.eye.z; if (o.last && Math.hypot(ex - o.last[0], en - o.last[1]) < .25) return; o.last = [ex, en];
    const T = k.T, m4 = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0), p = new T.Vector3(), sc = new T.Vector3(), w = d => d - 2 * E * Math.round(d / (2 * E));
    const put = (im, L, flat, lift) => { L.forEach(([x, n, s, a], i) => { const dx = w(x - ex), dn = w(n - en), d = Math.hypot(dx, dn), f = Math.max(0, Math.min(1, (120 - d) / 25)), g = f * f * (3 - 2 * f);
        q.setFromAxisAngle(up, a); sc.set(s * (1.05 + .2 * Math.sin(a * 3)), s * flat, s * (1.05 + .2 * Math.cos(a * 5))); p.set(ex + dx, s * flat * (lift - (1 - g) * 1.6), -(en + dn)); m4.compose(p, q, g > 0 ? sc : sc.set(1e-4, 1e-4, 1e-4)); im.setMatrixAt(i, m4); }); im.instanceMatrix.needsUpdate = true; };
    put(bim, B, .85, .25); put(sim, S, .55, .05);
  },
};
