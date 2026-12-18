// ELEMENT 7 (part), THE DESERT FLOOR (elements.md 7). The open ground everything stands on, and the stuff it is made of (dirt).
// The far land, the horizon and the sky have no surface: they are in sky.js. The gravel shoulder beside the road is drawn here, in the dirt's grain.
export default {
  name: 'desert',
  layer: 'ground',                       // 'ground' is never hidden, in any view
  materials: {
    dirt: { mk: 0, paper: 'dirt', paperSize: .45, paperGrey: [1, 0],
      grain: `
          #define DIRTDAY .45
          // the gravel shoulder: a strip each side of the road, coarser and a little darker than the dirt
          float sh=smoothstep(1.7,.2,abs(abs(w.y-6.6)-4.2));tm=mo*.2+((dn2(gM*45.)-.5)*clamp(.5/(45.*fwm)-1.,0.,1.)*.55+.07)*sh;pg=mix(.5,pg,lotF);
          // by day, with the surface grain (owner.md 49; look-judge-4): the dirt's own matter at a scale you can see, so the biggest field in the frame is not one even speckle:
          // patches of darker ground about a metre across, and pebbles a few centimetres, each a clump of grain on its place; and the dirt a step darker than the lit walls and slab (DIRTDAY), so the ground is its own value. (Not at night: night was kept as he saw it)
          if(sgOn>.5&&nightU<.5){float pf=clamp(.5/(14.*fwm)-1.,0.,1.);vec2 pc=floor(gM*14.),pr=fract(gM*14.)-.5-(vec2(dh2(pc),dh2(pc+3.7))-.5)*.4;float pb=step(.8,dh2(pc+9.1))*smoothstep(.3,.2,length(pr))*pf;
            float pa=dn2(gM*1.1+2.)*.6+dn2(gM*3.3)*.4;tm+=(DIRTDAY+smoothstep(.48,.7,pa)*.3-.09+pb*.5)*(1.-sh)*lotF;}`,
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
