// ELEMENT 2, THE SLAB AND THE ISLAND (elements.md 2). Concrete forecourt from the road edge to the front wall; joints between the slabs; a raised island with a kerb; the bell line (below).
// Abandoned: cracked, broken at the edges and giving way to dirt, scrub in the joints, sand against the kerb and the wall, old stains. It has no shading of its own: it is where the light writes.
// the island, and where cars stood by it (core/plan.js: IX, IN; read here from the address because the stuff below is fixed before anything is built). `oldbuilding`: as before, at the west end
const OLD = /oldbuilding/i.test(location.hash + location.search), I = OLD ? { x: -6.8, n: 11.5, hw: 3.1, hd: .75 } : { x: 2.9, n: 12, hw: 1.7, hd: .4 }, f = q => q.toFixed(2);
const KC = `vec2(${f(I.x)},${f(-I.n)})`, KH = `vec2(${f(I.hw)},${f(I.hd)})`, OIL = `vec2(${f(I.x)},${f(-(I.n - 1.3))})`;
export default {
  name: 'slab',
  shownIn: ['slab', 'together', 'place'],
  view: { study: 'slab', hide: ['pumps'], orbit: [-3, 0, -8.6, 31, 9, 46, .5, .42] },
  materials: {
    concrete: { mk: 2, paper: 'concrete', paperSize: .6, paperGrey: [.45, -.2],
      grain: `
          float up=step(.9,nW.y),st=smoothstep(.5,.74,dn2(w*.42+11.)*.7+dn2(w*2.3)*.3);tm=mo*.14;
            if(kerbOn>.5){vec2 dk=abs(w-kerbR.xy)-kerbR.zw;float d=max(dk.x,dk.y)+.11;ln=max(ln,clamp(.55*pxs-abs(d)/max(fwidth(d),1e-6)+.5,0.,1.)*step(.25,dn2(w*5.))*up);st=max(st,.5*smoothstep(.5,.7,dn2(w*3.1)));}
            if(slabOn>.5){float e=min(min(w.x-slabR.x,slabR.y-w.x),min(w.y-slabR.z,slabR.w-w.y))-dn2(w*.45)*1.3-dn2(w*2.1)*.4+.25;
              ln=max(ln,max(ruled(w.x+.4,3.2,.007,dn2(w*vec2(9.,.7))),ruled(w.y+.2,4.,.007,dn2(w.yx*vec2(9.,.7)))));float cv=crk(w),cw=max(fwidth(cv),1e-6);
              ln=max(ln,clamp(.42*pxs-cv/cw+.5,0.,1.)*step(.6-.34*smoothstep(3.5,.3,e),dn2(w*.3+4.))*step(.3,dn2(w*2.3+1.))*smoothstep(.4,.15,cw));
              tm+=.3*smoothstep(.5,.0,e);
              vec2 di=abs(w-${KC})-${KH};float dkb=length(max(di,0.)),sand=max(smoothstep(.75,.15,dkb+(dn2(w*.7)-.5)*1.1),smoothstep(1.3,.3,w.y+16.+(dn2(w*.5+2.)-.5)*1.6));
              st=max(st,smoothstep(1.7,.2,length((w-${OIL})*vec2(.3,1.)))*.8*smoothstep(.3,.6,dn2(w*1.9)));ln*=1.-sand;st*=1.-sand;tm-=sand*.1;}
            tm+=st*.2;`,
      marks: `
          vec2 w=vWp.xz;float up=step(.9,nW.y);tx=spots(gM,5.,.15,.12,3.);                                                                    // concrete: pits everywhere
            float st=smoothstep(.56,.74,dn2(w*.42+11.)*.7+dn2(w*2.3)*.3);                                                                                       // old stains: patches of closer dots
            if(kerbOn>.5){vec2 dk=abs(w-kerbR.xy)-kerbR.zw;float d=max(dk.x,dk.y)+.11;tx=max(tx,clamp(.55*pxs-abs(d)/max(fwidth(d),1e-6)+.5,0.,1.)*step(.25,dn2(w*5.))*up);st=max(st,.5*step(.6,dn2(w*3.1)));}   // the island: the line of its kerb stones, and drips
            if(slabOn>.5){float e=min(min(w.x-slabR.x,slabR.y-w.x),min(w.y-slabR.z,slabR.w-w.y))-dn2(w*.45)*1.3-dn2(w*2.1)*.4+.25;
              tx=max(tx,max(ruled(w.x+.4,3.2,.007,dn2(w*vec2(9.,.7))),ruled(w.y+.2,4.,.007,dn2(w.yx*vec2(9.,.7)))));                                                        // joints between the slabs
              float cv=crk(w),cw=max(fwidth(cv),1e-6);
              tx=max(tx,clamp(.42*pxs-cv/cw+.5,0.,1.)*step(.6-.34*smoothstep(3.5,.3,e),dn2(w*.3+4.))*step(.3,dn2(w*2.3+1.))*smoothstep(.4,.15,cw));                                  // cracks: more of them toward the edges
              tx=max(tx,clamp(.9*pxs-e/max(fwidth(e),1e-6)+.5,0.,1.)*step(.2,dn2(w*2.7)));                                                                       // the broken edge itself
              vec2 di=abs(w-${KC})-${KH};float dkb=length(max(di,0.)),sand=max(smoothstep(.75,.15,dkb+(dn2(w*.7)-.5)*1.1),smoothstep(1.3,.3,w.y+16.+(dn2(w*.5+2.)-.5)*1.6));   // sand drifted against the kerb and the wall: nothing shows through it, and its edge is a scatter of fine dots
              st=max(st,smoothstep(1.7,.2,length((w-${OIL})*vec2(.3,1.)))*.55*step(.35,dn2(w*1.9)));                                                 // where cars stood by the island: oil
              tx=max(tx,spots(gM,2.8,st*.5,.3,41.))*(1.-sand);tx=max(tx,spots(gM,3.,sand*(1.-sand)*2.2,.2,43.));}
            else tx=max(tx,spots(gM,2.8,st*.5,.3,41.));` },
  },
  build(k) {
    const { T, inkMat, scene, v, box } = k;
    const SLAB = [-15.5, 9.5, -19, 2];
    { const s = new T.Mesh(new T.PlaneGeometry(SLAB[1] - SLAB[0], 18.5, 25, 18), inkMat('concrete', { slab: SLAB })); s.rotation.x = -Math.PI / 2; s.position.copy(v((SLAB[0] + SLAB[1]) / 2, 7.25, .004)); s.receiveShadow = true; scene.add(s); }
    box(I.hw * 2, I.hd * 2, .14, I.x, I.n, 0, inkMat('concrete', { kerb: [I.x, -I.n, I.hw, I.hd] }));   // the island (b3d.js: 3.4 m by 0.8 m)
    { const c = new T.CatmullRomCurve3((OLD ? [[-12.6, 9.1], [-10, 9.26], [-7.5, 9.12], [-5, 9.3], [-2.6, 9.18], [-1.7, 9.6], [-1.5, 12], [-1.42, 15.86]] : [[8.6, 9.1], [6, 9.26], [3.5, 9.12], [1, 9.3], [-1.9, 9.18], [-2.6, 9.6], [-2.8, 12], [-2.82, 15.86]]).map(q => v(q[0], q[1], .018))), b = new T.Mesh(new T.TubeGeometry(c, 160, .016, 6), inkMat('rubber', { tone: .3, round: [18, .1], thing: 1 })); scene.add(b); }   // the bell line: a rubber hose across the forecourt and in to the wall (ACCEPTED). drive over it and a bell rings inside
  },
};
