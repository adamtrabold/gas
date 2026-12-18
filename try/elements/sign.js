// ELEMENT 5, THE SIGN (elements.md 5). At the road, straight in front of the door. 12 m. NOT DRAWN IN THE NEW HAND YET, and hidden in every one of the owner's views: only behind #team.
const bulbs = [];
export default {
  name: 'sign',
  layer: 'rest',
  solid: k => k.VIEW === 'slab' ? [] : [[0, 0, .6]],   // its pole
  build(k) {
    const { T, num, DUSK, scene, v, Wt, Wp, K, LIT, box, plane, label, rod } = k;
    // it has depth: the letter cabinets are 0.6 m deep and the arrow is a slab. his name and nothing else ("Gas is unnecessary.")
    const SIGN = new T.Group(); scene.add(SIGN); const STOP = 12;
    { rod(.14, .14, STOP, 0, 0, 0, Wp, SIGN);
      const LF = 'bold 440px "DejaVu Sans",sans-serif';
      'TRABOLD'.split('').forEach((ch, i) => { const z = STOP - .84 - i * .84; box(.82, .6, .82, -.6, 0, z - .41, Wt, SIGN); const on = !DUSK || i < num('letters', 4); plane(.8, .8, -.6, -.305, z, on ? label(ch, 1, 1, LF) : K, SIGN); plane(.8, .8, -.6, .305, z, on ? label(ch, 1, 1, LF) : K, SIGN, Math.PI); });
      const sh = new T.Shape(); [[-.42, 0], [-.42, -4.6], [-1.25, -4.6], [0, -6.9], [1.25, -4.6], [.42, -4.6], [.42, 0], [0, -.9]].forEach((q, i) => i ? sh.lineTo(q[0], q[1]) : sh.moveTo(q[0], q[1]));
      const ag = new T.ExtrudeGeometry(sh, { depth: .34, bevelEnabled: false }); ag.translate(0, 0, -.17);
      const a = new T.Mesh(ag, K); a.position.copy(v(.75, 0, STOP - .9)); a.rotation.z = .1; SIGN.add(a);
      const ac = new T.Mesh(ag, new T.MeshLambertMaterial({ colorWrite: false, depthWrite: false })); ac.position.copy(a.position); ac.rotation.z = .1; ac.castShadow = true; SIGN.add(ac);
      for (let i = 0; i < 8; i++) for (let k = 0; k < 2; k++) { const r = new T.Mesh(new T.BoxGeometry(i % 2 ? 1.0 : 1.9, .05, .05), K); r.position.copy(v(0, 0, STOP + .55)); r.rotation.z = i * Math.PI / 8; if (k) r.rotation.y = Math.PI / 2; SIGN.add(r); } }
    for (let s = .45; s < 6.6; s += .56) { const hw = s < 4.6 ? .42 : 1.25 * (6.9 - s) / 2.3; [-1, 1].forEach(k => [-1, 1].forEach(face => { const b = new T.Mesh(new T.SphereGeometry(.085, 8, 6), LIT); const w = k * Math.max(.05, hw - .14), c = Math.cos(.1), sn = Math.sin(.1); b.position.copy(v(.75 + sn * s + c * w, face * .2, STOP - .9 - c * s + sn * w)); b.userData.s = s / 6.9; SIGN.add(b); bulbs.push(b); })); }
  },
  frame(k) { bulbs.forEach(b => { b.visible = !k.SOLO; b.scale.setScalar(k.NIGHT ? 1 : .55); }); },
};
