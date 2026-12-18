// NOT IN THE OWNER'S VIEWS: the earlier fence line (posts every 4 m at n = -2.5), kept behind #team. The fence of the place is fence.js.
export default {
  name: 'fence-old',
  layer: 'rest',
  build(k) {
    const { T, scene, v, K, box, dr } = k;
    // a fence line along the far side of the road, after the one beside the building in his picture of Marfa. it runs out of sight both ways and has a gap at the lot
    { const xs = []; for (let x = 20; x < 356; x += 4) xs.push(x, -x); const im = new T.InstancedMesh(new T.BoxGeometry(.09, 1.25, .09), K, xs.length), o = new T.Object3D(); xs.forEach((x, i) => { o.position.copy(v(x, -2.5, .62)); o.rotation.set(0, 0, (dr() - .5) * .12); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.frustumCulled = false; scene.add(im);
      [1, -1].forEach(sg => [1.05, .62].forEach(u => box(336, .03, .03, sg * 188, -2.5, u, K))); }
  },
};
