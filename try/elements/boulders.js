// ELEMENT 7 (part), BOULDERS (elements.md 7): a few, at the edges of the lot (placing PROPOSED). Lumpy and rounded, in grain (judge.md, the default). Solid.
const BOULDERS = [[13.2, 2.6, 1.3], [15.1, 1.2, .7], [12.4, .4, .45], [-19.5, 5.5, 1.1], [-21, 7.2, .6], [9, -15.5, .9], [-12, -17.5, .55], [20, 21, 1.5], [22.5, 19.5, .8]];   // [x, n, size]
export default {
  name: 'boulders',
  layer: 'env',
  shownIn: ['place'],
  solid: k => k.PLACE ? BOULDERS.map(b => [b[0], b[1], b[2] * 1.1 + .3]) : [],
  build(k) {
    const { T, inkMat, scene, v, rng } = k;
    const br = rng(7), Wb = inkMat('plaster', { tone: .42, stain: 1 });
    // (judge.md, the default: by day a near boulder was a smooth pale blob, nearly bare paper; at night a low-poly block with one hard pale face, striped by its own shadow.
    // Now: a lumpy round body with its facets smoothed, so the light turns round it in grain; the day tone of stone, never bare paper; and no shadow of its own on itself.)
    const lumpy = (sd) => { const g = new T.IcosahedronGeometry(1, 2), P = g.attributes.position, key = (x, y, z) => Math.round(x * 1e3) + ',' + Math.round(y * 1e3) + ',' + Math.round(z * 1e3);
      const L = (x, y, z) => Math.sin(x * 2.1 + sd) * Math.sin(y * 2.7 + sd * 1.3) * Math.sin(z * 2.3 + sd * .7) * .5 + Math.sin(x * 6.1 + sd * 2.) * Math.sin(y * 5.3 + sd) * Math.sin(z * 6.7 + sd * 3.) * .12;
      for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), j = 1 + L(x, y, z); P.setXYZ(i, x * j, Math.max(y * j, -.2), z * j); }
      g.computeVertexNormals(); const N = g.attributes.normal, acc = new Map();
      for (let i = 0; i < P.count; i++) { const kk = key(P.getX(i), P.getY(i), P.getZ(i)), a = acc.get(kk) || [0, 0, 0]; a[0] += N.getX(i); a[1] += N.getY(i); a[2] += N.getZ(i); acc.set(kk, a); }
      for (let i = 0; i < P.count; i++) { const a = acc.get(key(P.getX(i), P.getY(i), P.getZ(i))), l = Math.hypot(...a) || 1; N.setXYZ(i, a[0] / l, a[1] / l, a[2] / l); } return g; };
    BOULDERS.forEach(([x, n, s]) => { const g = lumpy(s * 7.3);
      const m = new T.Mesh(g, Wb); m.scale.set(s * (1 + .4 * br()), s * .72, s * (1 + .4 * br())); m.rotation.y = br() * 6.28; m.position.copy(v(x, n, s * .2)); m.castShadow = true; m.receiveShadow = false; scene.add(m); });
  },
};
