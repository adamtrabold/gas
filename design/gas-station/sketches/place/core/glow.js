// THE GLOW OF ELECTRICITY (owner.md 60, 61: "They should have noir glow"; "The glow is related to the electricity in general"). One helper any element asks for: k.glow(at, size, strength).
// What it is: the halation round a hot light in black-and-white film, made in the world and in the grain, not laid over the picture. A glow is a soft disc of light in the air round the source, always square to
// you, standing at the source's place (so what stands in front of the source covers its glow, and the glow lies over what is behind it, as lit haze does). It is drawn into the picture of tones, but it can only make
// a place LIGHTER: it is blended by taking the lighter of the two (MAX), so where what is behind is already lighter, that wins, and the grain stays that thing's own grain (the glow writes no grain).
// So a glow is grain thinning toward bare paper as you near the source: on the mast, the wall, the sky behind it alike.
// The sky has no surface: the printer works its tone out from the direction alone and would never see the glow. So each glow is two draws: its light (MAX into the tones' red, the paper left), and a mark drawn
// a hair short of the far end, so it lands only where the sky shows behind the glow: it sets alpha to 0 there (MIN). No surface writes alpha under .18 and the cleared sky has 1, so nothing else, not even a
// pixel half sky and half something, can carry the mark. core/printer.js reads it (one line, compiled in only once a glow exists) and lets the glow's light lighten the sky there. Where no glow is drawn every route is as it was.
// It lights nothing: a glow is how the light looks, not what it does. What a light does is a real light (a three.js light, told to the look with k.lamp). Night only: by day nothing is built.
// Dial: ?glow= (strength, 1 by default; 0 builds none). Owned with the core (see ../README.md).
import * as T from './three.js';
import { num } from './routes.js';
import { scene, v } from './stage.js';
import { NIGHT } from './lights.js';

export const GLOWS = [];
const K = num('glow', 1), ON = NIGHT && K > 0, GEO = new T.PlaneGeometry(2, 2), GK = { value: 1 };   // GK: every glow at once, from the panel (controls, below); 1 as built
const VS = `uniform vec3 at;uniform float size,push;varying vec2 q;void main(){q=position.xy;vec4 m=viewMatrix*vec4(at,1.);m.xy+=position.xy*size;m.z+=push;gl_Position=projectionMatrix*m;}`;
const VSK = `uniform vec3 at;uniform float size;varying vec2 q;void main(){q=position.xy;vec4 m=viewMatrix*vec4(at,1.);m.xy+=position.xy*size;gl_Position=projectionMatrix*m;gl_Position.z=.99999*gl_Position.w;}`;   // the sky mark: only where nothing nearer stands
// the falloff: a hot core, then a long soft shoulder (film halation is mostly shoulder). g: how much lighter (0 nothing, 1 bare paper)
const FS = `uniform float str,gk;varying vec2 q;void main(){float r=length(q);if(r>=1.)discard;float g=str*gk*(.55*pow(1.-r,3.)+.45*pow(1.-r,1.4)*exp(-2.*r));gl_FragColor=vec4(g,0.,0.,0.);}`;
const FSK = `varying vec2 q;void main(){if(length(q)>=1.)discard;gl_FragColor=vec4(0.);}`;
const MAXB = { transparent: true, depthWrite: false, depthTest: true, blending: T.CustomBlending, blendEquation: T.MaxEquation };
// glow(at, size, strength): at is [x, n, u] or a three.js vector (it is kept: move it and the glow moves); size is its radius in metres; strength 0 to 1 (bare paper at the very middle at 1).
// Returns { set(strength), at, mesh }. Change strength every frame if you like (a flicker): it is one number on the GPU. A glow costs two draw calls while its strength is over 0, none at 0.
export function glow(at, size = 1, strength = 1) {
  const p = Array.isArray(at) ? v(...at) : at, u = { at: { value: p }, size: { value: size }, str: { value: strength * K }, push: { value: Math.min(size * .3, 1) }, gk: GK };
  const m = new T.Mesh(GEO, new T.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, ...MAXB, blendEquationAlpha: T.MaxEquation }));   // its light: red up, alpha untouched
  const s = new T.Mesh(GEO, new T.ShaderMaterial({ uniforms: u, vertexShader: VSK, fragmentShader: FSK, ...MAXB, blendEquationAlpha: T.MinEquation }));   // its mark on the sky: colour untouched, alpha to 0
  const g = new T.Group(), all = [m, s]; all.forEach((o, i) => { o.frustumCulled = false; o.renderOrder = 10 + i; o.castShadow = o.receiveShadow = false; o.visible = strength > 0; g.add(o); }); if (ON) { scene.add(g); globalThis.GAS_GLOW = true; }   // (the group is what the views show and put away with the element that asked; the glow itself goes out when its strength is 0)
  if (ON) GLOWS.push({ at: p, u, all, g });   // (core/copies.js draws each one again at the copy of the lot beyond the world's edge)
  return { mesh: m, at: p, set(t) { u.str.value = t * K; all.forEach(o => { o.visible = t > 0; }); } };
}
// the dials (core/tuning.js): every glow at once, stronger or weaker. One number shared by all of them
export const controls = () => ON ? [{ group: 'lamps', label: 'lamps', order: 11, dials: [{ id: 'glow', label: 'glow round every light', min: 0, max: 2, step: .05, value: 1, format: v => v === 1 ? 'as now' : 'x' + v.toFixed(2), set: v => { GK.value = v; } }] }] : [];
