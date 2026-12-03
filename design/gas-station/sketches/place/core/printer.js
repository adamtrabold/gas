// THE PRINTER: the last pass. The scene is drawn once into a picture of tones (core/look.js); this turns that picture into two values, paper and ink.
// In the grain look every tone is printed here as fine grain (grainInk), and the sky and the far land, which have no surface, are worked out here
// from the direction each pixel looks (skyT: its GLSL belongs to the sky element, elements/sky.js). It also owns the drawing's size and density.
// The contour, the halo and "far things are lost" are the earlier looks'. Owned by whoever holds the look (see ../README.md).
import * as T from './three.js';
import { Q, num, VIEWER, NN, GR, LOOK, PICK, DOTS, STILL } from './routes.js';
import { RAD } from './plan.js';
import { R, cam, FOV } from './stage.js';
import { SU, SG, SGL, DEPTH, NV } from './look.js';
import { NIGHT, MOONI, MOON, SUN, sun, hemi, sunAt } from './lights.js';
import { ELEMENTS } from '../elements/index.js';

// the sky's GLSL comes from the one element that declares `sky`. with none, the sky is plain paper
const SKYS = ELEMENTS.filter(e => e.sky); if (SKYS.length > 1) throw new Error('more than one element declares a sky: ' + SKYS.map(e => e.name).join(', '));
const SKY = ELEMENTS.find(e => e.skyOver)?.skyOver || (SKYS.length ? SKYS[0].sky : 'float skyT(vec3 dir){return dir.y<0.?skyA.x:0.;}');   // skyOver: a study that stands in for the whole sky only when its word is in the address (elements/distance.js); otherwise unset and nothing changes
// THE AIR (owner.md 66, 71; core/look.js DEPTH): every surface's tone is pulled toward the air's with distance: at night from air0 to air1 metres, at most
// airk of the way, toward airn (the low night sky's tone); by day only from aird0 to aird1 metres, past the tower, so the tower keeps its day drawing, at most
// airkd toward the day's far tone. Far things go flatter and paler; near things keep their full dark and light. #…-depth0: empty, the look before it
const SKYU = ELEMENTS.find(e => e.skyOver)?.skyUniforms || {};   // the sky element's own dials (elements/distance.js: the horizon glow, the clouds, the ranges), as uniforms on this pass
const f4 = x => (+x).toFixed(4), AIRU = { airA: { value: new T.Vector4(+f4(num('airn', NV ? .66 : .62)), +f4(num('air0', 15)), +f4(num('air1', 90)), +f4(num('airk', .65))) }, airB: { value: new T.Vector4(+f4(num('aird0', 65)), +f4(num('aird1', 125)), +f4(num('airkd', .45)), 0) } },   // (uniforms, so the panel can turn them live: controls(), below)
  AIRG = !DEPTH.air ? '' : `tn=mix(tn,night>.5?airA.x:skyA.x,(night>.5?smoothstep(airA.y,airA.z,dist)*airA.w:smoothstep(airB.x,airB.y,dist)*airB.z));`;
export const quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
  uniforms: { sunV: { value: SUN.clone() }, tm: { value: 0 }, /* sunV: the real sun, tm: seconds since load (?ctime in a still), for the sky (elements/distance.js: the ranges' light, the clouds' drift) */ t: { value: null }, td: { value: null }, res: { value: new T.Vector2() }, inv: { value: new T.Matrix4() }, eye: { value: new T.Vector3() }, cpA: { value: new T.Vector3() }, cpT: { value: new T.Vector4() } /* the station's copy beyond the world's edge (x, n it is moved by, 0/1 drawn) and the tower's (x, n of its middle there, how far its feet reach, 0/1 drawn): core/copies.js */, night: { value: NIGHT ? 1 : 0 }, f: { value: 0 }, lost: { value: num('lost', NN || GR ? 1e5 : 105) }, grOn: { value: GR }, gpx: { value: 2 }, gsoft: { value: num('gsoft', .05) }, gcomp: { value: num('gcomp', .62) }, bn: { value: null }, moonD: { value: new T.Vector3(0, 1, 0) }, moonR: { value: 0 }, skyA: { value: new T.Vector4(.07, num('cloud', .6), VIEWER ? 1 : 0, 0) }, /* skyA.z: the object viewer shows a thing alone, with no sky or far land behind it */ pxa: SU.pxa, pxs: SU.pxs, bnT: SU.bnT, bnZt: SU.bnZt, ect: SU.ect, sgP: SU.sgP, sgQ: SU.sgQ, gT: SU.gT, gD: SU.gD, gK: SU.gK, sgOn: SU.sgOn, lineOn: { value: num('line', GR ? 0 : 1) }, lw: { value: new T.Vector2(...[[1.25, 1], [1.7, .35], [.8, .5], [1.25, 1]][LOOK]) }, grey: { value: num('grey', LOOK === 3 || PICK ? 1 : 0) }, dbg: { value: num('dbg', 0) }, halo: { value: DOTS && !NN && !GR ? num('halo', 2.1) : num('halo', 0) }, farG: { value: NN && MOONI && !GR ? 1 : 0 }, ...AIRU, ...SKYU },
  vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `
  precision highp float;varying vec2 v;uniform sampler2D t,td;uniform vec2 res;uniform mat4 inv;uniform vec3 eye;uniform float night,f,lost,pxa,pxs,lineOn,grey,dbg,halo,farG,grOn,gpx,gsoft,gcomp,moonR;uniform vec2 lw;uniform vec3 cpA;uniform vec4 cpT;uniform sampler2D bn,bnT,bnZt,ect;uniform vec3 moonD;uniform vec4 skyA,sgP,sgQ;uniform float sgOn;uniform vec3 sunV;uniform float tm;uniform vec4 airA,airB;
  // ---- THE PRINTER (owner.md 46): every tone becomes fine grain here, and nowhere else. The grain is the PAPER's: it is fixed to the screen, about half a point across, with no rows and no pattern
  // (a blue noise: every grain keeps its distance from the next), so there is nothing to beat against the phone's pixels and nothing to shimmer: when you stand still not one grain moves, and when you move the tones slide under it.
  float grainInk(float t){if(t<=.012)return 0.;if(t>=.988)return 1.;float n=.03+.94*texture2D(bn,gl_FragCoord.xy/(gpx*128.)).r;t=mix(.5+(t-.5)*gcomp,t,pow(abs(2.*t-1.),3.));return smoothstep(n-gsoft,n+gsoft,t);}   // (gcomp: the pattern is read between its points, which crowds its values toward the middle; the tone is squeezed the same way first, so a 40% tone prints 40% ink)
${SGL}
  // the surface grain (the default): the material has handed on each point's grain (c.b); the sky and far land get the directions' grain. a tone over its threshold is ink
  float printN(float t,float n,float so){if(t<=.012)return 0.;if(t>=.988)return 1.;t=texture2D(ect,vec2(t*.996+.002,.5)).r;float k=smoothstep(n-gsoft,n+gsoft,t);return so<.0005?k:mix(t,k,1.-so);}   // (ect: the screen grain's own curve, so a tone prints the same share of ink as it did)   (so, the softness (core/tuning.js: grain): the speck goes so of the way back to the tone's own grey, so the same ink on average, less contrast. At 0 it is pure two values, as it was)
${SKY}

  float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float n3(vec3 x){vec3 i=floor(x),q=fract(x);q=q*q*(3.-2.*q);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),q.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),q.x),q.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),q.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),q.x),q.y),q.z);}
  float zl(float d){return 150./(1500.-d*1499.9);}
  // is there an outline or a square corner within r pixels of here? an outline is a jump in depth; a corner is a bend in 1/depth
  float edge(float z,float r){float wv=1./z,lap=-6.*wv,far=0.;for(int i=0;i<6;i++){float a=float(i)*1.0472+.5;vec2 o=vec2(cos(a),sin(a))*r/res;float dn=texture2D(td,v+o).x,zn=dn>=.99999?1e5:zl(dn);lap+=1./zn;far=max(far,zn-z);}
    return far>.09+.04*z?1.:abs(lap)>.0042*wv*r?.8:0.;}
  void main(){
    float d=texture2D(td,v).x;vec4 c=texture2D(t,v);bool lit=c.a<.6;
    vec3 paper=vec3(.925,.905,.86),black=vec3(.078,.074,.07);float ink,gr=1.;
    if(d>=.99999){ink=1.-c.r;}   // night: past the ground's edge the moonlit desert floor carries on, pale, to a true horizon
    else{
      vec4 w=inv*vec4(v*2.-1.,d*2.-1.,1.);vec3 p=w.xyz/w.w;float dist=distance(p,eye);
      if(!lit)ink=clamp((.5-c.r)*4.+.5,0.,1.);                                                            // paint: flat and sharp
      else{ink=1.-c.r;gr=c.g;
        if(lineOn>.5&&c.a>.215){float z=zl(d);if(z<60.){                                                   // the contour. a brush line with weight: heavy where the form is in shade, thin and broken where it is lit, swelling and thinning along its length
            float tone=c.b,sw=n3(p*1.6)*.6+n3(p*4.3)*.4,wd=mix(.011,.05,smoothstep(.12,.75,tone))*mix(1.,.4+1.4*sw,lw.y)*lw.x,r=clamp(wd/(z*pxa),.75*pxs,4.5*pxs);
            {float brk=tone<.3?smoothstep(.34,.46,sw):1.;float e0=edge(z,max(r-.5,.5)),e1=edge(z,r),e2=edge(z,r+.5),e3=edge(z,r+1.),k=(e0+e1+e2+e3)*.25;if(max(max(e0,e1),max(e2,e3))<.9&&tone<.3)k*=smoothstep(.42,.58,sw);      // a corner in the light is let go more often than an outline
              k*=brk;if(tone>.93)ink=mix(ink,tone>.995?ink:0.,k*smoothstep(.4,.5,sw));else ink=max(ink,k);}}}                                     // in black, a line of paper; in the full dark, nothing
        if(halo>.05&&c.a<.235&&c.b>.1){float z=zl(d),w=1./z,nr=0.;for(int i=0;i<4;i++){float a=float(i)*.7854+.3;vec2 o=vec2(cos(a),sin(a))*halo*pxs*(i-(i/2)*2==0?1.:.6)/res;nr=max(nr,1./zl(texture2D(td,v+o).x)+1./zl(texture2D(td,v-o).x)-2.*w);}if(nr*z*z>.1+.045*z)ink=0.;}   // the illustrator's paper edge: shade on the ground or a wall stops just short of anything standing in front of it, so a thing in shade never sinks into what is behind it. (a jump in depth, not a slope: 1/depth runs straight across a flat floor however far off, and bends only where something stands in front)
      }
      float far=lost+(n3(p*.06)-.5)*30.;if(dist>far&&dist<330.)ink=night;if(farG>.5&&dist>240.)ink=1.;                               // far things are lost
    }
    if(grOn>.5){vec4 wf=inv*vec4(v*2.-1.,1.,1.);vec3 dir=normalize(wf.xyz/wf.w-eye);float tn=-1.,gso=gT.w;
      if(d>=.99999)tn=skyA.z>.5?(night>.5?.93:skyA.x):skyT(dir);   /* the viewer's plain ground behind a thing: by day the world's own far tone (skyA.x, farday), not bare paper (director: the close-ups had slipped back to the blinding day) */
#ifdef GLOW
      if(d>=.99999&&c.a<.09)tn=min(tn,1.-c.r);   // a glow in the sky (core/glow.js): it marks alpha 0, which no surface (.18 and up), the cleared sky (1) or any mix of them has; its light is in red. Compiled in only once a glow exists, so routes with none run the very same shader as before
#endif
      
      else if(lit){vec4 w=inv*vec4(v*2.-1.,d*2.-1.,1.);vec3 p=w.xyz/w.w;float dist=distance(p,eye);tn=1.-c.r;gso=gT.z+(gT.w-gT.z)*smoothstep(gD*.5,gD*2.,dist);
        vec2 ww=vec2(p.x,-p.z);ww-=258.*floor((ww+129.)/258.);float inLot=step(abs(ww.x),34.)*step(-3.3,ww.y)*step(ww.y,56.);if(p.y<.05){if(dist>80.)tn=mix(tn,skyT(dir),max(smoothstep(80.,110.,dist)*inLot,smoothstep(90.,125.,dist)));}else{vec2 pn=vec2(p.x,-p.z);float ramp=smoothstep(0.,20.,129.-max(abs(eye.x),abs(eye.z))),fa=0.,inT=cpT.w*step(max(abs(pn.x-cpT.x),abs(pn.y-cpT.y)),cpT.z);
          if(cpA.z>.5){vec2 q=pn-cpA.xy;fa=max(step(abs(q.x),34.)*step(-3.3,q.y)*step(q.y,56.),step(1.,abs(cpA.y))*step(q.y,-1.)*step(-16.,q.y))*(1.-inT)*smoothstep(70.,92.,dist);}   // (the tower has its own: it stays whole while its copy is near)
          if(inT>.5)fa=smoothstep(92.,125.,dist);
          if(fa>0.)tn=mix(tn,skyT(dir),fa*ramp);}${AIRG}}   // the lot's ground is lost by 110 m and the open ground goes plain by 125 m, as before; the lot is found by where it stands in the world's 258 m square, so its copy beyond the edge is the same. WHAT STANDS on the lot (the station, canopy, tower) is not faded
        // into the sky behind it: that mix showed the mountains through it and read as see-through (owner.md 85: "things are disappearing. They become translucent"). How pale it goes with distance is the paler air's (AIRG, next, and its dials).
        // Only a COPY is let go: the station, the tower and the road's poles and fence are also drawn at their copy beyond the world's edge (core/copies.js), so that crossing the edge moves nothing. A copy is whole at the edge itself and
        // thins into what is behind it as you walk away from the edge, only where it is far from you (the station's copy from 70 to 92 m, the tower's from 92 to 125 m, so it stays whole while it is near), and is no longer drawn once it is gone.
        // Nothing near you changes, and a thing standing inside the world (the original) is never touched. cpA and cpT say where the copies are (copies.js sets them; both 0 in the middle of the world).
      if(tn>=0.)ink=sgOn<.5?grainInk(tn):printN(tn,d>=.99999?skyU(dir,gT.y):c.b,gso);}
    float g=f<-.5?0.:(fract(sin(dot(floor(v*res/pxs),vec2(12.9898,78.233)))*43758.5453)-.5)*.02;
    vec3 pap=paper*(1.+.34*(gr-.5)*grey*step(d,.99998)*step(.19,c.a)*step(c.a,.6));                // paper look: each thing's own paper in real grey under the ink. the open ground, the road and the sky stay plain                                               // paper look: each thing's own paper, in real grey, under the ink
    gl_FragColor=vec4(mix(pap+g,black+g*.5,ink),1.);
    if(dbg>.5)gl_FragColor=dbg<1.5?vec4(vec3(c.r),1.):dbg<2.5?vec4(vec3(c.g),1.):dbg<3.5?vec4(vec3(c.b),1.):vec4(vec3(fract(zl(d))),1.);}` }));
// the grain's pattern, a blue noise 128 points square, is made in core/look.js (BNZ): the screen grain (#…-screen) reads it here as it always did
quad.material.uniforms.bn.value = SU.bnT.value;
quad.onBeforeRender = () => { const qu = quad.material.uniforms; qu.tm.value = STILL ? num('ctime', 0) : performance.now() / 1000; if (qu.ctm) qu.ctm.value = qu.tm.value * qu.cSpd.value + qu.cT0.value;   /* the clouds' own clock: as tm, unless their speed dial is turned (elements/distance.js) */ if (globalThis.GAS_GLOW && !('GLOW' in quad.material.defines)) { quad.material.defines.GLOW = ''; quad.material.needsUpdate = true; } };   // (GAS_GLOW: core/glow.js says a glow exists)   // the clouds drift (elements/distance.js); a still holds one moment
if (GR && MOONI) { const u = quad.material.uniforms, l = .62 * (MOONI / Math.PI * Math.max(MOON.y, 0) + .01); u.moonD.value.copy(MOON); u.moonR.value = num('moonsize', 13) / 2 * RAD; u.skyA.value.x = SU.nightB.value.x + (SU.nightT.value.x - SU.nightB.value.x) * Math.pow(1 - Math.min(1, l / SU.nightB.value.z), SU.nightB.value.w); }   // the far desert floor at night: the tone of open moonlit ground
{ const u = quad.material.uniforms; u.skyA.value.w = GR && !SG ? 1 : 0; if (GR && !SG && !NIGHT) u.skyA.value.x = num('farday', .22); }   // the day with no blinding highlights (owner.md 49): the sky and the far desert floor carry a tone
export const printerTime = () => quad.material.uniforms.tm.value;
export const ps = new T.Scene(), pc = new T.Camera(); ps.add(quad); export let rt, DPX = 1;
// the drawing is made at the screen's own density (up to 3, and no more than about 3.4 million points). marks are sized in screen points, so a denser screen gets finer edges, not finer marks.
// only if the phone can't keep up does it drop, gently, and never under 2 (or the screen's own density if that is less): at that the edges are soft, not blocky. ?res= fixes it
// The drawing is never stretched by a few percent onto the phone's pixels: that alone makes any fine pattern beat (his iPhone asked for 2.97 where the screen is 3). The steps are the screen's density, two thirds of it, half of it.
const STEPS = () => { const m = Math.min(num('dpr', 3), devicePixelRatio || 1); return m >= 3 ? [m, m * 2 / 3] : m >= 2 ? [m, m * .75] : [m]; }, FLOOR = () => STEPS().length - 1; let RES = num('res', 1), STEP = 0;
let BLOCK = false, BD = 0; export const benchHold = (lock, d) => { BLOCK = lock; if (BD !== d) { BD = d; size(); } };   // the speed test (core/bench.js): no step down while it runs, and a density to draw at. false and 0: as before
export const stepDown = () => { if (BLOCK || HOLD || STEP >= FLOOR() || Q.has('res')) return false; STEP++; size(); return true; };
// owner.md 83: the panel can hold the full density ("sharpness: always sharp"), even if frames then run long. Off (automatic) is as before
// the size cap (maxpx, about 5.2 million points) only lowers the density on 'auto'. with 'sharp' or 'sharper' held it is not applied, so a big window on a 2x screen stays at 2 and does not drop to 1.5 (owner.md 95). an explicit ?maxpx= in the address still counts.
// 'auto' as before; 'sharp' holds the screen's full density; 'sharper' holds 2.5 (on a 3x screen: specks 1.2 times as big instead of 1.5 at the 2x fallback). Never above the screen's own
let HOLD = false, FORCE = 0; export const holdSharp = v => { const was = [HOLD, FORCE, STEP]; HOLD = v === 'sharp' || v === 'sharper'; FORCE = v === 'sharper' ? 2.5 : 0; if (HOLD) STEP = 0; if (was[0] !== HOLD || was[1] !== FORCE || was[2] !== STEP) size(); };
export const drawing = () => ({ now: DPX, full: STEPS()[0] });   // one clean step down in density, if there is one left. the frame loop asks for it when frames run long
export function size() { const w = innerWidth, h = innerHeight, st = STEPS(); let d = BD || st[Math.min(STEP, st.length - 1)]; if (FORCE) d = Math.min(FORCE, st[0]); while ((!HOLD || Q.has('maxpx')) && d * d * w * h > num('maxpx', 5.2e6) && d > 1.01) d = d > 2.01 ? 2 : d > 1.51 ? 1.5 : 1; d *= RES; DPX = d; quad.material.uniforms.gpx.value = SG ? num('gpx', d >= 2.5 ? 2 : d >= 1.4 ? 1.5 : 1) : 2; R.setPixelRatio(d); R.setSize(w, h); cam.aspect = w / h; cam.fov = FOV(); cam.updateProjectionMatrix(); rt?.dispose();
  const W = R.domElement.width, H = R.domElement.height; rt = new T.WebGLRenderTarget(W, H, { samples: num('msaa', 4), minFilter: T.NearestFilter, magFilter: T.NearestFilter }); rt.depthTexture = new T.DepthTexture(W, H); const u = quad.material.uniforms; u.res.value.set(W, H); SU.pxa.value = 2 * Math.tan(FOV() / 2 * RAD) / H; SU.sgP.value.x = num('gpx', d >= 2.5 ? 1.25 : d >= 1.4 ? 1.1 : 1); SU.pxs.value = d; dispatchEvent(new Event('drawdensity')); }   // (finegrain, core/look.js: smaller specks, never under .9 px, where they would alias)
addEventListener('resize', size); size();

// THE DIALS that belong to the last pass and the light (core/tuning.js gathers them): the paler air far off, the moon, the day's light. Each one only changes a number.
// With nothing changed nothing here runs. A dial put back to where it started puts back the exact number it started from (reset), not a rounded one.
export const controls = () => {
  const u = quad.material.uniforms, A = u.airA.value, B = u.airB.value, pc = v => Math.round(v * 100) + ' %', m = v => v + ' m', deg = v => v + '°', out = [];
  if (DEPTH.air && GR) out.push({ group: 'air', label: 'paler air far off', order: 21, note: NIGHT ? 'At night far things fade toward the air\'s tone.' : 'Far things settle into the far ground\'s grey; bright walls dim a little too.', dials: NIGHT ? [
    { id: 'from', label: 'starts at', min: 0, max: 80, step: 1, value: A.y, format: m, set: v => { A.y = Math.min(v, A.z - 1); } },
    { id: 'full', label: 'fully pale by', min: 20, max: 250, step: 1, value: A.z, format: m, set: v => { A.z = Math.max(v, A.y + 1); } },
    { id: 'how', label: 'how pale', min: 0, max: 1, step: .01, value: A.w, format: pc, set: v => { A.w = v; } },
    { id: 'tone', label: 'darkness of the air', min: .3, max: .95, step: .01, value: A.x, format: pc, set: v => { A.x = v; } } ] : [
    { id: 'dayfrom', label: 'starts at', min: 10, max: 150, step: 1, value: B.x, format: m, set: v => { B.x = Math.min(v, B.y - 1); } },
    { id: 'dayfull', label: 'fully pale by', min: 30, max: 300, step: 1, value: B.y, format: m, set: v => { B.y = Math.max(v, B.x + 1); } },
    { id: 'dayhow', label: 'how pale', min: 0, max: 1, step: .01, value: B.z, format: pc, set: v => { B.z = v; } } ] });
  if (NIGHT && MOONI && GR) { const M0 = MOON.clone(), sky0 = u.skyA.value.x, el0 = Math.round(Math.asin(MOON.y) / RAD * 2) / 2;
    let el = el0, mi = MOONI;
    const apply = () => { if (el === el0) MOON.copy(M0); else { let h = 17; for (; h < 30; h += .01) if (-sunAt(h).y >= Math.sin(el * RAD)) break; MOON.copy(sunAt(h).negate()); }
      SU.sunD.value.copy(MOON); SU.sunA.value.set(-MOON.x, 0, -MOON.z).normalize(); u.moonD.value.copy(MOON); sun.intensity = mi; SU.moonK.value = mi / Math.PI;
      if (el === el0 && mi === MOONI) { u.skyA.value.x = sky0; return; } const l = .62 * (mi / Math.PI * Math.max(MOON.y, 0) + .01); u.skyA.value.x = SU.nightB.value.x + (SU.nightT.value.x - SU.nightB.value.x) * Math.pow(1 - Math.min(1, l / SU.nightB.value.z), SU.nightB.value.w); };
    out.push({ group: 'moon', label: 'moon', order: 22, dials: [
      { id: 'height', label: 'how high it stands', min: 5, max: 75, step: .5, value: el0, format: deg, set: v => { el = v; apply(); } },
      { id: 'light', label: 'how much it lights', min: 0, max: 4, step: .05, value: MOONI, format: v => v === MOONI ? 'as now' : 'x' + (v / MOONI).toFixed(2), set: v => { mi = v; apply(); } },
      { id: 'size', label: 'how big it looks', min: 2, max: 30, step: .5, value: +(u.moonR.value * 2 / RAD).toFixed(1), format: deg, set: (v, d) => { u.moonR.value = v / 2 * RAD; } } ] }); }
  if (!NIGHT && GR) { const D = SU.sgD.value, F0 = D.x, Qv = SU.sgQ.value, sky0 = u.skyA.value.x, hemi0 = hemi.intensity;
    out.push({ group: 'daylight', label: 'day light', order: 23, dials: [
      { id: 'floor', label: 'sunlit things: how white', min: 0, max: .3, step: .005, value: D.x, format: v => v === F0 ? 'as now' : (v < F0 ? 'whiter, ' : 'greyer, ') + pc(v) + ' grey', set: v => { D.x = v; } },
      { id: 'reach', label: 'how much sun it takes to turn white', min: .3, max: 3, step: .05, value: D.y, format: v => v.toFixed(2), set: v => { D.y = v; } },
      { id: 'curve', label: 'sun and shade: how far apart', min: 1, max: 5, step: .05, value: Qv.z, format: v => v.toFixed(2), set: v => { Qv.z = v; } },
      { id: 'skylight', label: 'light in the shade', min: 0, max: 3, step: .05, value: hemi0, format: v => v.toFixed(2), set: v => { hemi.intensity = v; } },
      { id: 'far', label: 'far ground and sky: how dark', min: 0, max: .6, step: .01, value: sky0, format: pc, set: v => { u.skyA.value.x = v; } } ] }); }
  return out; };
