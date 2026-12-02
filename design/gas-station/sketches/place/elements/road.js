// ELEMENT 6, THE ROAD (elements.md 6). Two-lane blacktop running east and west between you and the sign: 6.4 m wide, centre 6.6 m south of the sign.
// Its lines, cracks, patches and creeping sand are its matter (blacktop, below). The fence and the poles along it are fence.js and poles.js.
export default {
  name: 'road',
  shownIn: ['place'],
  materials: {
    blacktop: { mk: 3, paper: 'blacktop', paperSize: .8, paperGrey: [1, 0],
      grain: `
          float f70=clamp(.5/(70.*fwm)-1.,0.,1.),rz=w.y-6.6,lw=max(fwidth(rz),1e-6);tm=mo*.34+(dn2(gM*70.)-.5)*f70*.3;pg=mix(.5,pg,lotF);   // THE ROAD: two-lane blacktop, an edge line each side, a centre line in dashes, all worn thin; cracked and patched; sand creeping in from the shoulders
            float wornL=smoothstep(.34,.56,dn2(vec2(w.x*.9,rz*14.))*.6+dn2(w*7.)*.4);lt=max(smoothstep(.055+lw,.055,abs(abs(rz)-2.85)),smoothstep(.055+lw,.055,abs(rz))*step(mod(w.x,12.285714),3.2))*wornL;
            float cv=crk(w*1.7),cw=max(fwidth(cv),1e-6);ln=clamp(.42*pxs-cv/cw+.5,0.,1.)*step(.42,dn2(w*.21+4.))*smoothstep(.4,.15,cw)*lotF;tm+=.13*step(.8,dh2(floor(vec2(w.x/9.,rz/3.2+.5))))*lotF;
            lt=max(lt,.75*smoothstep(2.3,3.3,abs(rz)+(dn2(vec2(w.x*.35,rz))-.5)*1.6*lotF));`,
      marks: `
          // blacktop: aggregate, and the drag of tyres along it
          tx=spots(gP,4.5,.4,.2,4.);tx=max(tx,fam(gP,.34,.22,9.,7.,g));` },
  },
  build(k) {
    const { T, scene, v, Wr } = k;
    // the road: worn blacktop, a band of long dry strokes running east and west between you and the sign
    { const r = new T.Mesh(new T.PlaneGeometry(720, 6.4, 120, 2), Wr); r.rotation.x = -Math.PI / 2; r.position.copy(v(0, -6.6, .006)); r.receiveShadow = true; r.userData.edgeN = true; scene.add(r); }
  },
};
