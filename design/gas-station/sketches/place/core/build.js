// BUILDING THE PLACE: every element in the registry (elements/index.js) is built, in the registry's order, then the core's lights go in, then
// whatever is not part of the view that is open is put away. Owned with the core (see ../README.md).
import { Q, TEAM, SOLO, STUDY, VIEWER, VEL } from './routes.js';
import { scene } from './stage.js';
import { addLights } from './lights.js';
import { k, layer, things } from './kit.js';
import { ELEMENTS } from '../elements/index.js';
import { makeCopies } from './copies.js';

const NEVER_HIDDEN = ['ground', 'sky'];
export function buildPlace() {
  const seen = new Set();
  for (const e of ELEMENTS) { if (!e || !e.name || !e.build) throw new Error('an element in elements/index.js has no name or no build(k)'); if (seen.has(e.name)) throw new Error('two elements are called "' + e.name + '"'); seen.add(e.name);
    e.build(k); layer(e.layer || e.name); }   // whatever the element added to the scene is tagged with its layer (unless it tagged a piece itself, with k.layer or userData.layer)
  addLights(); layer('rest');
  // a view shows only the elements that say they are in it (`shownIn`); the object viewer also puts away what the element asks (`view.hide`). ?hide=layer,layer puts more away.
  // behind #team everything is shown (unless a pump is being shown alone). lights are never put away here
  if (!TEAM || SOLO) { const show = ELEMENTS.filter(e => (e.shownIn || []).includes(STUDY)).map(e => e.layer || e.name), hide = (Q.get('hide') || '').split(',').concat(VIEWER ? VEL.view.hide || [] : []);
    scene.children.forEach(o => { const l = o.userData.layer; if (!o.isLight && !NEVER_HIDDEN.includes(l) && (!show.includes(l) || hide.includes(l))) o.visible = false; }); }
  makeCopies();   // the station, the tower and the road side drawn also at their copy beyond the world's edge, in the last 20 m before it (core/copies.js)
  (Q.get('seen') || '').split(',').forEach(n => { if (things[n]) things[n].userData.marks.visible = true; });
}
