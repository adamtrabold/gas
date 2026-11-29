// ELEMENT 3, THE CANOPY (elements.md 3). Parts, and nothing else: a flat roof slab joined to the building; a fascia band round the edge with two stripes, faded almost to nothing and peeling;
// two thin posts, rusted; lamps underneath (one working, one dead, one gone: PROPOSED). Its underside is stained (PROPOSED). It is a thing: drawn once, in dots. It takes no shade; it makes it.
const CX0 = -11.6, CX1 = -2.2, CN0 = 8.4, CZ = 3.9, CFH = .46;
export default {
  name: 'canopy',
  shownIn: ['together', 'place'],
  view: { study: 'together', hide: ['pumps', 'slab', 'shell'], orbit: [-6.9, 2.3, -12.2, 21, 8, 32, .6, .07] },
  solid: k => k.VIEW === 'slab' ? [] : [[CX0 + .5, CN0 + .4, .45], [CX1 - .5, CN0 + .4, .45]],   // its two posts (not in #team-slab, as before)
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
  build(k) {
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
  },
};
