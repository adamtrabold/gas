// ELEMENT 6 (part), THE WIRE FENCE (elements.md 6).
// the wire fence (after the one beside the building in his picture of Marfa): on the station's side of the road, running out of sight both ways, with a gap at the lot. posts lean a little
// It repeats every 258 m, gap included, because the world is 258 m square and joins itself edge to edge.
export default {
  name: 'fence',
  layer: 'env',
  shownIn: ['place'],
  build(k) {
    const { T, scene, v, K, wire } = k;
    const o = new T.Object3D(), fx = []; for (let x = -385.85; x < 388; x += 4.3) { const m = ((x + 129) % 258 + 258) % 258 - 129; if (m > -24 && m < 20) continue; fx.push([x, m]); } const FNN = -2.3, fim = new T.InstancedMesh(new T.BoxGeometry(.07, 1.2, .07), K, fx.length), fw = new T.InstancedMesh(new T.BoxGeometry(1, .018, .018), K, fx.length * 3); let fi = 0;
    fx.forEach(([x, m], i) => { o.quaternion.identity(); o.scale.set(1, 1, 1); o.position.copy(v(x, FNN, .6)); o.rotation.set(Math.sin(m * 3.7) * .05, 0, Math.sin(m * 7.3) * .07); o.updateMatrix(); fim.setMatrixAt(i, o.matrix); if (i && x - fx[i - 1][0] < 4.4) [1.08, .74, .4].forEach(u => { wire(fw, v(fx[i - 1][0], FNN, u), v(x, FNN, u), .05, fi, 1); fi++; }); }); fw.count = fi;
    [fim, fw].forEach(m => { m.userData.edgeN = true; m.frustumCulled = false; m.castShadow = true; m.receiveShadow = !!m.material.isInk; scene.add(m); });
  },
};
