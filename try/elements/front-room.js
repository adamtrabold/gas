// ELEMENTS 13 AND 14, THE FRONT ROOM AND THE THINGS IN IT (elements.md 13, 14): the counter, register, cooler, shelf, clock, jacket, pull cord, and the lights you switch on.
// Earlier hand: only behind #team. It is built onto the partition group the building made (k.parts.inner).
export default {
  name: 'front-room',
  layer: 'rest',
  build(k) {
    const { T, num, TEAM, FN, BN, WT, AX0, AX1, scene, v, Wm, Wt, Wd, K, LIT, parts, box, plane, lamp } = k;
    const { inner } = parts;
    const tube = new T.PointLight(0xffffff, 0, 4.6, 1.1); tube.position.copy(v(.6, 21.45, 2.35)); tube.castShadow = true; tube.shadow.bias = -.004; scene.add(tube);               // the cord by the door: the counter and little else
    plane(1.4, .1, .6, 21.45, 2.42, LIT, inner).rotation.x = Math.PI / 2;
    box(6.4, .7, 1.02, .6, 21.4, 0, Wm, inner);                                                                                 // the counter, across the back
    [[-.95, .56, .46], [-.1, .09, .11], [.38, .12, .08], [.98, .36, .22]].forEach(([x, w, h]) => box(w, .3, h, x, 21.3, 1.02, Wt, inner));   // register, cup, bell, radio
    box(.9, .7, 1.9, -4.3, 18.6, 0, Wd, inner); const cooler = new T.PointLight(0xffffff, 0, 3.4, 1.2); cooler.position.copy(v(-3.5, 18.6, 1.2)); scene.add(cooler); const coolGlow = plane(.6, 1.5, -3.84, 18.6, 1.05, K, inner, Math.PI / 2);   // the cooler, against the partition
    const mouth = new T.PointLight(0xffffff, 0, 3.2, 1.2); mouth.position.copy(v((AX0 + AX1) / 2, BN - .7, 2.75)); scene.add(mouth); plane(.3, .3, (AX0 + AX1) / 2, BN - .7, 2.9, LIT, inner).rotation.x = Math.PI / 2;   // the attendant's light at the mouth of the aisle: on when you came
    { const j = new T.Shape(); [[-.12, 0], [-.42, -.22], [-.36, -.95], [.36, -.95], [.42, -.22], [.12, 0]].forEach((q, i) => i ? j.lineTo(q[0], q[1]) : j.moveTo(q[0], q[1])); const m = new T.Mesh(new T.ShapeGeometry(j), new T.MeshBasicMaterial({ color: 0, side: T.DoubleSide })); m.position.copy(v(1.75, BN - WT - .03, 2.05)); m.rotation.y = Math.PI; inner.add(m); }   // the jacket on its hook
    { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256); g.lineWidth = 14; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke(); g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 50); g.moveTo(128, 128); g.lineTo(180, 150); g.stroke(); const tx = new T.CanvasTexture(c); tx.colorSpace = T.NoColorSpace; plane(.44, .44, 3.55, FN + WT + .02, 1.75, new T.MeshBasicMaterial({ map: tx }), inner, Math.PI); }
    plane(2.7, 1.45, -.35, BN - WT - .03, 2.0, K, inner);                                                                // the shelf recess is ink; the stock stands in it
    for (let lv = 0; lv < 3; lv++) { box(2.7, .28, .04, -.35, BN - WT - .16, 1.3 + lv * .46, Wt, inner); for (let k = 0; k < 9; k++) { const h = .14 + ((k * 7 + lv * 3) % 5) * .05; if ((k + lv) % 4 === 3) continue; box(.2, .2, h, -1.55 + k * .3, BN - WT - .16, 1.34 + lv * .46, Wt, inner); } }
    box(.02, .02, .7, .9, 16.9, 2.2, K, inner); box(.07, .07, .07, .9, 16.9, 2.14, K, inner);                                 // the pull cord, a step inside the door
    const TUBE = num('tube', 0), COOL = num('cooler', 0), MOUTH = num('mouth', TEAM ? 1 : 0);
    tube.intensity = TUBE ? 9 : 0; cooler.intensity = COOL ? 5 : 0; if (COOL) coolGlow.material = LIT; mouth.intensity = MOUTH ? 4 : 0;
    [tube, cooler, mouth].forEach(l => { l.visible = l.intensity > 0; });   // a light that is off is taken out of the list: otherwise three still draws its shadow map and runs it in every pixel
    lamp(tube, 4.6); lamp(cooler, 3.4); lamp(mouth, 3.2);
  },
};
