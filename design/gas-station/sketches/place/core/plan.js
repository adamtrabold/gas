// THE PLAN: the few measurements more than one module needs. Metres. x is east, n is north, u is up; the sign stands at x 0, n 0, at the road.
// (An element's own measurements stay in its own file. These are here because the look, the controls and several elements all read them.)
export const BX0 = -13, BX1 = 7, FN = 16, BN = 24, BH = 3.8, WT = .22;   // the station: a plain box, 20 m by 8 m, front faces south at n = 16. BX0..BX1 west to east, FN front, BN back, BH high, walls WT thick
export const AX0 = 4.6, AX1 = 6.4, ALEN = 28;                           // the aisle opening in the back wall, and how far the aisle runs
export const DZ = 2.25;                                                  // the top of the doorway
export const EDGE = 129;                                                 // the world is 258 m square and joins itself edge to edge: walk off one side and you come in at the other
export const LAT = 35 * Math.PI / 180, RAD = Math.PI / 180, TAU = Math.PI * 2;   // the place's latitude; a degree; a turn
