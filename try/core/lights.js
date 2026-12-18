// LIGHTS AND THE HOUR: where the sun and the moon are (worked out from the hour and the season of the view that is open), and the lights that are
// nobody's element: the sun (which is also the moon at night), the sky's light, and the earlier looks' lamp of yours. Lights that belong to a thing
// (the canopy lamp, the lights inside) are made by that element and told to the look with k.lamp(light, reach). lights.md is the list.
// Owned with the core (see ../README.md).
import * as T from './three.js';
import { Q, num, SV, MODE, DUSK, NN, SOLO, PLACE, NEAR, GR, DOTS, TEAM, VIEWER } from './routes.js';
import { LAT, RAD } from './plan.js';
import { scene, v } from './stage.js';
import { SU } from './look.js';

export const HOUR = num('hour', SV[4] ?? 10.5), DECL = num('decl', SV[5] ?? -21) * RAD, Hh = (HOUR - 12) * 15 * RAD;
export const sE = -Math.cos(DECL) * Math.sin(Hh), sN = Math.cos(LAT) * Math.sin(DECL) - Math.sin(LAT) * Math.cos(DECL) * Math.cos(Hh), sU = Math.sin(LAT) * Math.sin(DECL) + Math.cos(LAT) * Math.cos(DECL) * Math.cos(Hh);
export const NIGHT = MODE === 'night' || (MODE === 'day' && sU <= 0), DAY = !NIGHT && !DUSK, SUN = new T.Vector3(sE, sU, -sN).normalize();
// THE SCENE'S LIGHTS (lights.md), as real lights. Built so far: the sun; the moon; the middle canopy lamp; the west pump's globe (a glow: it lights itself only). Nothing follows where you look.
// The moon is full, so it stands opposite the sun: up all night, high in the south at midnight. A link that asks for night at a daytime hour gets the moon of 11 at night.
export const sunAt = h => { const H = (h - 12) * 15 * RAD; return new T.Vector3(-Math.cos(DECL) * Math.sin(H), Math.sin(LAT) * Math.sin(DECL) + Math.cos(LAT) * Math.cos(DECL) * Math.cos(H), -(Math.cos(LAT) * Math.sin(DECL) - Math.sin(LAT) * Math.cos(DECL) * Math.cos(H))).normalize(); };
// THE MOON IS ALWAYS EPIC (owner.md 32): huge, and low enough to be in one picture with the ground it lights and the horizon. The fixed night of these views is the hour, on its way up in the south-east, when it stands `moonel` degrees high
// (behind you and to your right as you arrive, as lights.md has it). Low also means long shadows. When the clock is real it follows lights.md's path; ?mhour= fixes the hour.
export const MHOUR = Q.has('mhour') ? num('mhour', 23) : sU <= -.2 ? HOUR : (() => { const el = num('moonel', 24) * RAD; for (let h = 17; h < 24; h += .02) if (-sunAt(h).y >= Math.sin(el)) return h; return 24; })();
export const MOONI = NN && NIGHT ? num('moon', 1.25) : 0, MOON = sunAt(MHOUR).negate(), FARL = MOONI ? MOON : SUN;   // FARL: the one far-off light there is now
export const sun = new T.DirectionalLight(0xffffff, DAY ? 5.0 : MOONI); sun.castShadow = DAY || MOONI > 0; SU.moonK.value = MOONI / Math.PI; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, SOLO ? { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 400 } : PLACE ? { left: -56, right: 56, top: 56, bottom: -56, near: 1, far: 400 } : NEAR ? { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 400 } : { left: -48, right: 48, top: 48, bottom: -48, near: 1, far: 400 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.bias = -.0012; sun.shadow.normalBias = .05;   // (without the update the frustum silently stays at the default 5 m: small things outside it cast nothing)
sun.shadow.radius = num('reach', 50);                                                                        // 8 and over: centimetres each side of a stroke that the sun's shadow is read over
SU.sunA.value.set(-FARL.x, 0, -FARL.z).normalize();                                                                          // the way the sun's shadows run along the ground
export const hemi = new T.HemisphereLight(0xffffff, 0xb4b4b4, NIGHT ? .03 : DUSK ? 2.2 : num('sky', GR ? 1.1 : .75));   // dusk: no sun and no shadows, the flattest the place ever is;                    // by day, shade is not dark: the sky and the bright ground get into it
scene.background = new T.Color(NIGHT ? 0 : 1, .5, NIGHT ? 0 : 1);   // g is the paper's grain channel: .5 is "no grain", so an edge against the sky doesn't flash light
// you. never drawn. a shape that only throws a shadow where there is sun, and a lamp a little above the eye that only shows where it is dark
export const youLamp = new T.SpotLight(0xffffff, 0, 0, .11, .5, 0); youLamp.castShadow = true; youLamp.shadow.mapSize.set(1024, 1024); youLamp.shadow.bias = -.0006;
SU.sunD.value.copy(FARL); SU.youOn.value = (DAY || MOONI > 0) && num('body', 1) !== 0 && !VIEWER ? 1 : 0;
export const feet = new T.SpotLight(0xffffff, 0, 0, .42, .75, 0); if (DOTS && !TEAM) youLamp.visible = feet.visible = false;   // no lamp of yours in the link (owner.md 28): not in the scene at all                                   // the lamp always finds the ground in front of your feet, so the dark is never a blank screen
// a light that is not the sun's, the station's or yours
export const other = new T.SpotLight(0xffffff, Q.has('other') ? 5 : 0, 0, .07, .3, 0); other.position.copy(v(num('ox', 9), num('on', 8), 40)); other.target.position.copy(v(num('ox', 9), num('on', 8), 0)); other.visible = other.intensity > 0;
// the core's lights go into the scene after every element's (core/build.js): three adds lights up in the order they stand in the scene
export function addLights() { scene.add(sun, sun.target); scene.add(hemi); scene.add(youLamp, youLamp.target); scene.add(feet, feet.target); scene.add(other, other.target); }
