// THE PRINTER: the last pass. The scene is drawn once into a picture of tones (core/look.js); this turns that picture into two values, paper and ink.
// In the grain look every tone is printed here as fine grain (grainInk), and the sky and the far land, which have no surface, are worked out here
// from the direction each pixel looks (skyT: its GLSL belongs to the sky element, elements/sky.js). It also owns the drawing's size and density.
// The contour, the halo and "far things are lost" are the earlier looks'. Owned by whoever holds the look (see ../README.md).
import * as T from './three.js';
import { Q, num, VIEWER, NN, GR, LOOK, PICK, DOTS, STILL } from './routes.js';
import { RAD } from './plan.js';
import { R, cam, FOV } from './stage.js';
import { SU, SG, SGL, DEPTH, NV, GFINE, GSOFT, GFK, GSA } from './look.js';
import { NIGHT, MOONI, MOON, SUN } from './lights.js';
import { ELEMENTS } from '../elements/index.js';

// the sky's GLSL comes from the one element that declares `sky`. with none, the sky is plain paper
const SKYS = ELEMENTS.filter(e => e.sky); if (SKYS.length > 1) throw new Error('more than one element declares a sky: ' + SKYS.map(e => e.name).join(', '));
const SKY = ELEMENTS.find(e => e.skyOver)?.skyOver || (SKYS.length ? SKYS[0].sky : 'float skyT(vec3 dir){return dir.y<0.?skyA.x:0.;}');   // skyOver: a study that stands in for the whole sky only when its word is in the address (elements/distance.js); otherwise unset and nothing changes
// THE AIR (owner.md 66, 71; core/look.js DEPTH): every surface's tone is pulled toward the air's with distance: at night from air0 to air1 metres, at most
// airk of the way, toward airn (the low night sky's tone); by day only from aird0 to aird1 metres, past the tower, so the tower keeps its day drawing, at most
// airkd toward the day's far tone. Far things go flatter and paler; near things keep their full dark and light. #…-depth0: empty, the look before it
const f4 = x => (+x).toFixed(4), AIRG = !DEPTH.air ? '' : `tn=mix(tn,night>.5?${f4(num('airn', NV ? .66 : .62))}:skyA.x,(night>.5?smoothstep(${f4(num('air0', 15))},${f4(num('air1', 90))},dist)*${f4(num('airk', .65))}:smoothstep(${f4(num('aird0', 65))},${f4(num('aird1', 125))},dist)*${f4(num('airkd', .45))}));`;
export const quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
  uniforms: { sunV: { value: SUN.clone() }, tm: { value: 0 }, /* sunV: the real sun, tm: seconds since load (?ctime in a still), for the sky (elements/distance.js: the ranges' light, the clouds' drift) */ t: { value: null }, td: { value: null }, res: { value: new T.Vector2() }, inv: { value: new T.Matrix4() }, eye: { value: new T.Vector3() }, night: { value: NIGHT ? 1 : 0 }, f: { value: 0 }, lost: { value: num('lost', NN || GR ? 1e5 : 105) }, grOn: { value: GR }, gpx: { value: 2 }, gsoft: { value: num('gsoft', .05) }, gcomp: { value: num('gcomp', .62) }, bn: { value: null }, moonD: { value: new T.Vector3(0, 1, 0) }, moonR: { value: 0 }, skyA: { value: new T.Vector4(.07, num('cloud', .6), VIEWER ? 1 : 0, 0) }, /* skyA.z: the object viewer shows a thing alone, with no sky or far land behind it */ pxa: SU.pxa, pxs: SU.pxs, bnT: SU.bnT, bnZt: SU.bnZt, ect: SU.ect, sgP: SU.sgP, sgQ: SU.sgQ, sgOn: SU.sgOn, lineOn: { value: num('line', GR ? 0 : 1) }, lw: { value: new T.Vector2(...[[1.25, 1], [1.7, .35], [.8, .5], [1.25, 1]][LOOK]) }, grey: { value: num('grey', LOOK === 3 || PICK ? 1 : 0) }, dbg: { value: num('dbg', 0) }, halo: { value: DOTS && !NN && !GR ? num('halo', 2.1) : num('halo', 0) }, farG: { value: NN && MOONI && !GR ? 1 : 0 } },
  vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `
  precision highp float;varying vec2 v;uniform sampler2D t,td;uniform vec2 res;uniform mat4 inv;uniform vec3 eye;uniform float night,f,lost,pxa,pxs,lineOn,grey,dbg,halo,farG,grOn,gpx,gsoft,gcomp,moonR;uniform vec2 lw;uniform sampler2D bn,bnT,bnZt,ect;uniform vec3 moonD;uniform vec4 skyA,sgP,sgQ;uniform float sgOn;uniform vec3 sunV;uniform float tm;
  // ---- THE PRINTER (owner.md 46): every tone becomes fine grain here, and nowhere else. The grain is the PAPER's: it is fixed to the screen, about half a point across, with no rows and no pattern
  // (a blue noise: every grain keeps its distance from the next), so there is nothing to beat against the phone's pixels and nothing to shimmer: when you stand still not one grain moves, and when you move the tones slide under it.
  float grainInk(float t){if(t<=.012)return 0.;if(t>=.988)return 1.;float n=.03+.94*texture2D(bn,gl_FragCoord.xy/(gpx*128.)).r;t=mix(.5+(t-.5)*gcomp,t,pow(abs(2.*t-1.),3.));return smoothstep(n-gsoft,n+gsoft,t);}   // (gcomp: the pattern is read between its points, which crowds its values toward the middle; the tone is squeezed the same way first, so a 40% tone prints 40% ink)
${SGL}
  // the surface grain (the default): the material has handed on each point's grain (c.b); the sky and far land get the directions' grain. a tone over its threshold is ink
  float printN(float t,float n){if(t<=.012)return 0.;if(t>=.988)return 1.;t=texture2D(ect,vec2(t*.996+.002,.5)).r;return ${GSOFT ? `mix(t,smoothstep(n-gsoft,n+gsoft,t),${f4(GSA)})` : 'smoothstep(n-gsoft,n+gsoft,t)'};}   // (ect: the screen grain's own curve, so a tone prints the same share of ink as it did)   (softgrain, core/look.js: the speck is GSA of the way from the tone's own grey to ink or paper: the same ink on average, less contrast)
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
    if(grOn>.5){vec4 wf=inv*vec4(v*2.-1.,1.,1.);vec3 dir=normalize(wf.xyz/wf.w-eye);float tn=-1.;
      if(d>=.99999)tn=skyA.z>.5?(night>.5?.93:skyA.x):skyT(dir);   /* the viewer's plain ground behind a thing: by day the world's own far tone (skyA.x, farday), not bare paper (director: the close-ups had slipped back to the blinding day) */
#ifdef GLOW
      if(d>=.99999&&c.a<.09)tn=min(tn,1.-c.r);   // a glow in the sky (core/glow.js): it marks alpha 0, which no surface (.18 and up), the cleared sky (1) or any mix of them has; its light is in red. Compiled in only once a glow exists, so routes with none run the very same shader as before
#endif
      
      else if(lit){vec4 w=inv*vec4(v*2.-1.,d*2.-1.,1.);vec3 p=w.xyz/w.w;float dist=distance(p,eye);tn=1.-c.r;
        if(dist>80.){float inLot=step(abs(p.x),34.)*step(-3.3,-p.z)*step(-p.z,56.);tn=mix(tn,skyT(dir),max(smoothstep(80.,110.,dist)*inLot,p.y<.05?smoothstep(90.,125.,dist):0.));}${AIRG}}   // the lot and what stands on it are lost by 110 m (so the place can come round again unseen). the open ground goes plain at the same distance. the road and its poles are not lost: they repeat
      if(tn>=0.)ink=sgOn<.5?grainInk(tn):printN(tn,d>=.99999?skyU(dir):c.b);}
    float g=f<-.5?0.:(fract(sin(dot(floor(v*res/pxs),vec2(12.9898,78.233)))*43758.5453)-.5)*.02;
    vec3 pap=paper*(1.+.34*(gr-.5)*grey*step(d,.99998)*step(.19,c.a)*step(c.a,.6));                // paper look: each thing's own paper in real grey under the ink. the open ground, the road and the sky stay plain                                               // paper look: each thing's own paper, in real grey, under the ink
    gl_FragColor=vec4(mix(pap+g,black+g*.5,ink),1.);
    if(dbg>.5)gl_FragColor=dbg<1.5?vec4(vec3(c.r),1.):dbg<2.5?vec4(vec3(c.g),1.):dbg<3.5?vec4(vec3(c.b),1.):vec4(vec3(fract(zl(d))),1.);}` }));
// the grain's pattern, a blue noise 128 points square, is made in core/look.js (BNZ): the screen grain (#…-screen) reads it here as it always did
quad.material.uniforms.bn.value = SU.bnT.value;
quad.onBeforeRender = () => { quad.material.uniforms.tm.value = STILL ? num('ctime', 0) : performance.now() / 1000; if (globalThis.GAS_GLOW && !('GLOW' in quad.material.defines)) { quad.material.defines.GLOW = ''; quad.material.needsUpdate = true; } };   // (GAS_GLOW: core/glow.js says a glow exists)   // the clouds drift (elements/distance.js); a still holds one moment
if (GR && MOONI) { const u = quad.material.uniforms, l = .62 * (MOONI / Math.PI * Math.max(MOON.y, 0) + .01); u.moonD.value.copy(MOON); u.moonR.value = num('moonsize', 13) / 2 * RAD; u.skyA.value.x = SU.nightB.value.x + (SU.nightT.value.x - SU.nightB.value.x) * Math.pow(1 - Math.min(1, l / SU.nightB.value.z), SU.nightB.value.w); }   // the far desert floor at night: the tone of open moonlit ground
{ const u = quad.material.uniforms; u.skyA.value.w = GR && !SG ? 1 : 0; if (GR && !SG && !NIGHT) u.skyA.value.x = num('farday', .22); }   // the day with no blinding highlights (owner.md 49): the sky and the far desert floor carry a tone
export const ps = new T.Scene(), pc = new T.Camera(); ps.add(quad); export let rt, DPX = 1;
// the drawing is made at the screen's own density (up to 3, and no more than about 3.4 million points). marks are sized in screen points, so a denser screen gets finer edges, not finer marks.
// only if the phone can't keep up does it drop, gently, and never under 2 (or the screen's own density if that is less): at that the edges are soft, not blocky. ?res= fixes it
// The drawing is never stretched by a few percent onto the phone's pixels: that alone makes any fine pattern beat (his iPhone asked for 2.97 where the screen is 3). The steps are the screen's density, two thirds of it, half of it.
const STEPS = () => { const m = Math.min(num('dpr', 3), devicePixelRatio || 1); return m >= 3 ? [m, m * 2 / 3] : m >= 2 ? [m, m * .75] : [m]; }, FLOOR = () => STEPS().length - 1; let RES = num('res', 1), STEP = 0;
export const stepDown = () => { if (STEP >= FLOOR() || Q.has('res')) return false; STEP++; size(); return true; };   // one clean step down in density, if there is one left. the frame loop asks for it when frames run long
export function size() { const w = innerWidth, h = innerHeight, st = STEPS(); let d = st[Math.min(STEP, st.length - 1)]; while (d * d * w * h > num('maxpx', 5.2e6) && d > 1.01) d = d > 2.01 ? 2 : d > 1.51 ? 1.5 : 1; d *= RES; DPX = d; quad.material.uniforms.gpx.value = SG ? num('gpx', d >= 2.5 ? 2 : d >= 1.4 ? 1.5 : 1) : 2; R.setPixelRatio(d); R.setSize(w, h); cam.aspect = w / h; cam.fov = FOV(); cam.updateProjectionMatrix(); rt?.dispose();
  const W = R.domElement.width, H = R.domElement.height; rt = new T.WebGLRenderTarget(W, H, { samples: num('msaa', 4), minFilter: T.NearestFilter, magFilter: T.NearestFilter }); rt.depthTexture = new T.DepthTexture(W, H); const u = quad.material.uniforms; u.res.value.set(W, H); SU.pxa.value = 2 * Math.tan(FOV() / 2 * RAD) / H; SU.sgP.value.x = num('gpx', d >= 2.5 ? 1.25 : d >= 1.4 ? 1.1 : 1); if (GFINE && !Q.has('gpx')) SU.sgP.value.x = Math.max(.9, SU.sgP.value.x * GFK); SU.pxs.value = d; }   // (finegrain, core/look.js: smaller specks, never under .9 px, where they would alias)
addEventListener('resize', size); size();
