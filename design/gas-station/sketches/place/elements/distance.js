// ELEMENT 7 (part), THE DISTANCE: MOUNTAINS ALL THE WAY ROUND, AND THE CLOUDS (owner.md 52: "For the distance I like mountains all around with randomized clouds
// moving throughout the day and night"). The default far land and sky of every grain view since then. #…-olddist (or ?olddist) brings back the distance as it was
// before (elements/sky.js: two mesas, a far range), for comparison, as -screen does for the grain. The two other studies (nothing out there, one big mountain)
// are retired; their notes are in concepts/distance/research.md and their code in git history.
// Like elements/sky.js it has no surface: it is worked out in the last pass (core/printer.js) from the direction each pixel looks, so it goes with you and the
// world's join cannot show in it. The night sky, moon and stars are sky.js's, copied unchanged; the day sky's gradient too.
//
// THE CLOUDS: random for each visit, drifting slowly with one wind, day and night; they change shape slowly as they go (one layer slides faster than the other),
// so nothing ever pops in or out. Lit by the real sun or moon: the side toward the light is paper by day and moonlit grey at night, the far side a tone darker.
// At night they hide the stars and, when they cross it, the moon; near the moon they are lit brightest. By day and at night they throw their shade on the ranges.
// Random only on a live visit: a still (?still) always has the same clouds (seed 3, time ?ctime or 0), and ?cseed=N fixes them on a live visit too.
const H = location.hash.toLowerCase().replace('#', '').split(/[-+,]/), Q = new URLSearchParams(location.search), OLD = H.includes('olddist') || Q.has('olddist'), CLOUDS = H.includes('clouds') || Q.has('clouds');   // #…-clouds: the clouds with dimension (a study, owner.md 62), until the director passes them
const SEED = Q.has('cseed') ? +Q.get('cseed') : Q.has('still') ? 3 : Math.floor(Math.random() * 1e5);   // the one random thing at load, on purpose: he asked for "randomized clouds". stills stay repeatable
let sd = (SEED * 16807 + 11) % 2147483647 || 1; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 4; i++) r();
const wa = r() * 6.2832, ws = .008 + .008 * r(), ma = wa + (r() - .5) * 1.5;                              // the wind: one way, in cloud-plane units a second (overhead about half a degree a second)
globalThis.GAS_WIND = { x: -Math.cos(wa), z: -Math.sin(wa), seed: SEED };   // ONE WEATHER: the way the wind blows across the ground (three's x and z), the way the clouds drift (the field is read at u + CW t, so they go toward -CW); read by the scrub's sway and the tumbleweed. Set here, at load, before anything is built
const f = x => x.toFixed(5), CS = [r() * 200 - 100, r() * 200 - 100], CW = [Math.cos(wa) * ws, Math.sin(wa) * ws], CM = [Math.cos(ma) * ws * .6, Math.sin(ma) * ws * .6], CL = .55 + .06 * r();   // where in the noise; the wind; the second layer's extra slide; how few (higher, fewer)

const FLATC = `
  // THE FLAT CLOUDS (the default, as published): a cloud in the direction dir: its tone, or -1 for none. the side toward the light is lit, the far side a tone darker
  float cloudT(vec3 dir){if(dir.y<=.035)return -1.;vec2 u=dir.xz/dir.y*.5;float cl=CL+.025*night,c=cfield(u);if(c<=cl)return -1.;vec3 L=LT();   // a little fewer at night, so the dark sky stays most of it
    bool sh=cfield(u+normalize(L.xz+vec2(1e-4))*.18)>cl+.045;
    if(night<.5)return sh?.2+.1*skyA.w:0.;
    float t=sh?.74:.6;if(moonR>0.){float an=acos(clamp(dot(dir,moonD),-1.,1.));t=mix(t,.2,.85*exp(-max(an-moonR,0.)/(moonR*.9)));}   // moonlit; brightest near the moon
    return t;}
`, DIMC = `
  // CLOUDS WITH DIMENSION, behind the word "clouds" (owner.md 62: "The clouds should have dimension to them"; judge.md "Clouds"). One field on one plane, so every
  // tone step is cut from the same bank and nests inside it. (The earlier tries read the field on several planes at different heights: near the horizon those planes'
  // points are tens of field-units apart, so each plane was an unrelated pattern laid over the last, and stepping a finite difference of the field cut long straight
  // edges across it. That was the shards and the straight cuts.) Here: the bank is where the field is over the threshold. Its far edge, which you see as its bottom,
  // is found by reading the field a little farther along the same bearing: if that point is outside, this is the flat shaded base. Its near edge, the top, is read a
  // little nearer, and so is the side toward the sun: there it is lit paper. Everything else is the bank's body, a light grey. The offsets are proportional to distance,
  // so the bands shrink toward the horizon. The banks are laid on the sky with a softened perspective (distance to the power .6, not 1): true perspective
  // squashed every bank near the horizon into long flat streaks with straight-looking edges, which was the other cause of the straight cuts. Now they stay heaped.
  float puff(vec2 p){vec2 g=floor(p);float b=0.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 c=g+vec2(float(i),float(j)),q=c+.5+(vec2(hsh(c+1.7),hsh(c+9.2))-.5)*.7;
      b=max(b,1.-length(p-q)/(.5+.3*hsh(c+4.4)));}return b;}                                                   // round domes, one in each cell, every neighbour checked (so no dome is ever cut off at a cell's edge)
  vec2 cwarp(vec2 u){vec2 a=u+CS+CW*tm;return a+(vec2(vn(a*.4+5.),vn(a*.4+11.))-.5)*1.2;}
  float cbig(vec2 u){return vn(cwarp(u)*.7+3.);}                                                   // the bank alone, smooth: the tone steps inside a bank follow this, so they nest in it
  float cbank(vec2 u){vec2 a=cwarp(u);                            // a slow warp: value noise's grid makes straight ridges, and a threshold of it straight cuts (the shards and wedges); warped, no edge runs straight
    return vn(a*.7+3.)*.86+.12*puff((a+CM*tm)*3.2)+.01;}   // small weight: the domes only scallop the bank's edge, never stand alone (alone they read as saucers)                                                           // the big octave is the bank; the domes are its billows: every edge of a bank is a run of rounded bumps, as in the RKO card
  float cloudT(vec3 dir){if(dir.y<=.035)return -1.;vec2 u=normalize(dir.xz)*pow(length(dir.xz)/dir.y,.6)*.75;float cl=.575+.3*(CL-.58)+.09*night+.1*smoothstep(.17,.036,dir.y)+.2*smoothstep(.3,.5,dir.y);   // banks low in the sky, as on the RKO card; clear overhead (magnified overhead, the field's broad cells thresholded to long straight edges)   // about a third of the sky by day (the field's 65th percentile), a sixth at night; thinning right on the horizon   // fewer, larger banks; fewer at night; few right on the horizon (no streaks)
    vec2 a=u*2.;float g=cbig(a)*.86+.07;if(g<cl-.006+.012*smoothstep(.15,.4,dir.y))return -1.;float c=cbank(a);if(c<=cl)return -1.;vec3 L=LT();vec2 sd=normalize(L.xz+vec2(1e-4))*.12;   // (g: the bank without its billows, on the same scale; no billow stands apart from a bank)
    float k=smoothstep(cl,cl+.05,g);vec2 ab=a*1.06,at=a*.95+sd;float cb=k>.99?cbig(ab)*.86+.07:mix(cbank(ab),cbig(ab)*.86+.07,k),ct=k>.99?cbig(at)*.86+.07:mix(cbank(at),cbig(at)*.86+.07,k);   // the billows shape a bank's edge only; deep inside, its steps follow the bank, so no field of little ovals   // seen from below, the far side of a bank is its bottom on the screen (the flat base) and the near side its top
    float base=step(cb,cl+.012),top=step(ct,cl+.025)*(1.-base),body=step(cl+.1,g);
    if(night<.5){float w=skyA.w;return base>.5?.42+.04*w:top>.5?0.:mix(.16,.24,body)+.04*w;}                       // base a step under the sky, lit tops paper, the body light grey (deeper inside)
    float t=base>.5?.9:top>.5?.7:mix(.8,.84,body);if(moonR>0.){float an=acos(clamp(dot(dir,moonD),-1.,1.));t=mix(t,.3+.2*base,.8*exp(-max(an-moonR,0.)/(moonR*.9)));}
    return t;}
`;
const GLSL = `
  float hsh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float vn(vec2 x){vec2 i=floor(x),q=fract(x);q=q*q*(3.-2.*q);return mix(mix(hsh(i),hsh(i+vec2(1.,0.)),q.x),mix(hsh(i+vec2(0.,1.)),hsh(i+vec2(1.,1.)),q.x),q.y);}
  float rdg(vec2 x){return 1.-abs(2.*vn(x)-1.);}
  float wrapA(float d){return mod(d+3.14159,6.28318)-3.14159;}
  vec3 LT(){return night>.5?moonD:sunV;}                                                                      // the one light out here now: the real sun by day, the real moon at night (core/printer.js)
  // THE CLOUD FIELD on a plane overhead, one unit up: drifts with the wind (tm: seconds), its middle layer sliding a little faster so the shapes change as they go
  const vec2 CS=vec2(${f(CS[0])},${f(CS[1])}),CW=vec2(${f(CW[0])},${f(CW[1])}),CM=vec2(${f(CM[0])},${f(CM[1])});const float CL=${f(CL)};
  float cfield(vec2 u){vec2 a=u+CS+CW*tm;return vn(a*.75+3.)*.55+vn((a+CM*tm)*1.9+9.)*.3+vn(a*4.6)*.15;}
${CLOUDS ? DIMC : FLATC}
  // is the ground R cloud-heights away in direction dir in a cloud's shade? (the cloud between it and the light)
  float cshade(vec3 dir,float R){vec3 L=LT();if(L.y<.02)return 0.;vec2 p=normalize(dir.xz)*R+L.xz/L.y;return smoothstep(CL-.01,CL+.03,cfield(p*.5));}
  // the sky above the land: by day elements/sky.js's gradient; at night its dark sky, moon and stars (unchanged); the clouds over both
  float upper(vec3 dir,float el){float cl=cloudT(dir);if(cl>=0.)return cl;
    if(night>.5){float t=mix(.76,.95,smoothstep(0.,.75,el));
      float ca=dot(dir,moonD),an=acos(clamp(ca,-1.,1.));
      if(moonR>0.){if(an<moonR){vec3 mu=normalize(cross(moonD,vec3(0.,1.,0.))),mv=cross(mu,moonD);vec2 q=vec2(dot(dir,mu),dot(dir,mv))/sin(moonR);float rr=length(q),sea=vn(q*1.9+4.)*.6+vn(q*4.7+1.)*.4;
          return (.02+.16*pow(rr,5.))*(1.-skyA.w)+.22*smoothstep(.48,.6,sea)+.1*smoothstep(.56,.75,sea)*step(q.y,.5);}
        t=mix(t,.4,.8*exp(-(an-moonR)/(moonR*.75)));}
      vec3 sp=dir*70.,ci=floor(sp);float hh=hsh(ci.xy+ci.z*17.3);if(hh>.972&&dir.y>.03){vec3 sc=normalize(ci+.5+(vec3(hsh(ci.yz+3.),hsh(ci.zx+5.),hsh(ci.xy+7.))-.5)*.6);float sz=(.45+.9*pow(fract(hh*77.),3.))*pxa*pxs;if(length(cross(dir,sc))<sz&&t>.6)return 0.;}
      return t;}
    return .035+.11*skyA.w+(.3+.12*skyA.w)*pow(clamp(el/(1.25-.4*skyA.w),0.,1.),1.15);}

  // THE RANGES: three, sharp-topped, all the way round; the near one darkest, each further one a step paler (the air between is real at night too)
  float prof(vec2 cz,float s,float o,float lo,float hi){return lo+hi*pow(rdg(cz*s+o)*.6+vn(cz*s*2.7+o)*.28+vn(cz*s*9.+o)*.12,1.5);}
  // how much a face of a range is lit: which way it looks, read from the ridge line a little to one side so the shade's edge runs down and across from each crest, as a ridge does
  float face(vec2 cz,float az,float h,float rim,float s,float o,float lo,float hi){float dep=rim-h;az+=dep*(.9+.5*vn(vec2(az*40.,dep*60.)));float e=.025,a=prof(vec2(cos(az+e),sin(az+e)),s,o,lo,hi)-prof(vec2(cos(az-e),sin(az-e)),s,o,lo,hi);
    float nx=-sign(a)*.9;vec3 n=normalize(vec3(nx*cos(az)-.55*sin(az),.45,nx*sin(az)+.55*cos(az)));return clamp(dot(n,LT()),0.,1.);}   // the face looks back toward you (the ranges are far, you are in the middle) and to one side along the range
  // one dish: its foot on the horizon at a0, s high. 0 nothing, 1 its stand (dark), 2 the bowl's face, 3 the bowl's back
  float dish(float az,float h,float a0,float s){vec2 q=vec2(wrapA(az-a0),h)/s;if(abs(q.x)>.8||q.y>1.2)return 0.;
    vec2 r=q-vec2(0.,.7);float ca=.8,sa=.6;r=vec2(ca*r.x-sa*r.y,sa*r.x+ca*r.y);float e=length(r/vec2(.52,.16));
    if(e<1.)return r.y>-.02?2.:3.;if(abs(q.x)<.055&&q.y<.62)return 1.;if(q.y<.14&&abs(q.x)<.22)return 1.;return 0.;}
  float skyT(vec3 dir){float hl=max(length(dir.xz),1e-4),h=dir.y/hl,az=atan(dir.x,-dir.z);if(h<0.)return skyA.x;vec2 cz=vec2(cos(az),sin(az));float el=atan(h);bool N=night>.5;
    float ds=0.;for(int i=0;i<7;i++){float fi=float(i),a0=i<3?-.418+.034*fi:.168+.03*(fi-3.);float s=.011+.003*hsh(vec2(fi,2.));ds=max(ds,dish(az,h,a0,s));}   // the dishes, far out on the valley floor (PROPOSED)
    if(ds>.5){if(ds<1.5)return N?.97:.75;if(ds<2.5)return N?.55:.03;return N?.93:.55;}
    float br=step(.5,vn(vec2(az*230.,3.)))*(.0012+.0035*vn(vec2(az*520.,9.)))*step(.35,vn(cz*5.+2.));if(h<br)return N?.975:.78;   // brush in the distance, along the foot of the near range
    float hN=max(0.,prof(cz,4.1,2.,-.02,.09));if(h<hN){float l=face(cz,az,h,hN,4.1,2.,-.02,.09)*(1.-.85*cshade(dir,3.));return N?.975-.09*l:.84-.26*l;}   // the near range: hills that come and go, darkest
    float hM=prof(cz,2.6,5.,.035,.085);if(h<hM){float l=face(cz,az,h,hM,2.6,5.,.035,.085)*(1.-.85*cshade(dir,6.));return N?.915-.05*l:.62-.12*l;}         // the middle range, all the way round
    float hF=prof(cz,1.7,11.,.07,.09);if(h<hF)return N?.83:.4+.08*cshade(dir,10.);                                                                         // the far range, palest, flat in tone
    return upper(dir,el);}`;

export default {
  name: 'distance',
  layer: 'sky',
  shownIn: [],
  skyOver: OLD ? undefined : GLSL,
  build() {},
};
