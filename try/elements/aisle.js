// ELEMENT 15, THE AISLE (elements.md 15): longer than the building, shelved both sides, a payphone and the back door at the end. Earlier hand: only behind #team, and only there once you are inside.
let aisle, AISLEON; const aisleLights = [];
export default {
  name: 'aisle',
  layer: 'rest',
  build(k) {
    const { T, num, BN, WT, AX0, AX1, ALEN, scene, v, Wa, K, LIT, box, plane, lamp } = k;
    aisle = new T.Group(); scene.add(aisle);
    box(WT, ALEN, 3.2, AX0 - WT / 2, BN + ALEN / 2, 0, Wa, aisle); box(WT, ALEN, 3.2, AX1 + WT / 2, BN + ALEN / 2, 0, Wa, aisle); box(AX1 - AX0 + .5, ALEN, .2, (AX0 + AX1) / 2, BN + ALEN / 2, 3.2, Wa, aisle); box(AX1 - AX0, WT, 3.2, (AX0 + AX1) / 2, BN + ALEN + WT / 2, 0, Wa, aisle);
    for (let b = 0; b < 14; b++) { const n0 = BN + b * 2;
      [AX0 + .2, AX1 - .2].forEach((x, side) => { for (let lv = 0; lv < 5; lv++) { box(.36, 1.9, .04, x, n0 + 1, .3 + lv * .5, Wa, aisle); if (b < 6) for (let k = 0; k < 5; k++) { if ((k * 3 + lv * 5 + b * 7 + side) % (b < 3 ? 6 : 3) === 0) continue; const h = .16 + ((k * 5 + lv + b) % 4) * .07; box(.26, .26, h, x, n0 + .3 + k * .36, .34 + lv * .5, Wa, aisle); } } box(.06, .06, 2.8, x, n0, 0, Wa, aisle); });
      if (b % 3 === 1) { const l = new T.PointLight(0xffffff, 0, 5.2, 1.3); l.position.copy(v((AX0 + AX1) / 2, n0 + 1, 2.9)); aisle.add(l); aisleLights.push(l); plane(.9, .1, (AX0 + AX1) / 2, n0 + 1, 3.18, LIT, aisle).rotation.x = Math.PI / 2; } }
    box(.5, .16, .9, AX0 + .3, BN + ALEN - .6, 1.0, Wa, aisle); plane(1.0, 2.2, AX1 - .65, BN + ALEN - .02, 1.1, K, aisle);        // the payphone, and the back door
    const payLamp = new T.PointLight(0xffffff, 0, 3, 1.2); payLamp.position.copy(v(AX0 + .7, BN + ALEN - .9, 2.2)); aisle.add(payLamp); plane(.2, .2, AX0 + .3, BN + ALEN - .6, 2.05, LIT, aisle).rotation.x = Math.PI / 2;
    AISLEON = num('aislelights', 0); payLamp.intensity = 3;
    aisleLights.forEach(l => lamp(l, 5.2, you => you.inside)); lamp(payLamp, 3, you => you.inside);
  },
  frame(k, you) { aisle.visible = you.inside; aisleLights.forEach((l, i) => l.intensity = you.inside && (AISLEON === 1 || AISLEON === 2 && i < 2) ? 9 : 0); },
};
