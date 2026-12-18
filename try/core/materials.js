// THE MATERIALS SEVERAL ELEMENTS SHARE: plaster, steel, wood, tin, glass, rubber. (One element's own stuff is declared in its own file: dirt in
// desert.js, blacktop in road.js, concrete in slab.js, fascia in canopy.js.) Use one with k.inkMat('steel', { ...options }).
//   mk         the number the shader knows it by. Leave it out of a new material and it is given the next free one.
//   paper      which scan in paper/ is its paper. paperSize: metres across one repeat of it. paperGrey: [contrast, shift] of that paper's real grey under the ink.
//   grain      GLSL, the grain look: its MATTER, fixed to the thing, never the light. It may add to `tm` (tone, -1 to 1), set `ln` (fine dark lines, 0 to 1)
//              and `lt` (paint that lightens what is under it, 0 to 1), and change `pg` (its paper). It can read: gM and gP (the point on the surface, metres),
//              vWp (the point in the world: x east, y up, -z north), w (vWp.xz), nW (which way the surface faces), mo (the stock mottle), fwm (metres a pixel),
//              lotF (1 on the lot, fading to 0 by 105 m from the sign), pxs, cbTop, and the helpers dn2 (noise), dh2 (hash), ruled, crk (cracks).
//   marks      GLSL, the earlier looks only (dots and lines, #…-dots and #team): sets `tx`. A new material can leave it out.
export const MATERIALS = {
  plaster: { mk: 1, paper: 'plaster', paperSize: .7, paperGrey: [.5, -.08],
    grain: `
        tm=mo*.12;`,
    marks: `
        // plaster: trowel flecks, and here and there a drag of the float
        tx=spots(gM,6.,.16,.12,2.);if(pick<.5)tx=max(tx,fam(gP,.22,.1,34.,6.,g)*step(.6,dn2(gP*.45)));` },
  steel: { mk: 4, paper: 'steel', paperSize: .5, paperGrey: [.8, -.1],
    grain: `
        tm=mo*.05;`,
    marks: `
        // painted steel: clean, a few long reflections
        tx=pick>.5?0.:fam(gP,.5,.15,11.,8.,g)*step(.36,dn2(gP*vec2(.7,6.)));tx=max(tx,spots(gM,6.,.2,.13,8.)*step(.35,g));if(pick<.5)tx=max(tx,fam(gP.yx,.3,.11,17.,12.,g)*step(.55,dn2(gP.yx*vec2(.9,7.)+3.)));` },
  wood: { mk: 5, paper: 'wood', paperSize: .45, paperGrey: [.8, -.2],
    grain: `
        tm=(dn2(gP*vec2(2.,45.))-.5)*.4*clamp(.5/(45.*fwm)-1.,0.,1.);`,
    marks: `
        // wood: grain, always
        vec2 w=gP+vec2(0.,.035*sin(gP.x*5.+3.*dn2(gP*3.)));tx=fam(w,.42+.2*tone,.2,5.,9.,g);` },
  tin: { mk: 6, paper: 'tin', paperSize: .5, paperGrey: [.6, -.16],
    grain: `
        ln=ruled(gP.x,.18,.014,1.)*.7;`,
    marks: `
        // tin: ribs
        tx=ruled(gP.x,.18,.014,1.);tx=max(tx,fam(gP.yx,.22,.12,14.,10.,g));` },
  glass: { mk: 7, paper: 'steel', paperSize: .9, paperGrey: [1, 0],
    grain: `
        vec2 q=vec2(gP.x*.7+gP.y*.7,-gP.x*.7+gP.y*.7);tm=(smoothstep(.45,.55,dn2(q*vec2(.5,5.)))-.5)*.3;`,
    marks: `
        // glass: slanting reflections with gaps
        vec2 w=vec2(gP.x*.7+gP.y*.7,-gP.x*.7+gP.y*.7);tx=fam(w,.75,.4,7.,11.,g)*step(.42,dn2(w*vec2(.5,1.6)));` },
  rubber: { mk: 9, paper: 'rubber', paperSize: .25, paperGrey: [.5, -.42],
    grain: `
        ln=ruled(gP.x,.026,.005,dn2(gP*vec2(9.,40.))+.1)*step(.4,dn2(gP*vec2(3.,1.)))*.6;`,
    marks: `
        // rubber, perished: cracks across it
        tx=ruled(gP.x,.026,.005,dn2(gP*vec2(9.,40.))+.1)*step(.4,dn2(gP*vec2(3.,1.)));tx=max(tx,spots(gM,5.,.3,.14,45.));` },
};
