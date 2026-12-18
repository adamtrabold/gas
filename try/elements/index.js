// THE REGISTRY: every element of the place, one line each. To add one: write elements/<name>.js (README.md has the contract and an example to copy),
// import it here and add it to the list.
//
// THE ORDER IS THE ORDER THINGS ARE BUILT IN. Add new elements at the end. Do not reorder the ones that are here: a few of them draw from one shared
// random stream, and where two flat things lie in the same plane far off, the later one wins.
import desert from './desert.js';
import road from './road.js';
import building from './building.js';
import canopy from './canopy.js';
import slab from './slab.js';
import pump from './pump.js';
import oilRack from './oil-rack.js';
import airPost from './air-post.js';
import bench from './bench.js';
import phoneBox from './phone-box.js';
import lampMarks from './lamp-marks.js';
import sign from './sign.js';
import frontRoom from './front-room.js';
import aisle from './aisle.js';
import groundMarks from './ground-marks.js';
import sky from './sky.js';
import scrub from './scrub.js';
import fenceOld from './fence-old.js';
import boulders from './boulders.js';
import poles from './poles.js';
import fence from './fence.js';
import distance from './distance.js';
import tumbleweed from './tumbleweed.js';
import radioTower from './radio-tower.js';
import middle from './middle.js';
import streetlights from './streetlights.js';
import globes from './globes.js';

export const ELEMENTS = [
  desert, road, building, canopy, slab, pump,                    // in the owner's views, in the grain hand. the building is the one he chose (b-2); `oldbuilding` in the address brings back the box before
  oilRack, airPost, bench, phoneBox, lampMarks, sign,            // earlier hand, only behind #team
  frontRoom, aisle, groundMarks,                                 // earlier hand, only behind #team
  sky, scrub, fenceOld,                                          // the sky and far land; the scrub; the earlier fence (behind #team)
  boulders, poles, fence,                                        // the environment's first turn
  distance,                                                      // the distance: mountains all the way round, and the clouds (owner.md 52). #…-olddist for the one before
  tumbleweed,                                                    // now and then, blown by the wind (owner.md 53). ?tumble=0 switches it off
  radioTower,                                                    // the pirate radio tower out back (owner.md 53), on the station by default; `notower` in the address hides it (and its glow on the canopy lamp and pump globe)
  middle,                                                        // the middle ground: boulder piles and brush between the lot and the ranges (first pass). ?middle=0 leaves it out
  streetlights,                                                  // the lot's lamps: lamp post, drive light, yard light (owner.md 59), on the station by default; `nolights` in the address hides them
  globes,                                                        // globes (owner.md 90, 92, 93, 96, 105): plain caged milk-glass globes on round steel posts like the canopy's, by the building's front corners and up through the canopy; building and canopy by default, chosen in the panel
];
