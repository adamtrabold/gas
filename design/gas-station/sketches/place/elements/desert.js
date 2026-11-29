// ELEMENT 7 (part), THE DESERT FLOOR (elements.md 7). The open ground everything stands on, and the stuff it is made of (dirt).
// The far land, the horizon and the sky have no surface: they are in sky.js. The gravel shoulder beside the road is drawn here, in the dirt's grain.
export default {
  name: 'desert',
  layer: 'ground',                       // 'ground' is never hidden, in any view
  materials: {
    dirt: { mk: 0, paper: 'dirt', paperSize: .45, paperGrey: [1, 0],
      grain: `
          // the gravel shoulder: a strip each side of the road, coarser and a little darker than the dirt
          float sh=smoothstep(1.7,.2,abs(abs(w.y-6.6)-4.2));tm=mo*.2+((dn2(gM*45.)-.5)*clamp(.5/(45.*fwm)-1.,0.,1.)*.55+.07)*sh;pg=mix(.5,pg,lotF);`,
      marks: `
          // dirt: pebbles, and a few flicks across the light
          tx=spots(gM,7.,.16,.13,1.)*step(.3,g);` },
  },
  build(k) {
    const { T, scene, Wg, parts } = k;
    // the ground is cut into 6 m squares: across one huge triangle a place on the ground is only known to within centimetres, and the strokes creep as you move (found by walk.js)
    const ground = new T.Mesh(new T.PlaneGeometry(720, 720, 120, 120), Wg); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
    parts.ground = ground;
  },
};
