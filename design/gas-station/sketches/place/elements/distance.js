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
const H = location.hash.toLowerCase().replace('#', '').split(/[-+,]/), Q = new URLSearchParams(location.search), OLD = H.includes('olddist') || Q.has('olddist');
const SEED = Q.has('cseed') ? +Q.get('cseed') : Q.has('still') ? 3 : Math.floor(Math.random() * 1e5);   // the one random thing at load, on purpose: he asked for "randomized clouds". stills stay repeatable
let sd = (SEED * 16807 + 11) % 2147483647 || 1; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 4; i++) r();
const wa = r() * 6.2832, ws = .008 + .008 * r(), ma = wa + (r() - .5) * 1.5;                              // the wind: one way, in cloud-plane units a second (overhead about half a degree a second)
globalThis.GAS_WIND = { x: -Math.cos(wa), z: -Math.sin(wa), seed: SEED };   // ONE WEATHER: the way the wind blows across the ground (three's x and z), the way the clouds drift (the field is read at u + CW t, so they go toward -CW); read by the scrub's sway and the tumbleweed. Set here, at load, before anything is built
const f = x => x.toFixed(5), CS = [r() * 200 - 100, r() * 200 - 100], CW = [Math.cos(wa) * ws, Math.sin(wa) * ws], CM = [Math.cos(ma) * ws * .6, Math.sin(ma) * ws * .6], CL = .55 + .06 * r();   // where in the noise; the wind; the second layer's extra slide; how few (higher, fewer)

const GLSL = `
  float hsh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float vn(vec2 x){vec2 i=floor(x),q=fract(x);q=q*q*(3.-2.*q);return mix(mix(hsh(i),hsh(i+vec2(1.,0.)),q.x),mix(hsh(i+vec2(0.,1.)),hsh(i+vec2(1.,1.)),q.x),q.y);}
  float rdg(vec2 x){return 1.-abs(2.*vn(x)-1.);}
  float wrapA(float d){return mod(d+3.14159,6.28318)-3.14159;}
  vec3 LT(){return night>.5?moonD:sunV;}                                                                      // the one light out here now: the real sun by day, the real moon at night (core/printer.js)
  // THE CLOUD FIELD on a plane overhead, one unit up: drifts with the wind (tm: seconds), its middle layer sliding a little faster so the shapes change as they go
  const vec2 CS=vec2(${f(CS[0])},${f(CS[1])}),CW=vec2(${f(CW[0])},${f(CW[1])}),CM=vec2(${f(CM[0])},${f(CM[1])});const float CL=${f(CL)};
  float cfield(vec2 u){vec2 a=u+CS+CW*tm;return vn(a*.75+3.)*.55+vn((a+CM*tm)*1.9+9.)*.3+vn(a*4.6)*.15;}
  // CLOUDS WITH DIMENSION (owner.md 62: "The clouds should have dimension to them"). Two layers: a far, higher one (plane height .5) and a near, lower one (.3), so the near
  // clouds are larger, lower and, on the same wind, drift faster across the sky than the far ones (parallax). Each cloud is a column standing on its layer: the field
  // is read on three planes, its base and two above it, and the threshold rises with height, so the upper parts are smaller (billows) and the base is flat.
  // Looking along a ray from below, the first plane hit wins: the flat base is a shaded underside; above and beyond it, the sides and tops show, lit on the side
  // toward the real sun (or moon) and a tone darker away from it. So inside one shape there are three or four tone steps, all printed as grain. No outlines.
  // night tone of a cloud face, moonlit, brightest near the moon. lit 0..1
  float nightT(vec3 dir,float k,float lit){float t=k<.5?mix(.84,.72,lit):mix(.78,.6,lit);if(moonR>0.){float an=acos(clamp(dot(dir,moonD),-1.,1.));t=mix(t,.2+.15*(1.-lit),.8*exp(-max(an-moonR,0.)/(moonR*.9)));}return t;}
  // THE FAR LAYER (banks low over the ranges): the cloud field read on two planes, the base and one above it with a higher threshold (the billowed top), lit softly toward the light
  float clayer(vec3 dir,float h,vec2 off,float cl){vec3 L=LT();vec2 ld=normalize(L.xz+vec2(1e-4))*.16*h/.5;
    for(int k=0;k<2;k++){float fk=float(k),hk=h*(1.+.2*fk),ck=cl+.07*fk;vec2 p=dir.xz/dir.y*hk/.5+off;float c=cfield(p);
      if(c>ck){float g=c-cfield(p+ld),lit=g>.02?1.:g>-.015?.5:0.,deep=step(ck+.07,c);   // three flat steps, not airbrushed (judge.md)
        if(night<.5){float w=skyA.w;return k==0?mix(.44+.04*w,.2,lit)+.08*deep:mix(.18+.04*w,0.,lit);}
        return nightT(dir,fk,lit);}}
    return -1.;}
  // THE NEAR LAYER (overhead, lower and larger): each cloud is its own heap in a cell of the sky, so none can be longer than about twice its width (no lozenge, no disc,
  // judge.md "Clouds"). Its edge is pushed in and out by a ridged noise, so every cloud has several billows along it; it stands on a flat base (the lower plane) with a
  // smaller billowed top above it (the upper plane). Shading in three flat steps by which way each part of the heap faces the light, not airbrushed. One noise read a plane.
  float heap(vec2 p,float sz,out vec2 nq){float best=-1.;nq=vec2(0.);
    for(int j=0;j<2;j++)for(int i=0;i<2;i++){vec2 cc=floor(p-.5)+vec2(float(i),float(j));float hs=hsh(cc*1.31+7.);if(hs>.3-.14*night)continue;   // fewer at night
      vec2 ce=cc+.5+(vec2(hsh(cc+3.1),hsh(cc+8.7))-.5)*.25;float an=hsh(cc+5.3)*3.14,R=(.13+.05*hsh(cc+1.9))*sz;vec2 d=p-ce;d=vec2(cos(an)*d.x+sin(an)*d.y,-sin(an)*d.x+cos(an)*d.y);
      for(int m=0;m<4;m++){float fm=float(m),rr=R*(.6+.5*hsh(cc+fm*2.7+.3));vec2 c=vec2((fm-1.5)*R*.75,(hsh(cc+fm*4.1)-.5)*R*.5);float e=1.-length(d-c)/rr;   // a heap is four billows in a row, of different sizes: never longer than about twice its width
        if(e>best){best=e;nq=(d-c)/rr;}}}
    return best;}
  float nearT(vec3 dir,float h){vec3 L=LT();vec2 ld=normalize(L.xz+vec2(1e-4));
    for(int k=0;k<2;k++){float fk=float(1-k),hk=h*(1.+.18*fk);vec2 p=(dir.xz/dir.y*hk/.5+CS+CW*tm)*.62+vec2(37.,11.);vec2 q;float e=heap(p,1.-.25*fk,q);if(e<-.6)continue;
      float b=rdg(p*7.3+fk*3.)*.55+vn(p*15.+9.)*.45;e+=.4*(b-.55);                                       // billows: the edge in and out, several bumps round every heap
      if(e>.0){float f=dot(normalize(q+vec2(1e-4)),ld)*.9+(b-.55)*.5+.2*(e>.35?1.:0.);float lit=f>.35?1.:f>-.2?.5:0.;   // three steps: lit, half, shade
        if(night<.5){float w=skyA.w;return fk<.5?(lit>.75?.1:lit>.25?.27:.4+.04*w):(lit>.75?0.:lit>.25?.12:.26+.04*w);}
        return mix(nightT(dir,fk,lit),.95,.45);}}   // at night the near heaps are only a step off the dark sky, so night stays his night
    return -1.;}
  float cloudT(vec3 dir){if(dir.y<=.035)return -1.;float cl=CL+.045*night+.07*smoothstep(.2,.05,dir.y);   // fewer low down and a little fewer at night
    float t=nearT(dir,.3);if(t>=0.)return t;                                                                  // the near layer, in front
    return dir.y>.55?-1.:clayer(dir,.5,vec2(0.),cl+.035+.5*smoothstep(.25,.6,dir.y));}   // the banks stay low in the sky; overhead is the near layer's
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
