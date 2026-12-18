// ELEMENT 6 (part), UTILITY POLES AND WIRES (elements.md 6).
// utility poles and wires, along the far side of the road from the station (side PROPOSED). a crossarm, two wires, sagging between poles. one wire comes in to the building (PROPOSED): it is where the power comes from
// Everything along the road repeats every 258 m (poles every 43 m, fence posts every 4.3 m, centre dashes 21 to the 258), because the world is 258 m square and joins itself edge to edge: walk off any side and you come in at the other, facing the same way, and nothing you can see has moved.
export default {
  name: 'poles',
  layer: 'env',
  shownIn: ['place'],
  build(k) {
    const { T, BX0, FN, BH, inkMat, scene, v, K, wire } = k;
    const o = new T.Object3D(), Wpole = inkMat('wood', { tone: .5, vert: true }), xs = []; for (let x = -365.5; x < 370; x += 43) xs.push(x); const PN = -13.6, PH = 8.6, lean = [0, .02, -.015, 0, .03, -.02];
    const pim = new T.InstancedMesh(new T.CylinderGeometry(.1, .15, PH, 10), Wpole, xs.length), aim = new T.InstancedMesh(new T.BoxGeometry(.1, .12, 2.4), Wpole, xs.length), SEG = 8, wim = new T.InstancedMesh(new T.BoxGeometry(1, .03, .03), K, (xs.length - 1) * 2 * SEG); let wi = 0;
    xs.forEach((x, i) => { o.scale.set(1, 1, 1); o.position.copy(v(x, PN, PH / 2)); o.rotation.set(0, 0, lean[i % 6]); o.updateMatrix(); pim.setMatrixAt(i, o.matrix); o.position.copy(v(x, PN, PH - .5)); o.rotation.set(0, 0, 0); o.updateMatrix(); aim.setMatrixAt(i, o.matrix);
      if (i) [-1.1, 1.1].forEach(dn => { wire(wim, v(xs[i - 1], PN + dn, PH - .42), v(x, PN + dn, PH - .42), .9 + .25 * (dn > 0), wi, SEG); wi += SEG; }); });
    const dim = new T.InstancedMesh(new T.BoxGeometry(1, .03, .03), K, 12); wire(dim, v(-21.5, PN + 1.1, PH - .42), v(BX0 + .15, FN + .1, BH + .2), .8, 0, 12);
    [pim, aim, wim, dim].forEach(m => { m.userData.edgeN = m !== dim; /* drawn also at the copy beyond the world's edge in n (core/copies.js); the drop wire to the building is not */ m.frustumCulled = false; m.castShadow = true; m.receiveShadow = !!m.material.isInk; scene.add(m); });
  },
};
