// ELEMENT 3, THE CANOPY (elements.md 3). As he chose it (owner.md 72; concepts/building/b-2.png and base.png, drawn by b3d.js): over the pumps in front of the office, at the east end,
// running out of the building's own roof edge: one flat roof, 0.9 m deep, with the same edge band and its two faded stripes (the band is building.js's `roofedge`), the underside stained.
// Two stout round steel posts, 0.32 m, each with two ring collars near the top and a plinth (the Richfield's ringed posts, base.png), rusted. Three lamps underneath, as before: one working,
// one dead, one gone (PROPOSED). The canopy lamp is the one light: a bulb under an enamel shade, lit at night. `oldbuilding` in the address builds the canopy before it (buildOld, below, unchanged).
// THE GLOW round the working lamp is asked for by radio-tower.js (it goes with the tower: `notower`), at k.parts.canopyLamp. See elements.md 3.
const OLD = /oldbuilding/i.test(location.hash + location.search);
const CX0 = -11.6, CX1 = -2.2, CN0 = 8.4, CZ = 3.9, CFH = .46;                                         // the canopy before (oldbuilding)
const C = { x0: -2.0, x1: 7.15, n0: 9.0, n1: 15.85, xb: -6.8, z: 3.5, top: 4.4, posts: [[-1.3, 9.7], [6.3, 9.7]], lamps: [[.3, 'dead'], [2.9, 'on'], [5.5, 'gone']], ln: 12.5 };   // b3d.js: C, POSTS, ZB, ZT. xb: where the raked west side meets the building's roof edge, over the pier between the bays (owner.md 106; PROPOSED). lamps: as before, the working one over the island, half a metre behind the pumps
let lampAt = null;
export default {
  name: 'canopy',
  shownIn: ['together', 'place'],
  view: { study: 'together', hide: ['pumps', 'slab', 'shell'], orbit: OLD ? [-6.9, 2.3, -12.2, 21, 8, 32, .6, .07] : [2.6, 2.3, -12.4, 21, 8, 32, .6, .07] },
  solid: k => k.VIEW === 'slab' ? [] : k.OLDB ? [[CX0 + .5, CN0 + .4, .45], [CX1 - .5, CN0 + .4, .45]] : C.posts.map(([x, n]) => [x, n, .5]),   // its two posts (not in #team-slab, as before)
  materials: {
    fascia: { mk: 8, paper: 'plaster', paperSize: .5, paperGrey: [.55, -.1],
      grain: `
          float yb=vWp.y-cbTop.x,fy=max(fwidth(yb),1e-6),bnd=max(smoothstep(.07-fy,.07,yb)*smoothstep(.16+fy,.16,yb),smoothstep(.24-fy,.24,yb)*smoothstep(.37+fy,.37,yb)),left=smoothstep(.5,.62,dn2(gM*vec2(1.7,9.))*.55+dn2(gM*vec2(7.,31.))*.45),pe=dn2(gM*1.6)*.7+dn2(gM*6.)*.3;
            tm=mo*.08+bnd*left*.45+smoothstep(.56,.6,pe)*.16;`,
      marks: `
          float yb=vWp.y-cbTop.x,fy=max(fwidth(yb),1e-6),bnd=max(smoothstep(.07-fy,.07,yb)*smoothstep(.16+fy,.16,yb),smoothstep(.24-fy,.24,yb)*smoothstep(.37+fy,.37,yb));   // the fascia: two painted stripes, faded almost to nothing, and paint peeling
            float left=step(.6,dn2(gM*vec2(1.7,9.))*.55+dn2(gM*vec2(7.,31.))*.45);tx=spots(gM,1.9,bnd*left*.95,.36,47.);                                             // what is left of a stripe is a band of packed dots, not a slab of black
            float pe=dn2(gM*1.6)*.7+dn2(gM*6.)*.3;tx=max(tx,spots(gM,2.6,smoothstep(.56,.7,pe)*.75,.3,44.));tx=max(tx,spots(gM,6.,.14,.12,2.));   // peeling: where the paint has gone, the bare stuff shows as close dots` },
  },
  // THE DIALS (README.md, "Controls"): the canopy lamp, the one that works. Night only. Its light is in the scene only if it is on at load, so a lamp that starts off stays off (turning a light on rebuilds every shader)
  controls(k) { const L = this.light; if (!L || !L.visible || !k.NIGHT) return []; const I0 = L.intensity, D0 = L.distance;
    return [{ group: 'lamps', label: 'lamps', order: 11, dials: [
      { id: 'canopy-strength', label: 'canopy lamp: strength', min: 0, max: 4, step: .05, value: 1, format: v => v === 1 ? 'as now' : 'x' + v.toFixed(2), set: v => { L.intensity = I0 * v; } },
      { id: 'canopy-reach', label: 'canopy lamp: how far it reaches', min: 2, max: 40, step: .5, value: D0, format: v => v + ' m', set: v => { L.distance = v; } } ] }]; },
  build(k) {
    if (k.OLDB) return buildOld(k);
    const { T, num, TEAM, TOG, NIGHT, RAD, SU, inkMat, scene, v, K, LIT, lamp } = k;
    SU.cRect.value.set(C.x0, C.x1, -C.n1, -C.n0); SU.cbTop.value.setX(C.z);
    const Wedge = inkMat('roofedge', { tone: .9, thing: 2 }), Wund = inkMat('plaster', { tone: num('und', 1.2), thing: 2, stain: 1, fine: .75, under: num('under', .5) }), Wroof = inkMat('plaster', { thing: 2 }),
      Wpost = inkMat('steel', { tone: .8, vert: true, round: [1.0, C.z], fine: .6, thing: 1, rust: 1 }), Wlm = inkMat('steel', { tone: .4, thing: 2, fine: .6, round: [.6, .2] }), Wsh = inkMat('steel', { tone: .7, thing: 2, fine: .6, round: [1.3, .2] });
    // THE SEAL (owner.md 107, 108: "light coming between the canopy and the building"). Three draws a one-sided face's shadow from its back, so the roof's top and its edge band, whose fronts face the sun,
    // cast nothing: only the underside did, at 3.5 m, level with the top of the front wall. The sun's shadow lets anything within about half a metre of its caster go lit (core/lights.js: bias -.0012 of a 400 m range),
    // so the sun slid in under the underside and lit the top 0.2 m of the front wall: a pale strip. Both faces of the top and the band now cast, so the shadow starts 0.9 m higher, as a solid roof's would
    Wroof.shadowSide = Wedge.shadowSide = T.DoubleSide;
    const G = {}, at = (g, x, n, u) => g.translate(x, u, -n), add = (key, g) => (G[key] ||= []).push(g);
    const pl = (key, w, h, x, n, u, rx, ry) => { const g = new T.PlaneGeometry(w, h); if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); add(key, at(g, x, n, u)); };
    const cyl = (key, r0, r1, h, x, n, u, open) => add(key, at(new T.CylinderGeometry(r0, r1, h, 28, 1, !!open), x, n, u + h / 2));
    // the roof: one with the building's (owner.md 5, 106: "connected"). Three edge faces (the fourth runs into the building's edge), the top, the underside. Its west side is raked (PROPOSED):
    // it leaves the building's roof edge over the pier between the bays (C.xb) and runs out to the front corner, so the building's band visibly turns and carries on as the canopy's,
    // seen from where you arrive and from the front left (the DKNG poster's canopy running out of the building, inspo 30). The east side runs on in line with the building's east end.
    const w = C.x1 - C.x0, d = C.n1 - C.n0, cx = (C.x0 + C.x1) / 2, cn = (C.n0 + C.n1) / 2, cu = (C.z + C.top) / 2, h = C.top - C.z, rk = Math.hypot(C.x0 - C.xb, d);
    pl('edge', w, h, cx, C.n0, cu); pl('edge', rk, h, (C.x0 + C.xb) / 2, cn, cu, 0, Math.atan2(-d, C.x0 - C.xb)); pl('edge', d, h, C.x1, cn, cu, 0, Math.PI / 2);
    const plan = s => new T.ShapeGeometry(new T.Shape([[C.x0, C.n0], [C.x1, C.n0], [C.x1, C.n1], [C.xb, C.n1]].map(([x, n]) => new T.Vector2(x, s * n))));
    { const g = plan(1); g.rotateX(-Math.PI / 2); add('roof', g.translate(0, C.top, 0)); } { const g = plan(-1); g.rotateX(Math.PI / 2); add('und', g.translate(0, C.z, 0)); }
    // the posts: a shaft, two ring collars near the top (b3d.js: 2.7 to 2.84 m and 3.0 to 3.14 m), a plinth
    C.posts.forEach(([x, n]) => { cyl('post', .16, .16, C.z, x, n, 0); cyl('post', .26, .26, .14, x, n, 2.7); cyl('post', .3, .3, .14, x, n, 3.0); cyl('post', .26, .26, .3, x, n, 0); });
    // the lamps: a plate, a stem, an enamel shade, a bulb. west: dead (no bulb). middle: the one that works. east: gone, a stub of flex
    C.lamps.forEach(([x, st]) => { cyl('lm', .05, .05, .025, x, C.ln, C.z - .025); if (st === 'gone') { cyl('flex', .007, .007, .17, x, C.ln, C.z - .195); return; }
      cyl('lm', .012, .012, .3, x, C.ln, C.z - .325); cyl('shade', .05, .22, .11, x, C.ln, C.z - .435, true); if (st === 'on') lampAt = [x, C.ln, C.z - .46]; });
    const MAT = { edge: Wedge, roof: Wroof, und: Wund, post: Wpost, lm: Wlm, shade: Wsh, flex: K };
    for (const [key, gs] of Object.entries(G)) { const m = new T.Mesh(merge(T, gs), MAT[key]); m.castShadow = true; m.receiveShadow = key !== 'flex'; if (key === 'shade') Wsh.side = T.DoubleSide; scene.add(m); }
    const bulb = new T.Mesh(new T.SphereGeometry(.07, 20, 12), LIT); bulb.position.copy(v(...lampAt)); scene.add(bulb);
    // the canopy lamp, lit from below at night. (the bulb hangs 0.4 m lower than the old canopy's did, so its strength is less by the square of that, for the same pool on the ground)
    const canLamp = new T.SpotLight(0xffffff, 0, num('lampreach', 11), num('lampcone', 64) * RAD, num('lamppen', .45), 2); canLamp.position.copy(v(...lampAt)); canLamp.target.position.copy(v(lampAt[0], lampAt[1], 0)); canLamp.castShadow = true; canLamp.shadow.mapSize.set(1024, 1024); canLamp.shadow.camera.near = .08; canLamp.shadow.bias = -.002; canLamp.shadow.radius = 4; scene.add(canLamp, canLamp.target);   // lights.md: a bulb under an enamel shade, a spread downward
    const CANOPY = NIGHT && num('canopy', 1) && (TEAM || TOG); if (NIGHT) canLamp.intensity = CANOPY ? num('lampi', 55 * (lampAt[2] / 3.44) ** 2) : 0; bulb.material = CANOPY ? LIT : inkMat('glass', { tone: .9, thing: 2, round: [.44, .22], fine: .6 });
    canLamp.visible = canLamp.intensity > 0;   // a light that is off is taken out of the list
    lamp(canLamp, 16); this.light = canLamp;
    k.parts.canopyLamp = lampAt;   // where the working bulb hangs, for anything that glows with it
  }
};

// many geometries of one stuff into one (position, normal, uv)
function merge(T, gs) { const q = gs.map(g => g.index ? g.toNonIndexed() : g), g = new T.BufferGeometry();
  ['position', 'normal', 'uv'].forEach(a => { const n = q.reduce((s, x) => s + x.attributes[a].array.length, 0), arr = new Float32Array(n); let o = 0; q.forEach(x => { arr.set(x.attributes[a].array, o); o += x.attributes[a].array.length; }); g.setAttribute(a, new T.BufferAttribute(arr, a === 'uv' ? 2 : 3)); });
  return g; }

// THE CANOPY BEFORE (`oldbuilding`), as it was: a flat roof slab joined to the building at the west end; a fascia band round the edge with two stripes, faded almost to nothing and peeling;
// two thin posts, rusted; lamps underneath (one working, one dead, one gone: PROPOSED). Its underside is stained (PROPOSED).
function buildOld(k) {
  const { T, num, TEAM, TOG, PICK, GR, FN, RAD, NIGHT, SU, inkMat, scene, v, K, LIT, rod, lamp } = k;
  let canBulb; SU.cRect.value.set(CX0, CX1, -FN, -CN0); SU.cbTop.value.setX(CZ);
  { const Wfas = inkMat('fascia', { tone: .9, thing: 2 }), Wund = inkMat('plaster', { tone: num('und', 1.2), thing: 2, stain: 1, fine: .75, under: num('under', .5) }), Wroof = inkMat('plaster', { thing: 2 }), Wpost = inkMat('steel', { tone: .8, vert: true, round: [.38, CZ], fine: .6, thing: 1, rust: 1 }), Wlm = inkMat('steel', { tone: .4, thing: 2, fine: .6, round: [.6, .2] });
    const c = new T.Mesh(new T.BoxGeometry(CX1 - CX0, CFH, FN - CN0), [Wfas, Wfas, Wroof, Wund, Wfas, Wfas]); c.position.copy(v((CX0 + CX1) / 2, (CN0 + FN) / 2, CZ + CFH / 2)); c.castShadow = true; c.receiveShadow = !PICK || !!GR; scene.add(c);
    [[CX0 + .5, CN0 + .4], [CX1 - .5, CN0 + .4]].forEach(([x, n]) => rod(.055, .055, CZ, x, n, 0, Wpost));
    // the lamps: a plate, a stem, an enamel shade, a bulb. west: dead (no bulb). middle: the one that works. east: gone, a stub of flex
    [[-9.4, 'dead'], [-6.8, 'on'], [-4.2, 'gone']].forEach(([x, st]) => { rod(.05, .05, .025, x, 12, CZ - .025, Wlm); if (st === 'gone') { rod(.007, .007, .17, x, 12, CZ - .195, K); return; }
      rod(.012, .012, .3, x, 12, CZ - .325, Wlm); const sh = new T.Mesh(new T.CylinderGeometry(.05, .22, .11, 30, 1, true), inkMat('steel', { tone: .7, thing: 2, fine: .6, round: [1.3, .2] })); sh.material.side = T.DoubleSide; sh.position.copy(v(x, 12, CZ - .38)); sh.castShadow = true; scene.add(sh);
      if (st === 'on') { const b = new T.Mesh(new T.SphereGeometry(.07, 20, 12), LIT); b.position.copy(v(x, 12, CZ - .46)); scene.add(b); canBulb = b; } }); }
  // the canopy lamp, lit from below at night
  const canLamp = new T.SpotLight(0xffffff, 0, num('lampreach', 11), num('lampcone', 64) * RAD, num('lamppen', .45), 2); canLamp.position.copy(v(-6.8, 12, CZ - .46)); canLamp.target.position.copy(v(-6.8, 12, 0)); canLamp.castShadow = true; canLamp.shadow.mapSize.set(1024, 1024); canLamp.shadow.camera.near = .08; canLamp.shadow.bias = -.002; canLamp.shadow.radius = 4; scene.add(canLamp, canLamp.target);   // lights.md: a bulb under an enamel shade, a spread downward. a weak pool that falls off within a few metres and spills about 2 m beyond the canopy's edge. beyond it, only the moon
  const CANOPY = NIGHT && num('canopy', 1) && (TEAM || TOG); if (NIGHT) canLamp.intensity = CANOPY ? num('lampi', 55) : 0; canBulb.material = CANOPY ? LIT : inkMat('glass', { tone: .9, thing: 2, round: [.44, .22], fine: .6 });
  canLamp.visible = canLamp.intensity > 0;   // a light that is off is taken out of the list: otherwise three still draws its shadow map and runs it in every pixel
  lamp(canLamp, 16);
}
