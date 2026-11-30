// ELEMENT 11 (part), SMALL THINGS ON THE LOT (elements.md 11): the air hose on its own post, at the edge of the canopy. Earlier hand: only behind #team.
export default {
  name: 'air-post',
  layer: 'rest',
  solid: k => k.VIEW === 'slab' ? [] : [[-1.5 + k.LDX, 9.6 + k.LDN, .5]],   // (at the canopy's east edge, wherever the canopy stands: core/plan.js)
  build(k) {
    const { T, Wt, K, plane, thing, mark, LDX, LDN } = k; const v = (x, n, u) => k.v(x + LDX, n + LDN, u), rod = (a, b, c, x, n, u, m, g) => k.rod(a, b, c, x + LDX, n + LDN, u, m, g), pl = (w, h, x, n, u, m, g) => plane(w, h, x + LDX, n + LDN, u, m, g), mk = (g, x, n, ...r) => mark(g, x + LDX, n + LDN, ...r);
    thing('air', -1.5 + LDX, 9.6 + LDN, g => { rod(.09, .11, 1.25, -1.5, 9.6, 0, Wt, g); const d = new T.Mesh(new T.CylinderGeometry(.22, .22, .12, 20), Wt); d.rotation.x = Math.PI / 2; d.position.copy(v(-1.5, 9.6, 1.42)); d.castShadow = true; g.add(d); pl(.26, .26, -1.5, 9.53, 1.42, K, g); mk(g, -1.62, 9.5, .7, .04, 1.0); mk(g, -1.5, 9.5, 1.66, .4, .04); });
  },
};
