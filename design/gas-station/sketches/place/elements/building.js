// ELEMENT 4, THE STATION (elements.md 4, "Station front"). NOT DRAWN IN THE NEW HAND YET: a plain box, 20 m by 8 m, front facing south at n = 16, with real holes
// for the two windows and the door. Its measurements are in core/plan.js because the look (no sky indoors) and the controls (the door, the room) need them too.
// Three layers: 'shell' (the walls and roof), 'detail' (the garage door, the stripes and the BACK IN 5 MINUTES card: paint, shown only behind #team),
// and the partition inside, which the front room (front-room.js) is built onto.
let backPlug;
export default {
  name: 'building',
  layer: 'shell',
  shownIn: ['together', 'place'],
  // solid whenever the view has a building at all, as the one-file prototype had it (even in #team-pump, where it is put away)
  solid: k => k.TEAM || k.TOG ? [[k.BX0 - .35, k.BX1 + .35, k.FN - .35, k.BN + .35]] : [],
  solidWhenHidden: true,
  build(k) {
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
  },
  frame(k, you) { backPlug.visible = !you.inside && !k.SOLO; },
};
