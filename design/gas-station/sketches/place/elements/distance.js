// THE DISTANCE: THREE STUDIES (owner.md 50: "I want to think about the environment more now - specifically the distance"). Not settled; for him to react to.
// Each is a different far land and sky, shown only when its word is in the address: #place-day-dista, #place-night-distb, #place-day-distc.
// Without one of those words this file declares nothing and every picture is exactly as before (core/printer.js takes `skyOver` only when it is set).
//   dista  THE FLAT: nothing out there. A dead-level horizon, a sliver of range that floats on heat shimmer by day, a big sky. At night one light far off on the horizon.
//   distb  THE BASIN: ranges all the way round, three of them, each a step paler with distance. Far out on the basin floor, a row of dishes, all pointed the same way.
//   distc  THE MOUNTAIN: one big mountain behind the station, lit and shaded by the real sun or moon, and one still cloud, lens-shaped, sitting over its top.
// Like elements/sky.js it has no surface: it is worked out in the last pass from the direction each pixel looks, so it goes with you and the world's join cannot show in it.
// The sky above the land (day gradient, night, moon, stars) is elements/sky.js's, copied unchanged; only the clouds differ per study.
// An element imports nothing, so the study's word is read from the address here.
const H = location.hash.toLowerCase().replace('#', '').split(/[-+,]/), D = ['dista', 'distb', 'distc'].find(t => H.includes(t)) || null;
// the sun by day, for lighting the mountain's faces (distc): the place view's fixed hour (core/routes.js STUDIES.place: 15.4, declination 4) unless ?hour / ?decl say otherwise.
// Only true for #place; the other views have other hours. (The printer has no sun uniform; this repeats core/lights.js's sum.)
const Qs = new URLSearchParams(location.search), RADd = Math.PI / 180, LATd = 35 * RADd, HR = Qs.has('hour') ? +Qs.get('hour') : 15.4, DC = (Qs.has('decl') ? +Qs.get('decl') : 4) * RADd, Hh = (HR - 12) * 15 * RADd;
const sE = -Math.cos(DC) * Math.sin(Hh), sN = Math.cos(LATd) * Math.sin(DC) - Math.sin(LATd) * Math.cos(DC) * Math.cos(Hh), sU = Math.sin(LATd) * Math.sin(DC) + Math.cos(LATd) * Math.cos(DC) * Math.cos(Hh);
const f = x => x.toFixed(4);

const COMMON = `
  float hsh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float vn(vec2 x){vec2 i=floor(x),q=fract(x);q=q*q*(3.-2.*q);return mix(mix(hsh(i),hsh(i+vec2(1.,0.)),q.x),mix(hsh(i+vec2(0.,1.)),hsh(i+vec2(1.,1.)),q.x),q.y);}
  float rdg(vec2 x){return 1.-abs(2.*vn(x)-1.);}
  float wrapA(float d){d=mod(d+3.14159,6.28318)-3.14159;return d;}
  float bump(float az,float c,float wd,float sl){float d=abs(wrapA(az-c));return clamp((wd*.5-d)/sl,0.,1.);}
  const vec3 SUNV=vec3(${f(sE)},${f(sU)},${f(-sN)});
  // the sky above the land: elements/sky.js's, unchanged, except the clouds: cl is how few (sky.js uses .6), cs stretches their shapes
  float upper(vec3 dir,float el,float cl,vec2 cs){
    if(night>.5){float t=mix(.76,.95,smoothstep(0.,.75,el));
      float ca=dot(dir,moonD),an=acos(clamp(ca,-1.,1.));
      if(moonR>0.){if(an<moonR){vec3 mu=normalize(cross(moonD,vec3(0.,1.,0.))),mv=cross(mu,moonD);vec2 q=vec2(dot(dir,mu),dot(dir,mv))/sin(moonR);float rr=length(q),sea=vn(q*1.9+4.)*.6+vn(q*4.7+1.)*.4;
          return (.02+.16*pow(rr,5.))*(1.-skyA.w)+.22*smoothstep(.48,.6,sea)+.1*smoothstep(.56,.75,sea)*step(q.y,.5);}
        t=mix(t,.4,.8*exp(-(an-moonR)/(moonR*.75)));}
      vec3 sp=dir*70.,ci=floor(sp);float hh=hsh(ci.xy+ci.z*17.3);if(hh>.972&&dir.y>.03){vec3 sc=normalize(ci+.5+(vec3(hsh(ci.yz+3.),hsh(ci.zx+5.),hsh(ci.xy+7.))-.5)*.6);float sz=(.45+.9*pow(fract(hh*77.),3.))*pxa*pxs;if(length(cross(dir,sc))<sz&&t>.6)return 0.;}
      return t;}
    float t=.035+.11*skyA.w+(.3+.12*skyA.w)*pow(clamp(el/(1.25-.4*skyA.w),0.,1.),1.15);
    if(dir.y>.035&&cl<1.){vec2 u=dir.xz/dir.y*.5*cs;float c=vn(u*.42+3.)*.55+vn(u*1.1+9.)*.3+vn(u*2.9)*.15;if(c>cl){vec2 u2=u+vec2(.5,.35);float c2=vn(u2*.42+3.)*.55+vn(u2*1.1+9.)*.3+vn(u*2.9)*.15;return c2>cl+.045?.2+.1*skyA.w:.0;}}
    return t;}`;

// A, THE FLAT. PROPOSED throughout, from his "Middle of the desert", the abandoned station photo (flat to the edge, a thin line of brush, no mountains near) and Prada Marfa (a low, far range).
// By day the far range floats on a pale band of shimmer (a real desert mirage: hot ground shows the sky); at night the ground has cooled, so no shimmer, and the range sits on the line.
// The one far thing: at night a single steady light on the horizon, left of the station, where by day there is nothing. Light with no lamp (the director's rule for the other thing).
const A = `
  float skyT(vec3 dir){float hl=max(length(dir.xz),1e-4),h=dir.y/hl,az=atan(dir.x,-dir.z);vec2 cz=vec2(cos(az),sin(az));float el=atan(h);
    // the light: a point of paper just on the horizon, left of the canopy as you arrive, with a little glow of grain round it. night only
    float la=wrapA(az+.378),lh=h-.0009,lr=length(vec2(la,lh)),pr=pxa*pxs;
    if(night>.5&&lr<1.4*pr)return 0.;
    if(h<0.)return skyA.x;
    float mir=night>.5?0.:.0034;                                                                                  // the shimmer band, about a fifth of a degree, by day
    float br=step(.66,vn(vec2(az*260.,3.)))*(.0006+.0012*vn(vec2(az*610.,9.)));if(h<br)return night>.5?.97:.7;     // brush: a few low dark flecks on the line, sparser than now
    float r2=vn(cz*3.1+11.)*.6+vn(cz*8.3+5.)*.28+vn(cz*21.+1.)*.12,h2=max(0.,.012*(r2-.45)/.55);
    float lo=bump(az,-.4,.3,.05)*.009+bump(az,.21,.16,.03)*.006;h2=max(h2,lo*(.75+.5*vn(vec2(az*60.,4.))));
    if(h>mir&&h<mir+h2)return night>.5?.92:.36;                                                                    // the one far range: a low sliver in parts of the compass
    if(h<mir)return mix(0.,.05,h/max(mir,1e-4));                                                                  // the shimmer: the low sky shown on the ground, the palest thing there is
    float t=upper(dir,el,.66,vec2(.32,1.));                                                                        // the sky: fewer clouds, drawn out into long flat bands
    if(night>.5){float g=exp(-lr/(4.*pr));t=mix(t,.5,.75*g);}
    return t;}`;

// B, THE BASIN. PROPOSED in its form, from his "mountains... in the distance" and the Rachel NV and Marfa photos (a flat valley floor with ranges far off on every side), and the DKNG night window (hills in steps, each paler).
// Three ranges, sharp-topped, all the way round: the near one darkest, each further one a step paler, by day and at night (the air between is real at night too).
// The one far thing: a row of dish antennas far out on the basin floor, all tilted the same way at the same piece of sky. PROPOSED; traced to his word "alien", New Mexico (his list of states, where such arrays stand), and the late-night radio already in the records (Art Bell).
const B = `
  float prof(vec2 cz,float s,float o,float lo,float hi){return lo+hi*pow(rdg(cz*s+o)*.6+vn(cz*s*2.7+o)*.28+vn(cz*s*9.+o)*.12,1.5);}
  float face(vec2 cz,float az,float h,float rim,float s,float o,float lo,float hi){float dep=rim-h;az+=dep*(.9+.5*vn(vec2(az*40.,dep*60.)));float e=.025,a=prof(vec2(cos(az+e),sin(az+e)),s,o,lo,hi)-prof(vec2(cos(az-e),sin(az-e)),s,o,lo,hi);vec3 n=normalize(vec3(-sign(a)*.9,.45,.55));vec3 L=night>.5?moonD:SUNV;return clamp(dot(n,L),0.,1.);}
  // one dish: its foot on the horizon at a0, s high. 0 nothing, 1 its stand (dark), 2 the bowl's face, 3 the bowl's back
  float dish(float az,float h,float a0,float s){vec2 q=vec2(wrapA(az-a0),h)/s;if(abs(q.x)>.8||q.y>1.2)return 0.;
    vec2 r=q-vec2(0.,.7);float ca=.8,sa=.6;r=vec2(ca*r.x-sa*r.y,sa*r.x+ca*r.y);float e=length(r/vec2(.52,.16));
    if(e<1.)return r.y>-.02?2.:3.;if(abs(q.x)<.055&&q.y<.62)return 1.;if(q.y<.14&&abs(q.x)<.22)return 1.;return 0.;}
  float skyT(vec3 dir){float hl=max(length(dir.xz),1e-4),h=dir.y/hl,az=atan(dir.x,-dir.z);if(h<0.)return skyA.x;vec2 cz=vec2(cos(az),sin(az));float el=atan(h);
    float ds=0.;for(int i=0;i<7;i++){float fi=float(i),a0=i<3?-.418+.034*fi:.168+.03*(fi-3.);float s=.011+.003*hsh(vec2(fi,2.));ds=max(ds,dish(az,h,a0,s));}
    if(ds>.5){if(ds<1.5)return night>.5?.97:.75;if(ds<2.5)return night>.5?.55:.03;return night>.5?.93:.55;}
    float br=step(.5,vn(vec2(az*230.,3.)))*(.0012+.0035*vn(vec2(az*520.,9.)))*step(.35,vn(cz*5.+2.));if(h<br)return night>.5?.975:.78;
    float hN=max(0.,prof(cz,4.1,2.,-.02,.09));if(h<hN){float l=face(cz,az,h,hN,4.1,2.,-.02,.09);return night>.5?.975-.03*l:.84-.24*l;}          // the near range: hills that come and go, darkest
    float hM=prof(cz,2.6,5.,.035,.085);if(h<hM){float l=face(cz,az,h,hM,2.6,5.,.035,.085);return night>.5?.915-.02*l:.62-.1*l;}                     // the middle range, all the way round
    float hF=prof(cz,1.7,11.,.07,.09);if(h<hF)return night>.5?.84:.4;                                                                     // the far range, palest, flat in tone
    return upper(dir,el,.6,vec2(1.));}`;

// C, THE MOUNTAIN. PROPOSED, from "mountains... in the distance" and Ruscha's mountain picture (one mountain filling the picture, its rock in patches of dark).
// One big mountain behind the station as you arrive, about 16 degrees high at its top, some kilometres off; its two flanks lit or shaded by the real sun by day and the real moon at night. Elsewhere only a low, pale far range.
// The one far thing: a single lens-shaped cloud, a stack of three thin plates, sitting still over the top. Such clouds really form over desert mountains and are often taken for flying saucers. No other clouds.
const C = `
  float mtnS(float az){float d=wrapA(az+.03),w=d<0.?.95:.66,s=max(0.,1.-abs(d)/w);s=s*s*(3.-2.*s);return .29*pow(s,1.3);}
  float mtn(float az){float cr=vn(vec2(az*16.,1.))*.5+rdg(vec2(az*44.,2.))*.32+vn(vec2(az*130.,3.))*.18;return mtnS(az)*(.8+.3*cr);}
  float skyT(vec3 dir){float hl=max(length(dir.xz),1e-4),h=dir.y/hl,az=atan(dir.x,-dir.z);if(h<0.)return skyA.x;vec2 cz=vec2(cos(az),sin(az));float el=atan(h);
    float br=step(.5,vn(vec2(az*230.,3.)))*(.0012+.0045*vn(vec2(az*520.,9.)))*step(.35,vn(cz*5.+2.));if(h<br)return night>.5?.97:.72;
    float P=mtn(az);
    if(h<P){float e=.01,sl=(mtnS(az+e)-mtnS(az-e))/(2.*e)+.06*(mtn(az+.002)-mtn(az-.002))/.004;                         // a flank: which way it looks (rising to the east looks west), lit by the sun or the moon
      vec3 n=normalize(vec3(-sl*.8,.5,.7));float l=clamp(dot(n,night>.5?moonD:SUNV),0.,1.);
      float k=h/P,m=vn(vec2(az,h)*120.)*.55+vn(vec2(az,h)*320.+7.)*.3+vn(vec2(az,h)*800.+3.)*.15,rock=step(.6,m);           // rock in patches of dark, the same size every way
      if(k<.16)return night>.5?.93:.32;                                                                                   // the skirt of scree at its foot, paler
      return night>.5?clamp(.95-.08*l+.03*rock,0.,1.):clamp(.7-.45*l+.18*rock,0.,1.);}
    float r2=vn(cz*3.7+11.)*.55+vn(cz*9.1+5.)*.3+vn(cz*23.+1.)*.15,h2=.01+.05*r2*r2;if(h<h2)return night>.5?.9:.24;          // the low far range, elsewhere
    // the still cloud: three thin plates over the top, each smaller. paper above, a tone of grain under
    if(night<.5)for(int i=0;i<3;i++){float fi=float(i),dx=wrapA(az+.025-.008*fi)/(.15-.03*fi),dy=(h-(.36+.0085*fi))/(.0085-.0012*fi);float e=dx*dx+dy*dy;
      if(e<1.)return dy>-.1?0.:.22;}
    float t=upper(dir,el,1.1,vec2(1.));
    if(night>.5){float dx=wrapA(az+.02)/.19,dy=(h-.366)/.02,e=dx*dx+dy*dy;t=mix(t,.74,.45*smoothstep(1.,.15,e));}   // at night the cloud is only a dim, soft-edged paleness in the sky, not a lit disc (director, judge.md: it read as a saucer)
    return t;}`;

export default {
  name: 'distance',
  layer: 'sky',
  shownIn: [],
  skyOver: D ? COMMON + { dista: A, distb: B, distc: C }[D] : undefined,
  build() {},
};
