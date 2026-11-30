// THE PLAN: the few measurements more than one module needs. Metres. x is east, n is north, u is up; the sign stands at x 0, n 0, at the road.
// (An element's own measurements stay in its own file. These are here because the look, the controls and several elements all read them.)
// THE BUILDING he chose (owner.md 72; concepts/building/b-2.png, drawn by b3d.js on the base he approved, base.png): 18 m by 8 m, walls 3.5 m, a 0.9 m roof edge on top (4.4 m),
// the canopy and pumps in front of the office at the east end. The word `oldbuilding` in the address (#place-day-oldbuilding) brings back the box before it, with the canopy and pumps
// at the west end, so the two can be compared. It goes once the new one is passed.
export const OLDB = /oldbuilding/i.test(location.hash + location.search);
export const BX0 = OLDB ? -13 : -11, BX1 = 7, FN = 16, BN = 24, BH = OLDB ? 3.8 : 3.5, WT = .22;   // the station, front facing south at n = 16. BX0..BX1 west to east, FN front, BN back, BH the walls' height (the room's ceiling), walls WT thick
export const RX0 = OLDB ? -5.0 : -2.15;                                  // how far west you can walk in the room (the new building: the wall between the office and the bays, at x -2.6)
export const AX0 = 4.6, AX1 = 6.4, ALEN = 28;                           // the aisle opening in the back wall, and how far the aisle runs
export const DZ = 2.25;                                                  // the top of the doorway
// the pump island and the two pumps on it. LDX, LDN: how far the island moved from where it stood before (the small things that stand by it move with it)
export const IX = OLDB ? -6.8 : 2.9, IN = OLDB ? 11.5 : 12, PUMPS = OLDB ? [-8.2, -5.4] : [2.0, 3.8], LDX = IX + 6.8, LDN = IN - 11.5;
export const EDGE = 129;                                                 // the world is 258 m square and joins itself edge to edge: walk off one side and you come in at the other
export const LAT = 35 * Math.PI / 180, RAD = Math.PI / 180, TAU = Math.PI * 2;   // the place's latitude; a degree; a turn
