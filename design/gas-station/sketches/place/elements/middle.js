// ELEMENT 7 (part), THE MIDDLE GROUND: boulders and brush between the lot and the ranges (his "clouds boulders mountains and brush in the distance yes", owner.md 16;
// the distance picked, owner.md 52). A first pass; placing, sizes and tones PROPOSED. Boulder piles of two to five, and low dark clumps of brush (creosote-like),
// scattered from about 40 m out to the world's edge, none on the lot or the road.
// The world is 258 m square and joins edge to edge, so every frame each one is drawn at its nearest copy to you; and between 95 and 120 m from you it sinks into
// the ground, so nothing pops where a copy changes sides. In the look's own stuff, so real light and real shadow (shadows only within the sun's shadow reach, about 50 m).
// Off by default for now: #…-middle or ?middle=1 shows it.
const E = 129, B = [], S = [];   // B: boulders [x, n, size, turn], S: brush [x, n, size, turn]
let bim, sim; const o = { last: null };
const inLot = (x, n) => (x > -24 && x < 22 && n > -14 && n < 34) || Math.hypot(x - 2.6, n + 21) < 9 || (n > -12 && n < -1.5);   // the lot and what is round it, the road, where you arrive
export default {
  name: 'middle',
  layer: 'env',
  shownIn: ['place'],
  solid: k => k.PLACE ? B.filter(b => b[2] > .7).map(b => [b[0], b[1], b[2] * 1.1 + .2]) : [],
  build(k) {
    const { T, inkMat, scene, rng, num } = k; if (!num('middle', k.HASH.includes('middle') ? 1 : 0)) return;   // OFF by default until the director's two fixes are in (judge.md): #…-middle or ?middle=1 const r = rng(4242);
    for (let p = 0; p < 24; p++) { let x, n; do { x = (r() * 2 - 1) * E; n = (r() * 2 - 1) * E; } while (inLot(x, n) || Math.hypot(x, n - 10) < 40);
      const c = 2 + Math.floor(r() * 4); for (let i = 0; i < c; i++) { const s = i === 0 ? .9 + r() * 1.4 : .35 + r() * .8, a = r() * 6.283, d = i === 0 ? 0 : 1 + r() * 2.2; B.push([x + Math.cos(a) * d, n + Math.sin(a) * d, s, r() * 6.283]); } }
    while (S.length < 280) { const x = (r() * 2 - 1) * E, n = (r() * 2 - 1) * E; if (inLot(x, n) || Math.hypot(x, n - 10) < 30) continue; S.push([x, n, .7 + r() * r() * 1.5, r() * 6.283]); }
    const rock = new T.IcosahedronGeometry(1, 1), P = rock.attributes.position; for (let i = 0; i < P.count; i++) { const px = P.getX(i), py = P.getY(i), pz = P.getZ(i), h = Math.sin(Math.round(px * 50) * 12.9898 + Math.round(py * 50) * 78.233 + Math.round(pz * 50) * 37.719) * 43758.5453, j = 1 + ((h - Math.floor(h)) - .5) * .5; P.setXYZ(i, px * j, py * j, pz * j); } rock.computeVertexNormals();
    const bush = new T.IcosahedronGeometry(1, 1), Q = bush.attributes.position; for (let i = 0; i < Q.count; i++) { const h = Math.sin(Math.round(Q.getX(i) * 50) * 12.9898 + Math.round(Q.getY(i) * 50) * 78.233 + Math.round(Q.getZ(i) * 50) * 37.719 + 4.1) * 43758.5453, j = 1 + ((h - Math.floor(h)) - .5) * .7; Q.setXYZ(i, Q.getX(i) * j, Math.max(Q.getY(i), -.15) * j, Q.getZ(i) * j); } bush.computeVertexNormals();
    bim = new T.InstancedMesh(rock, inkMat('plaster', { tone: .8 }), B.length); sim = new T.InstancedMesh(bush, inkMat('plaster', { tone: .2 }), S.length);
    [bim, sim].forEach(m => { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); });
  },
  frame(k, you) {
    if (!bim) return; const ex = you.eye.x, en = -you.eye.z; if (o.last && Math.hypot(ex - o.last[0], en - o.last[1]) < .25) return; o.last = [ex, en];
    const T = k.T, m4 = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0), p = new T.Vector3(), sc = new T.Vector3(), w = d => d - 2 * E * Math.round(d / (2 * E));
    const put = (im, L, flat, lift) => { L.forEach(([x, n, s, a], i) => { const dx = w(x - ex), dn = w(n - en), d = Math.hypot(dx, dn), f = Math.max(0, Math.min(1, (120 - d) / 25)), g = f * f * (3 - 2 * f);
        q.setFromAxisAngle(up, a); sc.set(s * (1.05 + .2 * Math.sin(a * 3)), s * flat, s * (1.05 + .2 * Math.cos(a * 5))); p.set(ex + dx, s * flat * (lift - (1 - g) * 1.6), -(en + dn)); m4.compose(p, q, g > 0 ? sc : sc.set(1e-4, 1e-4, 1e-4)); im.setMatrixAt(i, m4); }); im.instanceMatrix.needsUpdate = true; };
    put(bim, B, .85, .25); put(sim, S, .55, .05);
  },
};
