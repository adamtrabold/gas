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
`;
// ---- CLOUDS WITH DIMENSION, behind the word "clouds" (owner.md 62: "The clouds should have dimension to them"; judge.md "Clouds", third look).
// BUILT, NOT THRESHOLDED. Three tries cut clouds out of noise and hoped good shapes fell out (lozenges, shards, saucers). Here a seeded generator places the banks
// and builds each one: a flat base and a pile of round domes, big in the middle, smaller to the sides, two or three levels stacked, as on the RKO card. The sky
// shader only casts a ray at a handful of real spheres (union, cut flat at the cloud base), so the outline is piled cumulus by construction and cannot be an oval,
// a shard or a disc. Units: the cloud base is 1 up. Plane coordinates are (east, north).
// DRIFT AND LIFE: every bank drifts on the one wind (GAS_WIND, the brush's) and lives TL seconds: it grows whole from nothing (its crown a little behind),
// holds, and shrinks whole away, then forms again a little way along. Two lives share each place, half a life apart, handing over. Nothing pops in or out.
// TONE: three flat steps nested in each bank by its outline (cloudT, below); the grain is the printer's, as for everything else.
// CHECKED IN THE GENERATOR (judge.md, third look), not by picking seeds: piles 1.5 to 2.6 times as wide as tall, three levels; in the arrival frame three banks
// or more, the largest at least 12.5 degrees (about a third of the frame), none cut by the frame's edges, none over another. A plan that fails is drawn again.
const CN = 30, TL = 300, CV = .005, KQ = .28, ND = 16;   // ND: domes a bank; KQ: how flat a dome is along the line to you   // places round the sky (12 degrees each), seconds a bank lives, how fast the clouds go (cloud-heights a second: about 2 degrees a minute at the usual distance)
const ARR = -4 * Math.PI / 180, HALF = 21.6 * Math.PI / 180;   // the arrival frame (#place: heading 4, which is 4 degrees west of north; 68 degrees tall on a phone, so about 43 wide)
export const CHECK = {};   // what the generator made of the arrival frame (banks, the largest's width in degrees, any cut, any overlap): for checking scripts
function cloudPlan(seed) {
  let s = (seed * 48271 + 7) % 2147483647 || 1; const r = () => (s = (s * 48271) % 2147483647) / 2147483647; for (let i = 0; i < 5; i++) r();
  // TEMPLATES: twelve piles of ND domes (t: across, q: depth, y: up from the base, rad), in units of the bank's half-width. Each is checked; a bad one is rebuilt
  const tpl = [];
  while (tpl.length < 12) {
    const d = [], R0 = .44 + .08 * r(), t0 = (r() - .5) * .35, nL = 1 + Math.floor(r() * 2.6), nR = 1 + Math.floor(r() * 2.6);
    d.push([t0, 0, -R0 * (.12 + .1 * r()), R0]);                                                              // the big dome in the middle
    for (const side of [-1, 1]) { let t = t0, rp = R0; for (let k = 0; k < (side < 0 ? nL : nR); k++) { const rr = rp * (.6 + .18 * r()); t += side * (rp + rr) * (.48 + .1 * r()); d.push([t, (r() - .5) * .5 * rr, -rr * (.08 + .14 * r()), rr]); rp = rr; } }   // the low domes, smaller toward the ends, overlapping
    const L2 = r() < .45 ? 2 : 1; for (let k = 0; k < L2; k++) { const rr = R0 * (.58 + .14 * r()); d.push([t0 + (L2 === 2 ? (k - .5) * R0 * (.9 + .3 * r()) : (r() - .5) * R0 * .6), (r() - .5) * .3 * rr, R0 * (.52 + .14 * r()), rr]); }   // stacked on top: the second level
    if (r() < .75) { const rr = R0 * (.4 + .12 * r()); d.push([t0 + (r() - .5) * R0 * .5, (r() - .5) * .2 * rr, R0 * (1.02 + .18 * r()), rr]); }   // the third level, a crown
    while (d.length < 9) { const j = 1 + Math.floor(r() * (d.length - 1)), e = d[j], rr = e[3] * (.45 + .15 * r()), a = .6 + r() * 1.9; d.push([e[0] + Math.cos(a) * e[3] * .78, e[1] + (r() - .5) * .2, Math.max(e[2] + Math.sin(a) * e[3] * .7, -rr * .3), rr]); }   // small domes on the shoulders
    while (d.length < ND) { const up = d.filter(e => e[2] > -.05 * R0), e = up[Math.floor(r() * up.length)], a = .3 + r() * 2.5, rr = e[3] * (.26 + .14 * r()); d.push([e[0] + Math.cos(a) * e[3] * .82, e[1] - .1 * e[3], e[2] + Math.sin(a) * e[3] * .82, rr]); }   // and a fringe of little ones along every upper edge: cauliflower, as on the RKO card
    const lo = Math.min(...d.map(e => e[0] - e[3])), hi = Math.max(...d.map(e => e[0] + e[3])), k = 2 / (hi - lo), mid = (lo + hi) / 2;
    d.forEach(e => { e[0] = (e[0] - mid) * k; e[1] *= k; e[2] *= k; e[3] *= k; });
    const top = Math.max(...d.map(e => e[2] + e[3])), lvls = new Set(d.map(e => Math.round(e[2] / (R0 * k) * 2))).size;
    if (2 / top <= 2.6 && 2 / top >= 1.5 && lvls >= 3) tpl.push(d);                                           // width to height between 1.5 and 3 to 1, and really piled (no lozenge, no tower)
  }
  // THE BANKS: one or none in each place, two lives each. at load (t = 0) the first life is at its middle and the second has not begun
  const W = { x: -(globalThis.GAS_WIND?.x ?? 1), n: (globalThis.GAS_WIND?.z ?? 0) };   // the clouds go with the wind across the ground (three's z is -north)
  const B = [];
  for (let i = 0; i < CN; i++) for (let sl = 0; sl < 2; sl++) {
    const ph = sl ? 0 : .45 + .1 * r(), th = (i + .5 + (r() - .5) * .55) * 2 * Math.PI / CN, dd = 5.4 + 6 * r(), hw = (5 + 4 * r()) * Math.PI / 180;
    B.push({ i, sl, th, d: dd, hw, ph: sl ? 0 : ph, tp: Math.floor(r() * 12), m: r() < .5 ? -1 : 1, on: r() < .82, night: r() < .7 });
  }
  // (the second life of each place starts forming at t = 0, as the first reaches its middle; the first melts from about a minute on, while the second holds)
  // where a bank is at t = 0 (its bearing, as a share of the way round), and how wide it looks
  const at0 = b => { const f = b.ph % 1, px = b.d * Math.sin(b.th) + W.x * CV * (f - .5) * TL, pn = b.d * Math.cos(b.th) + W.n * CV * (f - .5) * TL; return Math.atan2(px, pn); };
  const wrap = a => ((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
  // THE ARRIVAL FRAME, checked here (judge.md, third look): three to five banks, the largest about a third of the frame wide, nothing cut by the frame's edges
  const first = B.filter(b => b.sl === 0), inF = b => Math.abs(wrap(at0(b) - ARR)) < HALF, cut = b => [-1, 1].some(e => Math.abs(wrap(at0(b) - (ARR + e * HALF))) < b.hw * 1.05);
  const lap = b => first.some(c => c !== b && c.on && Math.abs(wrap(at0(c) - at0(b))) < c.hw + b.hw - .4 * Math.min(c.hw, b.hw) && (inF(c) || inF(b)));   // two banks in the frame over each other: their flat bases stack into stripes
  const place = b => { const hw0 = b.hw, th0 = b.th; for (let k = 0; k < 40; k++) { if (k) { b.th = (b.i + .5 + (r() - .5) * .9) * 2 * Math.PI / CN; b.hw = Math.max(5 * Math.PI / 180, hw0 * (1 - k / 60)); } if (!cut(b) && !lap(b)) return true; } b.th = th0; b.hw = hw0; return false; };   // move a bank within its place, a little smaller if need be, until no frame edge cuts it and it stands clear of the others
  for (const b of first) if (b.on && !place(b)) b.on = false;
  let F = first.filter(b => b.on && inF(b));
  for (const b of first.filter(b => !b.on)) { if (F.length >= 4) break; const was = b.th; if (!inF(b)) continue; if (place(b)) { b.on = true; if (inF(b)) F.push(b); else b.on = false; } else b.th = was; }   // too few: fill empty places (aiming for four)
  for (let k = 0; k < 12 && F.length < 3; k++) {   // still too few: the others give a little room, and an empty place in the frame is tried again
    F.forEach(b => b.hw = Math.max(5 * Math.PI / 180, b.hw * .9));
    for (const b of first.filter(b => !F.includes(b))) { const c = Math.abs(wrap((b.i + .5) * 2 * Math.PI / CN - ARR)); if (c > HALF + Math.PI / CN) continue; b.on = true; b.hw = 5.5 * Math.PI / 180; if (place(b) && inF(b)) { F.push(b); break; } b.on = false; } }
  while (F.length > 5) { const sm = F.reduce((a, c) => c.hw < a.hw ? c : a); sm.on = false; F = F.filter(b => b !== sm); }   // too many: the smallest goes
  if (F.length) { const big = F.reduce((a, c) => c.hw > a.hw ? c : a), was = big.hw; big.hw = Math.max(big.hw, 7.5 * Math.PI / 180); if (cut(big) || lap(big)) big.hw = was; }   // the largest: about a third of the frame (15 of 43 degrees)
  CHECK.lap = F.some(lap); CHECK.n = F.length; CHECK.big = F.length ? Math.max(...F.map(b => b.hw)) * 360 / Math.PI : 0; CHECK.cut = F.some(cut) || first.some(b => b.on && cut(b));
  // at night fewer, so the dark sky stays most of it, but never none in the arrival frame
  const Fn = F.filter(b => b.night); if (Fn.length < 2) F.slice(0, 2).forEach(b => b.night = true); if (Fn.length > 3) Fn.slice(3).forEach(b => b.night = false);
  return { tpl, B, W };
}
let CP; for (let k = 0; k < 8; k++) { CP = cloudPlan(SEED + k * 7919); if (CHECK.n >= 3 && CHECK.big >= 12.5 && !CHECK.cut && !CHECK.lap) break; }   // a plan that fails the arrival check is built again from the next draw (rejected in the generator, never by picking seeds)
const g4 = a => `vec4(${a.map(f).join(',')})`;
const DIMC = `
  const int CN=${CN},ND=${ND};const float TL=${TL}.,CV=${f(CV)},KQ=${f(KQ)};const vec2 CWD=vec2(${f(CP.W.x)},${f(CP.W.n)});
  const vec4 CT[${12 * ND}]=vec4[${12 * ND}](${CP.tpl.flat().map(g4).join(',')});                                  // the dome templates: across, depth, up, radius
  const vec4 CB[${CN * 2}]=vec4[${CN * 2}](${CP.B.map(b => g4([Math.sin(b.th) * b.d, Math.cos(b.th) * b.d, Math.tan(b.hw) * b.d, b.ph])).join(',')});   // each bank: where it is in the middle of its life (east, north), half-width, phase of its life
  const vec4 CB2[${CN * 2}]=vec4[${CN * 2}](${CP.B.map(b => g4([b.on ? 1 : 0, b.on && b.night ? 1 : 0, b.tp, b.m])).join(',')});   // shown by day, at night; template; mirrored
  // A RAY AT THE DOMES. Each dome is a sphere squashed to KQ of its depth along the line to you: its outline from here is the same, but its foot, the flat base you
  // see from below, is a thin band under the domes, never a lens round them. The ray meets the base plane once, 1/D.y along: if that point is inside a dome's foot,
  // you see the flat base, and it is nearer than any dome face above it (all bases are at one height). Otherwise the nearest dome face above the base.
  // cdome: is the ray D (in the bank's frame: o, v) in this bank at all? 0 no, 1 a dome face, 2 the base. R: the dome's radius now
  float cdR(vec4 e,float S,float env,int j){return e.w*S*(.8+.2*clamp(env*2.-e.z,0.,1.))*(.95+.1*abs(fract(tm*.005+float(j)*.31)*2.-1.));}   // (a triangle wave, not a sine: no trig per dome)     // the crown builds up last; each dome breathes a little
  float cin(vec3 D,vec2 P,vec2 tg,vec2 rd,float S,float m,int t0,float env){
    vec3 o=vec3(-dot(P,tg),0.,-dot(P,rd)/KQ),v=vec3(D.x*tg.x+D.z*tg.y,D.y,(D.x*rd.x+D.z*rd.y)/KQ),ob=o+v/D.y;float va=dot(v,v),r=0.;
    for(int j=0;j<ND;j++){vec4 e=CT[t0+j];float R=cdR(e,S,env,j);vec3 C=vec3(e.x*m*S,1.+e.z*S,e.y*S),q=ob-C;if(dot(q,q)<R*R)return 2.;
      vec3 oc=o-C;float pb=dot(oc,v),ds=pb*pb-va*(dot(oc,oc)-R*R);if(ds>0.&&(-pb-sqrt(ds))/va*D.y>=1.)r=1.;}
    return r;}
  float cloudT(vec3 dir){if(dir.y<.03||dir.y>.55)return -1.;
    vec3 D=vec3(dir.x,dir.y,-dir.z);float az=atan(D.x,D.z);int s0=int(floor(az/6.28318*float(CN)+float(CN)));   // east, up, north. the place this direction looks into
    float best=1e9,tb=1./D.y,bS=0.,bm=1.,benv=0.,hit=0.;int bt=0;vec2 bP=vec2(0.),btg=vec2(0.),brd=vec2(0.);
    for(int k=-2;k<=2;k++)for(int sl=0;sl<2;sl++){int id=((s0+k)%CN)*2+sl;vec4 b2=CB2[id];if((night>.5?b2.y:b2.x)<.5)continue;vec4 b=CB[id];
      float fl=fract(tm/TL+b.w),env=smoothstep(0.,.4,fl)*smoothstep(1.,.6,fl);if(env<.02)continue;                                  // its life: forming, holding, melting
      vec2 rd=normalize(b.xy),tg=vec2(rd.y,-rd.x),P=b.xy+CWD*CV*(fl-.5)*TL;float S=b.z*env;                                   // where it is now, carried by the wind; it grows and shrinks whole, so it is always a pile
      vec3 cb=vec3(P.x,1.+.45*S,P.y);float bb=dot(cb,D),cc=dot(cb,cb)-1.6*S*S;if(bb<0.||bb*bb<cc)continue;                               // a quick sphere round the whole bank
      float c=cin(D,P,tg,rd,S,b2.w,int(b2.z)*ND,env);if(c<.5)continue;float t=c>1.5?tb:dot(P,rd);                                        // (banks are sorted by their distance; a base is nearest of all)
      if(t<best){best=t;hit=c;bP=P;btg=tg;brd=rd;bS=S;bm=b2.w;bt=int(b2.z)*ND;benv=env;}}
    if(hit<.5)return -1.;
    // THREE STEPS, nested in the bank and following its whole outline: a point is lit if a short step toward the light (as you see it: the sun or moon sets the side,
    // the sky above lights every top a little) leaves the bank; it is in shade if a step the other way leaves it, or it is the flat base. Everything else is the body.
    // The steps' edges are the bank's own bumpy outline moved inward, so they are arcs, never straight cuts, and every billow on top gets its lit rim.
    vec3 L=LT();L.z=-L.z;vec2 lq=normalize(vec2(dot(L.xz,btg)*bm,max(L.y,0.)+.55));float dd=dot(bP,brd);
    vec3 U=normalize(vec3(0.,1.,0.)-D*D.y),T=normalize(cross(U,D));                                                                   // up and across the picture, here
    vec3 X=T*sign(dot(T.xz,btg))*dot(L.xz,btg),Ld=X+lq.y*U;float st=1.;                                                              // Ld: toward the light, in the picture
    if(hit>1.5)st=2.;else{float k=bS/dd;
      vec3 aw=normalize(X+vec3(1e-4)),s1=aw*.6+.8*U,s2=aw*.95+.3*U,s3=aw*.1+U;float n=step(cin(normalize(D-.17*k*s1),bP,btg,brd,bS,bm,bt,benv),.5)+step(cin(normalize(D-.17*k*s2),bP,btg,brd,bS,bm,bt,benv),.5)+step(cin(normalize(D-.15*k*s3),bP,btg,brd,bS,bm,bt,benv),.5);if(n>1.5)st=2.;else if(cin(normalize(D+.22*k*Ld),bP,btg,brd,bS,bm,bt,benv)<.5)st=0.;}   // lit: the rim toward the light, all along the top (the shade goes first, so the dark base runs the whole flat bottom and ends on the outline's own curve)   // shade: the under-rim of the bank and of each billow, down and away from the light. two of three steps (down-away, more away, more down) must leave the bank: one step alone copied the steep feet of the domes as short vertical cuts
    if(night<.5){float w=skyA.w;return st<.5?0.:st<1.5?.12:hit>1.5?.42+.03*w:.38+.03*w;}                   // by day: lit paper, the body a breath of grain (still lighter than the sky behind), the shade a step under the sky
    float t=st<.5?.64:st<1.5?.73:.83;if(moonR>0.){float an=acos(clamp(dot(dir,moonD),-1.,1.));t=mix(t,.3+.25*step(1.5,st),.8*exp(-max(an-moonR,0.)/(moonR*.9)));}   // at night moonlit grey, a step or two off the dark sky; the shade and base sit at about the low sky's own tone, so the base never prints as a black plank; brightest near the moon
    return t;}
  float cshade(vec3 dir,float R){return 0.;}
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
${CLOUDS ? '' : `  float cshade(vec3 dir,float R){vec3 L=LT();if(L.y<.02)return 0.;vec2 p=normalize(dir.xz)*R+L.xz/L.y;return smoothstep(CL-.01,CL+.03,cfield(p*.5));}`}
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
