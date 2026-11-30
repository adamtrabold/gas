// THE GLOW OF ELECTRICITY (owner.md 60, 61: "They should have noir glow"; "The glow is related to the electricity in general"). One helper any element asks for: k.glow(at, size, strength).
// What it is: the halation round a hot light in black-and-white film, made in the world and in the grain, not laid over the picture. A glow is a soft disc of light in the air round the source, always square to
// you, standing at the source's place (so what stands in front of the source covers its glow, and the glow lies over what is behind it, as lit haze does). It is drawn into the picture of tones like any surface, but
// it can only make a place LIGHTER: it is blended by taking the lighter of the two (MAX), so where something behind it is already lighter, that wins, and the grain stays that thing's own grain (the glow writes none).
// So a glow is grain thinning toward bare paper as you near the source, on the mast, the wall, the sky behind it alike. In the sky (which has no surface) the printer reads the glow from the green channel
// (one line in core/printer.js, active only where a glow has been drawn on the sky: the glow leaves the mark .193 in alpha, where the cleared sky has 1 and no surface writes it).
// It lights nothing: a glow is how the light looks, not what it does. What a light does is a real light (a three.js light, k.lamp). Night only: by day the glow of a lamp can't be seen, and nothing is built.
// Dial: ?glow= (strength, 1 by default; 0 builds none). Owned with the core (see ../README.md).
import * as T from './three.js';
import { num } from './routes.js';
import { scene, v } from './stage.js';
import { NIGHT } from './lights.js';

const K = num('glow', 1), ON = NIGHT && K > 0, GEO = new T.PlaneGeometry(2, 2);
const VS = `uniform vec3 at;uniform float size,push;varying vec2 q;void main(){q=position.xy;vec4 m=viewMatrix*vec4(at,1.);m.xy+=position.xy*size;m.z+=push;gl_Position=projectionMatrix*m;}`;
// the falloff: a hot core, then a long soft shoulder (film halation is mostly shoulder). g: how much lighter (0 nothing, 1 bare paper)
const FS = `uniform float str;varying vec2 q;void main(){float r=length(q);if(r>=1.)discard;float g=str*(.55*pow(1.-r,3.)+.45*pow(1.-r,1.4)*exp(-2.*r));gl_FragColor=vec4(g,0.,0.,.193);}`;   // rgb taken by MAX: only red (the paper left) can rise; alpha by MIN: .193 marks 'a glow is here' where the cleared sky had 1
// glow(at, size, strength): at is [x, n, u] or a three.js vector (it is kept: move it and the glow moves); size is its radius in metres; strength 0 to 1 (bare paper at the very middle at 1).
// Returns { set(strength), at, mesh }. Change strength every frame if you like (a flicker): it is one number on the GPU. Each glow is one draw call while its strength is over 0.
export function glow(at, size = 1, strength = 1) {
  const p = Array.isArray(at) ? v(...at) : at, u = { at: { value: p }, size: { value: size }, str: { value: strength * K }, push: { value: Math.min(size * .3, 1) } };
  const m = new T.Mesh(GEO, new T.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, depthTest: true, blending: T.CustomBlending, blendEquation: T.MaxEquation, blendEquationAlpha: T.MinEquation }));
  m.frustumCulled = false; m.renderOrder = 10; m.castShadow = m.receiveShadow = false; m.visible = strength > 0; const g = new T.Group(); g.add(m); if (ON) scene.add(g);   // (the group is what the views show and put away with the element that asked; the glow itself goes out when its strength is 0)
  return { mesh: m, at: p, set(s) { u.str.value = s * K; m.visible = s > 0; } };
}
