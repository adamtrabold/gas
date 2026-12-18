// ELEMENT 4, THE STATION (elements.md 4). THE BUILDING HE CHOSE (owner.md 72: "1"; concepts/building/b-2.png, drawn by b3d.js, whose numbers these are), on the base he approved (base.png):
// a box 18 m by 8 m, walls 3.5 m of stucco over brick, a 0.9 m roof edge all round on top (4.4 m) with two faded stripes, one head line at 3 m. Left to right on the front: two bays with
// overhead doors, then the office: a window, the door, a long window of five lights, each with a transom at 2.25 m; glass on the east end. The canopy (canopy.js) runs out of the same roof edge.
// The angled shape (owner.md 64, 68, 69, 72, 98): a solid plate, no glass. It comes up out of the roof behind the canopy, its point passes the right end at 9.2 m, and its right edge comes back down
// to the far back corner and ends on the ground there (98: "cut to the far corner and terminate at the ground at that corner"; 72's stop halfway down the wall is replaced). Its lower edge runs
// inside the building from the roof down to that corner: you see it through the office glass. It stands on the ground on a short foot (0.8 m) inside the corner, hidden by the walls (PROPOSED).
// THE INSIDE IS NOT DESIGNED (he is choosing a layout): an empty shell. The glass is whole and one-sided (glass from outside, open from inside). A wall closes the bays off from the office.
// No lettering, no name. Measurements the look and the controls share are in core/plan.js. `oldbuilding` in the address builds the box before it (buildOld, below, unchanged).
// Layers: 'shell' (all of it; the old box also has 'detail', its paint, shown only behind #team), and a group inside (k.parts.inner, behind #team only) that front-room.js builds onto.
const W = { x0: -11, x1: 7, n0: 16, n1: 24, wall: 3.5, top: 4.4, eave: .15, head: 3.0, trans: 2.25, sill: .6 };     // b3d.js: B, ZB, ZT, HEAD, TRANS, SILL
const BAYS = [[-10.1, -7.1], [-6.5, -3.5]], OFF = { w: [-2.2, -.65], d: [-.6, .6], e: [.65, 6.6] }, ENDG = [17, 20, 18.5], PART = -2.6;   // b3d.js: BAYS, OFF, the corner glass; the office wall (research.md: office x -2.6..7)
const BLADE = { L: [.6, 16.6, 4.0], T: [11.2, 18, 9.2], F: [7, 24, -.06], foot: .8, th: .2 };                      // b3d.js, b-2: let into the roof, the point is 25% of the way back from the front wall (n 18 of the building's 16 to 24; owner.md 104: it was 20.4, 55% back), the point, the foot at the far back corner on the ground (owner.md 98; it was [6.8, 23.8, 1.75], halfway down the corner: 72). The point is 1.4 m further out and 1.6 m higher than b-2's (9.8, 20.4, 7.6), so it clears the canopy's end from where you arrive (judge.md, built: fix 1); 98 keeps it there. F sits 6 cm under the ground so neither face of the tilted plate floats; foot: how far its bottom edge runs along the ground from the corner, inside the building
let backPlug;
export default {
  name: 'building',
  layer: 'shell',
  shownIn: ['together', 'place'],
  // solid whenever the view has a building at all, as the one-file prototype had it (even in #team-pump, where it is put away)
  solid: k => k.TEAM || k.TOG ? [[k.BX0 - .35, k.BX1 + .35, k.FN - .35, k.BN + .35]] : [],
  solidWhenHidden: true,
  materials: {
    // the roof edge, round the building and the canopy alike: plaster, two painted stripes faded almost to nothing (b3d.js: lines at 0.3 and 0.55 m up the band), the paint peeling. as canopy.js's fascia
    roofedge: { paper: 'plaster', paperSize: .5, paperGrey: [.55, -.1],
      grain: `
          float yb=vWp.y-3.5,fy=max(fwidth(yb),1e-6),bnd=max(smoothstep(.26-fy,.26,yb)*smoothstep(.34+fy,.34,yb),smoothstep(.51-fy,.51,yb)*smoothstep(.59+fy,.59,yb)),left=smoothstep(.5,.62,dn2(gM*vec2(1.7,9.))*.55+dn2(gM*vec2(7.,31.))*.45),pe=dn2(gM*1.6)*.7+dn2(gM*6.)*.3;
            tm=mo*.08+bnd*left*.45+smoothstep(.56,.6,pe)*.16;` },
  },
  // THE DIALS (README.md, "Controls"): how pale the angled shape is, and its edge (the pale cap the moon catches). Its height and where its point sits are not dials: the shape is cut into
  // the building's own walls and roof when it is built, so moving it means building the building again (concepts/controls/research.md)
  controls() { const bm = this.blade; if (!bm) return []; const pc = v => Math.round(v * 100) + ' % pale';
    return [{ group: 'building', label: 'building', order: 12, dials: [
      { id: 'blade', label: 'the angled shape: how pale', min: 0, max: 1, step: .01, value: bm[0].tone(), format: pc, set: v => bm[0].setTone(v) },
      { id: 'cap', label: 'the angled shape\'s edge: how pale', min: 0, max: 1, step: .01, value: bm[1].tone(), format: pc, set: v => bm[1].setTone(v) } ] }]; },
  build(k) {
    if (k.OLDB) return buildOld(k);
    const { T, TEAM, WT, AX0, AX1, SU, inkMat, scene, v, Wm, parts } = k;
    // every piece of one stuff goes into one mesh (draw calls are the phone's budget). G[key]: the pieces; MAT[key]: the stuff
    const G = {}, at = (g, x, n, u) => g.translate(x, u, -n);
    const bx = (key, x0, x1, n0, n1, u0, u1) => { (G[key] ||= []).push(at(new T.BoxGeometry(x1 - x0, u1 - u0, n1 - n0), (x0 + x1) / 2, (n0 + n1) / 2, (u0 + u1) / 2)); };
    const pl = (key, w, h, x, n, u, rx, ry) => { const g = new T.PlaneGeometry(w, h); if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); (G[key] ||= []).push(at(g, x, n, u)); };
    const { x0, x1, n0, n1, wall: H, top, eave: E, head: HD, trans: TR, sill: SL } = W, f1 = n0 + WT;
    // ---- THE WALLS, stucco over brick, with real holes
    // front: bays, the office's window, door and long window; one head at 3 m
    bx('wall', x0, BAYS[0][0], n0, f1, 0, H); bx('wall', BAYS[0][1], BAYS[1][0], n0, f1, 0, H); bx('wall', BAYS[1][1], OFF.w[0], n0, f1, 0, H); bx('wall', OFF.e[1], x1, n0, f1, 0, H);
    BAYS.forEach(([a, b]) => bx('wall', a, b, n0, f1, HD, H)); bx('wall', OFF.w[0], OFF.e[1], n0, f1, HD, H);
    bx('wall', OFF.w[0], OFF.w[1], n0, f1, 0, SL); bx('wall', OFF.e[0], OFF.e[1], n0, f1, 0, SL);
    // the ends, the back (with the aisle's opening, plugged from outside), the wall between the office and the bays
    bx('wall', x0, x0 + WT, f1, n1 - WT, 0, H);
    bx('wall', x1 - WT, x1, f1, ENDG[0], 0, H); bx('wall', x1 - WT, x1, ENDG[1], n1 - WT, 0, H); bx('wall', x1 - WT, x1, ENDG[0], ENDG[1], 0, SL); bx('wall', x1 - WT, x1, ENDG[0], ENDG[1], HD, H);
    bx('wall', x0, AX0, n1 - WT, n1, 0, H); bx('wall', AX1, x1, n1 - WT, n1, 0, H);
    bx('wall', PART, PART + WT, f1, n1 - WT, 0, H);
    // ---- THE ROOF EDGE: 0.9 m, all round, 0.15 m proud of the walls. Its underside is the ceiling inside
    const rw = x1 - x0 + 2 * E, rd = n1 - n0 + 2 * E, rx = (x0 + x1) / 2, rn = (n0 + n1) / 2, ru = (H + top) / 2, rh = top - H;
    pl('edge', rw, rh, rx, n0 - E, ru); pl('edge', rw, rh, rx, n1 + E, ru, 0, Math.PI); pl('edge', rd, rh, x0 - E, rn, ru, 0, -Math.PI / 2); pl('edge', rd, rh, x1 + E, rn, ru, 0, Math.PI / 2);
    pl('roof', rw, rd, rx, rn, top, -Math.PI / 2); pl('roof', rw, rd, rx, rn, H, Math.PI / 2);
    // ---- THE OFFICE'S FRAMES: steel, in the middle of the wall: the jambs either side of the door, the transom bars at 2.25 m, the long window's four mullions, the end window's one
    const fn0 = n0 + .07, fn1 = n0 + .15, fb = .06;
    bx('frame', OFF.w[1], OFF.d[0], fn0, fn1, 0, HD); bx('frame', OFF.d[1], OFF.e[0], fn0, fn1, 0, HD);
    [OFF.w, OFF.d, OFF.e].forEach(([a, b]) => bx('frame', a, b, fn0, fn1, TR, TR + fb));
    for (let i = 1; i < 5; i++) { const x = OFF.e[0] + (OFF.e[1] - OFF.e[0]) * i / 5; bx('frame', x - fb / 2, x + fb / 2, fn0, fn1, SL, HD); }
    bx('frame', x1 - .15, x1 - .07, ENDG[0], ENDG[1], TR, TR + fb); bx('frame', x1 - .15, x1 - .07, ENDG[2] - fb / 2, ENDG[2] + fb / 2, SL, HD);
    // ---- GLASS. The look's glass is not see-through, so each pane is one-sided: from outside it is glass (dark, with its slanting reflections, as in his drawing), from inside you see out.
    // The glass is whole, the door too (a glass door, which you walk through: the controls' door at x 0). Glass lets the sun through: it throws no shadow
    const gn = n0 + .11, gl = (a, b, u0, u1) => pl('glass', b - a, u1 - u0, (a + b) / 2, gn, (u0 + u1) / 2), ge = (a, b, u0, u1) => pl('glass', b - a, u1 - u0, x1 - .11, (a + b) / 2, (u0 + u1) / 2, 0, Math.PI / 2);
    [OFF.w, OFF.d, OFF.e].forEach(([a, b]) => gl(a, b, TR + fb, HD)); gl(OFF.w[0], OFF.w[1], SL, TR); gl(OFF.d[0], OFF.d[1], 0, TR);
    for (let i = 0; i < 5; i++) gl(OFF.e[0] + (OFF.e[1] - OFF.e[0]) * i / 5, OFF.e[0] + (OFF.e[1] - OFF.e[0]) * (i + 1) / 5, SL, TR);
    ge(ENDG[0], ENDG[1], TR + fb, HD); ge(ENDG[0], ENDG[2], SL, TR); ge(ENDG[2], ENDG[1], SL, TR);
    // ---- THE BAY DOORS (owner.md 109: "let's make the garage doors glass"; 52: "more glass"): glass sectional overhead doors of the era, shut, set back a little in the opening.
    // Five sections 0.6 m high, each four lights across (PROPOSED: the usual full-view door of the 1950s, not from one picture), in pale aluminium frames. The sections are the strongest
    // lines (judge-glass-doors.md): at each joint two 6 cm rails with a 2.5 cm dark gap where the glass shows; the edge stiles 7 cm, the three between slim (3 cm); an 18 cm bottom rail
    // with a dark rubber weather strip at its foot; one lift handle in the second section. Behind the frames one pane per door, the office's glass, darker: the dark of the empty bay
    { const dn0 = n0 + .05, dn1 = n0 + .1, sh = HD / 5, st = .07, sm = .03, rl = .06, jt = .025;
      BAYS.forEach(([a, b]) => {
        bx('door', a, a + st, dn0, dn1, 0, HD); bx('door', b - st, b, dn0, dn1, 0, HD);                                          // the edge stiles
        for (let j = 1; j < 4; j++) { const x = a + (b - a) * j / 4; bx('door', x - sm / 2, x + sm / 2, dn0, dn1, 0, HD); }      // three slim stiles
        bx('door', a, b, dn0, dn1, .02, .18); bx('door', a, b, dn0, dn1, HD - .06, HD);                                          // the bottom rail, the top rail
        bx('frame', a, b, dn0 - .01, dn1, 0, .02);                                                                               // the weather strip along the foot
        bx('frame', (a + b) / 2 - .125, (a + b) / 2 + .125, dn0 - .03, dn0, 1.5 * sh - .015, 1.5 * sh + .015);                    // the lift handle, 3 cm proud, in the second section
        for (let i = 1; i < 5; i++) { const u = i * sh; bx('door', a, b, dn0, dn1, u - jt / 2 - rl, u - jt / 2); bx('door', a, b, dn0, dn1, u + jt / 2, u + jt / 2 + rl); }   // the section joints
        pl('bayglass', b - a, HD, (a + b) / 2, n0 + .075, HD / 2); });                                                        // the glass, one pane behind the frames
    }
    const MAT = { wall: Wm, edge: inkMat('roofedge', { tone: .9 }), roof: Wm, frame: inkMat('steel', { tone: .5, rust: .6, fine: .6 }), glass: inkMat('glass', { tone: .55, fine: .6 }), door: inkMat('steel', { tone: .9, rust: .35, stain: .5, fine: .7 }),
      bayglass: inkMat('glass', { tone: k.num('bayglass', .14), fine: .6 }) };   // the bays' glass: the office's glass, darker (PROPOSED), because it stands in the sun with a dark empty bay behind it, where the office's glass is in the canopy's shade. The same program; one more draw call
    for (const [key, gs] of Object.entries(G)) { const m = new T.Mesh(merge(T, gs), MAT[key]); m.castShadow = key !== 'glass' && key !== 'bayglass'; m.receiveShadow = true; scene.add(m); }
    backPlug = new T.Mesh(at(new T.BoxGeometry(AX1 - AX0, H, WT), (AX0 + AX1) / 2, n1 - WT / 2, H / 2), Wm); backPlug.castShadow = backPlug.receiveShadow = true; scene.add(backPlug);   // seen from outside, the back wall is whole
    // ---- THE ANGLED SHAPE: a solid plate through three points and a foot on the ground, 0.2 m thick. Dark painted sheet metal on a steel frame (judge.md, second look): b-2's black. Its shaded face near black, a face the sun or moon reaches mid-dark
    { const P = [BLADE.L, BLADE.T, BLADE.F].map(p => v(...p)), nv = new T.Vector3().crossVectors(P[1].clone().sub(P[0]), P[2].clone().sub(P[0])).normalize(), u = P[1].clone().sub(P[0]).normalize(), w = new T.Vector3().crossVectors(nv, u);
      P.push(P[2].clone().addScaledVector(new T.Vector3().crossVectors(nv, new T.Vector3(0, 1, 0)).normalize().multiplyScalar(Math.sign(P[0].clone().sub(P[2]).dot(new T.Vector3().crossVectors(nv, new T.Vector3(0, 1, 0))))), BLADE.foot));   // the foot: along the ground from the corner, inward
      const sh = new T.Shape(P.map(p => { const d = p.clone().sub(P[0]); return new T.Vector2(d.dot(u), d.dot(w)); })), g = new T.ExtrudeGeometry(sh, { depth: BLADE.th, bevelEnabled: false });
      g.translate(0, 0, -BLADE.th / 2); g.applyMatrix4(new T.Matrix4().makeBasis(u, w, nv).setPosition(P[0]));
      // its two faces dark paint; round its edges a pale metal cap (flashing, PROPOSED), 0.2 m: the edge the moon catches at night
      const bm = [inkMat('steel', { tone: k.num('bladetone', .4), rust: .4, fine: .7 }), inkMat('steel', { tone: k.num('captone', 1), rust: .3, fine: .7 })]; this.blade = bm; const m = new T.Mesh(g, bm); m.castShadow = m.receiveShadow = true; scene.add(m); }
    const inner = new T.Group(); scene.add(inner); parts.inner = inner; if (!TEAM) inner.visible = false;   // (the old front room is built onto this, behind #team only; the inside is not designed)
    SU.bRect.value.set(x0, x1, -n1, -n0); SU.cbTop.value.setY(top);                                                        // the roof, for the earlier looks' worked-out shade
  },
  frame(k, you) { if (backPlug) backPlug.visible = !you.inside && !k.SOLO; },   // inside, the aisle (aisle.js) opens off the back wall, as before
};

// many geometries of one stuff into one (position, normal, uv)
function merge(T, gs) { const q = gs.map(g => g.index ? g.toNonIndexed() : g), g = new T.BufferGeometry();
  ['position', 'normal', 'uv'].forEach(a => { const n = q.reduce((s, x) => s + x.attributes[a].array.length, 0), arr = new Float32Array(n); let o = 0; q.forEach(x => { arr.set(x.attributes[a].array, o); o += x.attributes[a].array.length; }); g.setAttribute(a, new T.BufferAttribute(arr, a === 'uv' ? 2 : 3)); });
  return g; }

// THE BOX BEFORE IT, as it was (`oldbuilding`): a plain box, 20 m by 8 m, front facing south at n = 16, with real holes for the two windows and the door.
// Three layers: 'shell' (the walls and roof), 'detail' (the garage door, the stripes and the BACK IN 5 MINUTES card: paint, shown only behind #team), and the partition inside, which the front room is built onto.
function buildOld(k) {
  const { T, TEAM, BX0, BX1, FN, BN, BH, WT, AX0, AX1, DZ, SU, inkMat, scene, Wm, parts, layer, box, plane, label } = k;
  const shell = new T.Group(); scene.add(shell);
  const wallPiece = (x0, x1, z0, z1) => box(x1 - x0, WT, z1 - z0, (x0 + x1) / 2, FN + WT / 2, z0, Wm, shell);
  // front wall with real holes: west window, door, east window. the garage door is a painted panel
  const WW = [-4.6, -2.0], DR = [-.6, .6], EW = [4.0, 6.2], WZ = [.9, 2.5];
  wallPiece(BX0, WW[0], 0, BH); wallPiece(WW[0], WW[1], 0, WZ[0]); wallPiece(WW[0], WW[1], WZ[1], BH); wallPiece(WW[1], DR[0], 0, BH); wallPiece(DR[0], DR[1], DZ, BH);
  wallPiece(DR[1], EW[0], 0, BH); wallPiece(EW[0], EW[1], 0, .4); wallPiece(EW[0], EW[1], WZ[1], BH); wallPiece(EW[1], BX1, 0, BH);
  box(WT, BN - FN, BH, BX0 + WT / 2, (FN + BN) / 2, 0, Wm, shell); box(WT, BN - FN, BH, BX1 - WT / 2, (FN + BN) / 2, 0, Wm, shell);
  box(BX1 - BX0 + .3, BN - FN + .3, .25, (BX0 + BX1) / 2, (FN + BN) / 2, BH, Wm, shell);                                  // roof
  box(BX1 - BX0 + .5, .95, .12, (BX0 + BX1) / 2, FN - .47, BH + .06, Wm, shell).visible = TEAM;                                           // an eave along the front: its shade is the one brushed band on the sunlit wall
  box(AX0 - BX0, WT, BH, (BX0 + AX0) / 2, BN - WT / 2, 0, Wm, shell); box(BX1 - AX1, WT, BH, (AX1 + BX1) / 2, BN - WT / 2, 0, Wm, shell);
  backPlug = box(AX1 - AX0, WT, BH, (AX0 + AX1) / 2, BN - WT / 2, 0, Wm, shell); layer('shell');                                     // seen from outside, the back wall is whole
  plane(3.8, 3.0, -8.6, FN - .02, 1.5, inkMat('tin', { tone: .5, vert: true })); plane(3.9, .05, -8.6, FN - .025, 3.02); [-10.52, -6.68].forEach(x => plane(.05, 3.0, x, FN - .025, 1.5)); [[BH - .5, .22], [BH - .92, .13]].forEach(([z, h]) => plane(BX1 - BX0, h, (BX0 + BX1) / 2, FN - .02, z));   // garage door, two stripes: paint
  plane(.5, .34, 0, FN + .02, 1.5, label('BACK IN\n5 MINUTES', .5, .34, 'bold 84px "Courier 10 Pitch",monospace'));
  layer('detail'); const inner = new T.Group(); scene.add(inner);                                                                            // partition between the front room and the garage. (detail: the front's paint and card, element 4, not drawn yet and not shown in the owner's views)
  box(WT, BN - FN, BH, -5.2, (FN + BN) / 2, 0, Wm, inner);
  parts.inner = inner; if (!TEAM) inner.visible = false;                                                                        // (the inside is only behind #team)
  SU.bRect.value.set(BX0, BX1, -BN, -FN); SU.cbTop.value.setY(BH + .25);                                                  // the roof, for the earlier looks' worked-out shade
}
