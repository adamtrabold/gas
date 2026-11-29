// ELEMENT 7 (part), BOULDERS (elements.md 7): a few, at the edges of the lot (placing PROPOSED). Cut in flat facets, so each face is one tone. Solid.
const BOULDERS = [[13.2, 2.6, 1.3], [15.1, 1.2, .7], [12.4, .4, .45], [-19.5, 5.5, 1.1], [-21, 7.2, .6], [9, -15.5, .9], [-12, -17.5, .55], [20, 21, 1.5], [22.5, 19.5, .8]];   // [x, n, size]
export default {
  name: 'boulders',
  layer: 'env',
  shownIn: ['place'],
  solid: k => k.PLACE ? BOULDERS.map(b => [b[0], b[1], b[2] * 1.1 + .3]) : [],
  build(k) {
    const { T, inkMat, scene, v, rng } = k;
    const br = rng(7), Wb = inkMat('plaster', { tone: .8 });
    BOULDERS.forEach(([x, n, s]) => { const g = new T.IcosahedronGeometry(1, 1), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const px = P.getX(i), py = P.getY(i), pz = P.getZ(i), k = Math.sin(Math.round(px * 50) * 12.9898 + Math.round(py * 50) * 78.233 + Math.round(pz * 50) * 37.719 + s * 91) * 43758.5453, j = 1 + ((k - Math.floor(k)) - .5) * .55; P.setXYZ(i, px * j, py * j, pz * j); } g.computeVertexNormals();
      const m = new T.Mesh(g, Wb); m.scale.set(s * (1 + .4 * br()), s * .72, s * (1 + .4 * br())); m.rotation.y = br() * 6.28; m.position.copy(v(x, n, s * .2)); m.castShadow = m.receiveShadow = true; scene.add(m); });
  },
};
