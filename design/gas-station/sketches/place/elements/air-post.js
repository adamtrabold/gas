// ELEMENT 11 (part), SMALL THINGS ON THE LOT (elements.md 11): the air hose on its own post, at the edge of the canopy. Earlier hand: only behind #team.
export default {
  name: 'air-post',
  layer: 'rest',
  solid: k => k.VIEW === 'slab' ? [] : [[-1.5, 9.6, .5]],
  build(k) {
    const { T, v, Wt, K, plane, thing, mark, rod } = k;
    thing('air', -1.5, 9.6, g => { rod(.09, .11, 1.25, -1.5, 9.6, 0, Wt, g); const d = new T.Mesh(new T.CylinderGeometry(.22, .22, .12, 20), Wt); d.rotation.x = Math.PI / 2; d.position.copy(v(-1.5, 9.6, 1.42)); d.castShadow = true; g.add(d); plane(.26, .26, -1.5, 9.53, 1.42, K, g); mark(g, -1.62, 9.5, .7, .04, 1.0); mark(g, -1.5, 9.5, 1.66, .4, .04); });
  },
};
