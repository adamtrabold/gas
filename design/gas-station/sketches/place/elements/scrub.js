// ELEMENT 7 (part), SCRUB (elements.md 7). Still the earlier look's brush-drawn black tufts: about 80 round the lot and 22 in the slab's joints.
// Its places come from the old desert's one random stream (k.dr), which the far mesas (by day) and the old fence also draw from: change nothing about the order.
export default {
  name: 'scrub',
  layer: 'env',                          // (the tufts in the slab's joints are tagged 'slab' below, so they come and go with the slab)
  shownIn: ['place'],
  build(k) {
    const { T, GR, scene, v, paintTex, dr } = k;
    // scrub: sparse tufts on the open ground, each a few flicked strokes. small things are lost sooner than big ones (about 45 m), which also keeps them from showing where the world turns round
    { const tuft = () => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#000'; const n = 6 + Math.floor(dr() * 6);
        for (let i = 0; i < n; i++) { const a = (dr() - .5) * 2.3, len = 45 + dr() * 70, bend = (dr() - .5) * 40, w0 = 2.2 + dr() * 3.5, bx = 64 + (dr() - .5) * 26, L = [], Rr = [];
          for (let k = 0; k <= 10; k++) { const t = k / 10, x = bx + Math.sin(a) * len * t + Math.cos(a) * bend * t * t, y = 124 - Math.cos(a) * len * t, w = w0 * Math.pow(1 - t, 1.1) * (1 + .25 * Math.sin(t * 9 + i)) + .3; L.push([x - w * Math.cos(a), y - w * Math.sin(a)]); Rr.unshift([x + w * Math.cos(a), y + w * Math.sin(a)]); }
          g.beginPath(); L.concat(Rr).forEach((q, k) => k ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.fill(); }
        for (let i = 0; i < 3; i++) g.fillRect(20 + dr() * 70, 121 + dr() * 4, 8 + dr() * 22, 1.5 + dr() * 2); return paintTex(c); };
      const geo = new T.PlaneGeometry(1, 1); geo.translate(0, .5, 0); const V = 4, per = 80, o = new T.Object3D();
      for (let k = 0; k < V; k++) { const mat = new T.MeshBasicMaterial({ color: 0, map: tuft(), alphaTest: .5, side: T.DoubleSide });
        mat.onBeforeCompile = sh => { sh.vertexShader = 'varying float vFar;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvFar=distance((modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz,cameraPosition)-(38.+9.*fract(sin(dot(instanceMatrix[3].xz,vec2(12.9,78.2)))*43758.5));'); sh.fragmentShader = 'varying float vFar;\n' + sh.fragmentShader.replace('void main() {', 'void main() {\nif(vFar>0.)discard;'); };
        const im = new T.InstancedMesh(geo, mat, per * 2); im.frustumCulled = false; im.userData.layer = 'env'; im.castShadow = !!GR; let i = 0;
        while (i < per) { const r = 12 + dr() * 72, th = dr() * 6.283, x = Math.cos(th) * r, n = Math.sin(th) * r; if ((x > -18 && x < 16 && n > -3.4 && n < 29) || (n > -10.6 && n < -2.6) || Math.hypot(x - 2.6, n + 21) < 6) continue; const sz = .45 + dr() * dr() * 1.3, a = dr() * 3.14;
          for (let q = 0; q < 2; q++) { o.position.copy(v(x, n, -.02)); o.rotation.set(0, a + q * 1.5708, 0); o.scale.setScalar(sz); o.updateMatrix(); im.setMatrixAt(i * 2 + q, o.matrix); } i++; }
        scene.add(im); }
      // scrub in the slab's joints [Abandoned]: small tufts along the joint lines, more of them toward the slab's edges
      { const N = 22, im = new T.InstancedMesh(geo, new T.MeshBasicMaterial({ color: 0, map: tuft(), alphaTest: .5, side: T.DoubleSide }), N * 2); im.frustumCulled = false; im.userData.layer = 'slab'; let i = 0, guard = 0;
        while (i < N && guard++ < 4000) { const onX = dr() < .5, x = onX ? 3.2 * Math.round(-4 + dr() * 7) - .4 : -14.5 + dr() * 23, n = onX ? -1 + dr() * 16 : .2 + 4 * Math.floor(dr() * 4); if (Math.hypot((x + 3) / 12.5, (n - 7) / 9) < .35 + dr() * .75 || (Math.abs(x + 6.8) < 3.4 && Math.abs(n - 11.5) < 1)) continue; const sz = .12 + dr() * .22, a = dr() * 3.14;
          for (let q = 0; q < 2; q++) { o.position.copy(v(x, n, 0)); o.rotation.set(0, a + q * 1.5708, 0); o.scale.setScalar(sz); o.updateMatrix(); im.setMatrixAt(i * 2 + q, o.matrix); } i++; }
        scene.add(im); } }
  },
};
