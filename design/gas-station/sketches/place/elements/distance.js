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
// ---- CLOUDS WITH DIMENSION, behind the word "clouds" (owner.md 62: "The clouds should have dimension to them"; judge.md "Clouds", third and fourth looks).
// BUILT, NOT THRESHOLDED. Three tries cut clouds out of noise and hoped good shapes fell out (lozenges, shards, saucers). Here a seeded generator builds each bank:
// a flat base and a pile of round domes, big in the middle, smaller to the sides, two or three levels stacked, as on the RKO card. The outermost dome on each side
// is lifted clear of the base, so a bank's outline curves down and in at both ends and its base is always narrower than its domes (judge.md fourth look, fix 1:
// no plank). The sky shader casts a ray at those spheres (cut flat at the cloud base, 1 up), so the outline cannot be an oval, a shard or a disc.
// NO BANK EVER OVER ANOTHER (fourth look, fix 2): the sky is cut into intervals of bearing, one bank's room each, wider than the bank by as far as it can drift
// in its life. Two lives take turns in each interval, never at once. So no two banks overlap, at load or at any time after.
// DRIFT AND LIFE: a bank drifts on the one wind (GAS_WIND, the brush's) for TL/2 seconds: it grows whole from nothing, holds, shrinks whole away; then the
// other life of its interval forms. Nothing pops in or out.
// TONE: three flat steps nested in each bank by its outline (cloudT, below); the grain is the printer's, as for everything else.
// CHECKED IN THE GENERATOR, not by picking seeds: every template's ends are lifted, every pile is 1.5 to 2.2 times as wide as tall with three levels; in the
// arrival frame three banks or more, the largest at least 12.5 degrees (about a third of the frame), none cut by the frame's edges. A plan that fails is drawn again.
const NS = 30, TL = 600, CV = .001, KQ = .14, ND = 10, DEG = Math.PI / 180;   // sectors for the shader's lookup (12 degrees); seconds for two lives; drift in cloud-heights a second (under a degree a minute); how flat a dome is along the line to you; domes a bank
const ARR = -4 * DEG, HALF = 21.6 * DEG;   // the arrival frame (#place: heading 4, which is 4 degrees west of north; 68 degrees tall on a phone, so about 43 wide)
export const CHECK = {};   // what the generator made of the arrival frame (banks, the largest's width in degrees, any cut, any overlap): for checking scripts
const wrap = a => ((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
function cloudPlan(seed) {
  let s = (seed * 48271 + 7) % 2147483647 || 1; const r = () => (s = (s * 48271) % 2147483647) / 2147483647; for (let i = 0; i < 5; i++) r();
  // TEMPLATES: twelve piles of ND domes (across, depth, up from the base, radius), in units of the bank's half-width. Each is checked; a bad one is rebuilt
  const tpl = [], tall = []; let guard = 0;
  // the outline's top and bottom at t (across), for the checks
  const prof = (d, t) => { let top = -9; for (const e of d) { const h = e[3] * e[3] - (t - e[0]) ** 2; if (h > 0) top = Math.max(top, e[2] + Math.sqrt(h)); } return top; };
  while ((tpl.length < 12 || tall.length < 4) && guard++ < 40000) {
    const d = [], R0 = .5, sk = r() < .5 ? -1 : 1, t0 = sk * (.08 + .22 * r()), y0 = R0 * (.12 + .25 * r());
    d.push([t0, 0, y0, R0]);                                                                                          // the big dome, off the middle
    const nT2 = 1 + (r() < .55 ? 1 : 0); for (let k = 0; k < nT2; k++) { const rr = R0 * (.55 + .15 * r()); d.push([t0 + sk * R0 * (k ? -.35 - .2 * r() : .05 + .3 * r()), (r() - .5) * .25 * rr, y0 + R0 * (.5 + .2 * r()), rr]); }   // the second tier
    { const rr = R0 * (.36 + .12 * r()); d.push([t0 + sk * R0 * (.1 + .3 * r()) * (r() < .5 ? 1 : -1), (r() - .5) * .2 * rr, y0 + R0 * (1.02 + .3 * r()), rr]); }   // the crown, well above the rest
    for (const side of [-1, 1]) {                                                                                    // each end steps down through smaller, lower domes into the base: a different number and fall each side
      const n = side === sk ? 1 + Math.floor(r() * 2) : 2 + Math.floor(r() * 2); let t = t0, rp = R0, yp = y0;
      for (let k = 0; k < n; k++) { const rr = rp * (.55 + .2 * r()); t += side * (rp + rr) * (.45 + .12 * r()); const y = Math.min(yp - rr * (.25 + .35 * r()), yp + rp - rr - .12 * R0); d.push([t, (r() - .5) * .4 * rr, Math.max(y, -rr * .55), rr]); rp = rr; yp = d[d.length - 1][2]; } }
    while (d.length < ND) { const up = d.filter(e => e[3] > .3 * R0), e = up[Math.floor(r() * up.length)], a = .5 + r() * 2.1; d.push([e[0] + Math.cos(a) * e[3] * .5, e[1] - .05 * e[3], e[2] + Math.sin(a) * e[3] * .5, e[3] * (.55 + .15 * r())]); }   // billows sunk into the upper edges
    const lo = Math.min(...d.map(e => e[0] - e[3])), hi = Math.max(...d.map(e => e[0] + e[3])), k = 2 / (hi - lo), mid = (lo + hi) / 2;
    d.forEach(e => { e[0] = (e[0] - mid) * k; e[1] *= k; e[2] *= k; e[3] *= k; });
    const P = Array.from({ length: 41 }, (_, i) => Math.max(0, prof(d, -1 + i * .05))), H = Math.max(...P), ip = P.indexOf(H);
    let mono = true; for (let i = ip; i < 40; i++) if (P[i + 1] > P[i] + .06 * H) mono = false; for (let i = ip; i > 0; i--) if (P[i - 1] > P[i] + .06 * H) mono = false;   // falls away from the top on both sides: no knob at an end
    const asym = P.reduce((a, v, i) => a + Math.abs(v - P[40 - i]), 0) / 41 / H;                                       // not the same both sides
    const taper = P[2] < .45 * H && P[38] < .45 * H;
    const lvls = new Set(d.map(e => Math.round(e[2] / (R0 * k) * 2.2))).size;
    if (2 / H >= 1.3 && 2 / H <= 2.3 && mono && asym > .12 && taper && lvls >= 3 && Math.min(...d.map(e => e[3])) > .07) { if (2 / H <= 1.7 && tall.length < 4) { tall.push(tpl.length); tpl.push(d); } else if (tpl.length - tall.length < 8) tpl.push(d); }
  }
  if (tpl.length < 12 || tall.length < 4) throw new Error('clouds: templates did not pass');   // never: they pass in a few thousand tries (checked over seeds)
  const W = { x: -(globalThis.GAS_WIND?.x ?? 1), n: (globalThis.GAS_WIND?.z ?? 0) };   // the clouds go with the wind across the ground (three's z is -north)
  const mg = dd => Math.asin(Math.min(.9, (.25 * TL * CV + .03) / dd)) + .3 * DEG;   // how far round a bank at distance dd can drift either way in its life, and a little more
  const reach = (hw, dd) => hw * 1.06 + mg(dd);   // (1.06: the domes breathe)
  // THE ARRIVAL FRAME FIRST: three banks (sometimes four) laid across it, the largest about a third of it, none cut, none touching
  let nF = 3;
  let F = Array.from({ length: nF }, (_, i) => ({ hw: (i ? 4.6 + 1.6 * r() : 7.2 + 1.4 * r()) * DEG, d: i ? 6 + 3 * r() : 5.2 + 1.6 * r(), big: !i }));   // the big one nearer: higher and larger; the rest at their own heights
  const need = () => F.reduce((a, b) => a + 2 * reach(b.hw, b.d), 0) + (F.length + 1) * .4 * DEG;
  for (let k = 0; k < 60 && need() > 2 * HALF; k++) { if (k === 20 && F.length > 3) F.pop(); F.slice(1).forEach(b => { b.hw = Math.max(3.8 * DEG, b.hw * .95); b.d = Math.min(9.5, b.d * 1.03); }); if (k > 40) F[0].hw = Math.max(6.25 * DEG, F[0].hw * .97); }   // too wide for the frame: the others give way (a fourth goes first), never the largest below 12.5 degrees
  nF = F.length;
  F.sort(() => r() - .5);
  { const room = 2 * HALF - F.reduce((a, b) => a + 2 * reach(b.hw, b.d), 0), g = Array.from({ length: nF + 1 }, () => .2 + r()), gs = g.reduce((a, b) => a + b, 0);
    let x = ARR - HALF; F.forEach((b, i) => { x += room * g[i] / gs; b.lo = x; x += 2 * reach(b.hw, b.d); b.hi = x; b.c = (b.lo + b.hi) / 2; });
    F.forEach((b, i) => { if (i) b.lo = F[i - 1].hi = (F[i - 1].hi + b.lo) / 2; }); }   // each bank's interval reaches halfway into the gaps beside it
  // THE REST OF THE SKY: intervals all the way round from the frame's right to its left, some left empty
  const IV = F.map(b => ({ lo: b.lo, hi: b.hi, first: b }));
  let x = IV[IV.length - 1].hi; const end = IV[0].lo + 2 * Math.PI;
  while (end - x > 1e-6) { let w = (13 + 13 * r()) * DEG; if (end - x - w < 13 * DEG) w = end - x; IV.splice(IV.length, 0, { lo: x, hi: x + w }); x += w; }
  // TWO LIVES IN EACH: the first in the frame is the planned bank, in the middle of its life at load; every other life is drawn to fit its interval
  const B = [], life = (iv, sl) => {
    const H = (iv.hi - iv.lo) / 2, c = (iv.hi + iv.lo) / 2;
    if (iv.first && !sl) { const b = iv.first; return { th: b.c, d: b.d, hw: b.hw, ph: iv.ph, on: true, night: true, big: b.big }; }
    const dd = iv.first ? iv.first.d : 5.4 + 6 * r(), mx = (H - mg(dd)) / 1.06, hw = Math.min(mx, iv.first ? Math.max(iv.first.hw * (.85 + .15 * r()), 4 * DEG) : (4 + 4.5 * r()) * DEG), sl2 = Math.max(0, mx - hw) * 1.06;   // in the frame the next life is near the size of the one it follows
    return { th: c + (r() - .5) * 2 * sl2, d: dd, hw, ph: r(), on: iv.first ? true : hw > 3.2 * DEG && r() < .85, night: iv.first ? true : r() < .7, big: iv.first?.big };
  };
  // THE FRAME'S HANDOVERS ARE STAGGERED: its three intervals change lives a third of a turn apart, and a handover (shrink, then the next grows) takes a tenth of a turn, so never more than one is between lives: the frame always has two banks or more
  { const o = [0, 1, 2].sort(() => r() - .5); IV.filter(iv => iv.first).forEach((iv, i) => iv.ph = .25 + (o[i] - 1) * .5 / 3); }
  // TEMPLATES: the frame's large bank (and the life after it) a tall one; no two lives in the frame alike, at load or after
  const short = [...Array(12).keys()].filter(i => !tall.includes(i)), pick = (pool, not) => { let c = pool.filter(i => !not.includes(i)); if (!c.length) c = [...Array(12).keys()].filter(i => !not.includes(i)); return c[Math.floor(r() * c.length)]; }, used = [];
  IV.forEach(iv => { const a = life(iv, 0), b = life(iv, 1); b.ph = (a.ph + .5) % 1; [a, b].forEach(l => { l.tp = iv.first ? pick(l.big ? tall : r() < .35 ? tall : short, used) : Math.floor(r() * 12); if (iv.first) used.push(l.tp); l.m = r() < .5 ? -1 : 1; B.push(l); }); });
  // the shader's lookup: for each 12-degree sector, the (up to three) intervals over it
  const SEC = Array.from({ length: NS }, (_, i) => { const a0 = i * 2 * Math.PI / NS, a1 = (i + 1) * 2 * Math.PI / NS, ids = [];
    IV.forEach((iv, j) => { for (const o of [-2 * Math.PI, 0, 2 * Math.PI]) { const lo = iv.lo + o, hi = iv.hi + o; if (hi > a0 && lo < a1 && !ids.includes(j)) ids.push(j); } }); return ids; });
  const at0 = l => Math.atan2(l.d * Math.sin(l.th) + W.x * CV * (l.ph % 1 - .25) * TL, l.d * Math.cos(l.th) + W.n * CV * (l.ph % 1 - .25) * TL);
  const inF = l => Math.abs(wrap(at0(l) - ARR)) < HALF, visible0 = l => l.on && (l.ph % 1) < .5, A0 = B.filter(l => visible0(l) && inF(l));
  const atT = (l, t) => { const fl = ((t / TL + l.ph) % 1 + 1) % 1; return [fl, Math.atan2(l.d * Math.sin(l.th) + W.x * CV * (fl - .25) * TL, l.d * Math.cos(l.th) + W.n * CV * (fl - .25) * TL)]; };
  CHECK.lone = false; for (let t = 0; t < TL; t += 4) { let n = 0; for (const l of B) { if (!l.on) continue; const [fl, a] = atT(l, t); if (fl > .04 && fl < .46 && Math.abs(wrap(a - ARR)) < HALF - l.hw) n++; } if (n < 2) CHECK.lone = true; }   // over a whole turn the frame never holds fewer than two grown banks
  CHECK.tall = A0.some(l => tall.includes(l.tp)); CHECK.n = A0.length; CHECK.big = A0.length ? Math.max(...A0.map(l => 2 * l.hw)) / DEG : 0;
  CHECK.cut = B.filter(visible0).some(l => [-1, 1].some(e => Math.abs(wrap(at0(l) - (ARR + e * HALF))) < l.hw * 1.06));
  CHECK.lap = IV.some((iv, i) => iv.hi - iv.lo < 0) || SEC.some(x => x.length > 3) || B.some((l, i) => { const iv = IV[i >> 1]; const o = wrap(l.th - iv.lo); return l.on && (o - reach(l.hw, l.d) < -1e-6 || o + reach(l.hw, l.d) > iv.hi - iv.lo + 1e-6); });   // every life stays inside its interval, drift and all
  return { tpl, B, W, SEC };
}
let CP; for (let k = 0; k < 8; k++) { CP = cloudPlan(SEED + k * 7919); if (CHECK.n >= 3 && CHECK.big >= 12.5 && CHECK.tall && !CHECK.lone && !CHECK.cut && !CHECK.lap) break; }   // a plan that fails the check is built again from the next draw (rejected in the generator, never by picking seeds)
const g4 = a => `vec4(${a.map(f).join(',')})`, NB = CP.B.length;
const DIMC = `
  const int NS=${NS},ND=${ND};const float TL=${TL}.,CV=${f(CV)},KQ=${f(KQ)};const vec2 CWD=vec2(${f(CP.W.x)},${f(CP.W.n)});
  const vec4 CT[${12 * ND}]=vec4[${12 * ND}](${CP.tpl.flat().map(g4).join(',')});                                  // the dome templates: across, depth, up, radius
  const vec4 CB[${NB}]=vec4[${NB}](${CP.B.map(b => g4([Math.sin(b.th) * b.d, Math.cos(b.th) * b.d, Math.tan(b.hw) * b.d, b.ph])).join(',')});   // each life: where it is at a quarter of its turn (east, north), half-width, phase
  const vec4 CB2[${NB}]=vec4[${NB}](${CP.B.map(b => g4([b.on ? 1 : 0, b.on && b.night ? 1 : 0, b.tp, b.m])).join(',')});   // shown by day, at night; template; mirrored
  const vec4 CSC[NS]=vec4[NS](${CP.SEC.map(x => g4([0, 1, 2, 3].map(i => x[i] ?? -1))).join(',')});   // for each sector, the intervals over it (-1: none)
  // A RAY AT THE DOMES. Each dome is a sphere squashed to KQ of its depth along the line to you: its outline from here is the same, but its foot, the flat base you
  // see from below, is a thin band under the domes. The ray meets the base plane once, 1/D.y along: if that point is inside a dome's foot, you see the flat base.
  // Otherwise the nearest dome face above the base. cin: is the ray D in this bank at all? 0 no, 1 a dome face, 2 the base
  float cdR(vec4 e,float S,int j){return e.w*S*(.95+.1*abs(fract(tm*.005+float(j)*.31)*2.-1.));}   // each dome breathes a little (a triangle wave: no trig per dome)
  float cin(vec3 D,vec2 P,vec2 tg,vec2 rd,float S,float m,int t0){
    vec3 o=vec3(-dot(P,tg),0.,-dot(P,rd)/KQ),v=vec3(D.x*tg.x+D.z*tg.y,D.y,(D.x*rd.x+D.z*rd.y)/KQ),ob=o+v/D.y;float va=dot(v,v),r=0.;
    for(int j=0;j<ND;j++){vec4 e=CT[t0+j];float R=cdR(e,S,j);vec3 C=vec3(e.x*m*S,1.+e.z*S,e.y*S),q=ob-C;if(dot(q,q)<R*R)return 2.;
      vec3 oc=o-C;float pb=dot(oc,v),ds=pb*pb-va*(dot(oc,oc)-R*R);if(ds>0.&&(-pb-sqrt(ds))/va*D.y>=1.)r=1.;}
    return r;}
  // cup: does the ray pass through the LIT BODY of this bank, the domes each drawn smaller and raised (their upper part)? where it doesn't, inside the bank, is a dome's shaded underside.
  // the shade's edge is a run of arcs hanging under each dome, inside the outline: never a strip below the cloud
  float cup(vec3 D,vec2 P,vec2 tg,vec2 rd,float S,float m,int t0,vec2 lq){
    vec3 o=vec3(-dot(P,tg),0.,-dot(P,rd)/KQ),v=vec3(D.x*tg.x+D.z*tg.y,D.y,(D.x*rd.x+D.z*rd.y)/KQ);float va=dot(v,v);
    for(int j=0;j<ND;j++){vec4 e=CT[t0+j];float R=cdR(e,S,j);vec3 C=vec3(e.x*m*S+lq.x*.25*R,1.+e.z*S+(.3+.2*lq.y)*R,e.y*S);R*=.74;
      vec3 oc=o-C;float pb=dot(oc,v),ds=pb*pb-va*(dot(oc,oc)-R*R);if(ds>0.)return 1.;}
    return 0.;}
  // a life now: whether it is out (env > 0), where it is, how big. It drifts on the wind while it lives, grows whole and shrinks whole
  bool clife(int id,out vec2 P,out vec2 rd,out vec2 tg,out float S,out vec4 b2){b2=CB2[id];if((night>.5?b2.y:b2.x)<.5)return false;vec4 b=CB[id];
    float fl=fract(tm/TL+b.w),env=smoothstep(0.,.05,fl)*smoothstep(.5,.45,fl);if(env<.02)return false;
    rd=normalize(b.xy);tg=vec2(rd.y,-rd.x);P=b.xy+CWD*CV*(fl-.25)*TL;S=b.z*env;return true;}
  float cloudT(vec3 dir){if(dir.y<.03||dir.y>.55)return -1.;
    vec3 D=vec3(dir.x,dir.y,-dir.z);vec4 ids=CSC[int(floor(fract(atan(D.x,D.z)/6.28318)*float(NS)))];   // east, up, north. the intervals this direction looks into
    float best=1e9,tb=1./D.y,bS=0.,bm=1.,hit=0.;int bt=0;vec2 bP=vec2(0.),btg=vec2(0.),brd=vec2(0.);
    for(int q=0;q<4;q++){if(ids[q]<0.)break;for(int sl=0;sl<2;sl++){int id=int(ids[q])*2+sl;vec2 P,rd,tg;float S;vec4 b2;if(!clife(id,P,rd,tg,S,b2))continue;
      vec3 cb=vec3(P.x,1.+.45*S,P.y);float bb=dot(cb,D),cc=dot(cb,cb)-1.6*S*S;if(bb<0.||bb*bb<cc)continue;                               // a quick sphere round the whole bank
      float c=cin(D,P,tg,rd,S,b2.w,int(b2.z)*ND);if(c<.5)continue;float t=c>1.5?tb:dot(P,rd);
      if(t<best){best=t;hit=c;bP=P;btg=tg;brd=rd;bS=S;bm=b2.w;bt=int(b2.z)*ND;}}}
    if(hit<.5)return -1.;
    // THREE STEPS, nested in the bank and following its whole outline: a point is in shade if steps down and away from the light (as you see it) leave the bank,
    // or it is the flat base; else lit if a short step toward the light leaves it (the sun or moon sets the side, the sky above lights every top a little); else
    // the body. The steps' edges are the bank's own outline moved inward, so they are arcs, and every billow on top gets its lit rim.
    vec3 L=LT();L.z=-L.z;vec2 lq=normalize(vec2(dot(L.xz,btg)*bm,max(L.y,0.)+.55));float dd=dot(bP,brd);
    vec3 U=normalize(vec3(0.,1.,0.)-D*D.y),T=normalize(cross(U,D));                                                                   // up and across the picture, here
    vec3 X=T*sign(dot(T.xz,btg))*dot(L.xz,btg),Ld=X+lq.y*U;float st=1.;                                                              // Ld: toward the light, in the picture
    if(hit>1.5)st=2.;else{float k=bS/dd;
      if(cup(D,bP,btg,brd,bS,bm,bt,vec2(lq.x*bm,lq.y))<.5)st=2.;else if(cin(normalize(D+.22*k*Ld),bP,btg,brd,bS,bm,bt)<.5)st=0.;}   // shade: outside every dome's lit body; else lit: the rim toward the light
    if(night<.5){float w=skyA.w;return st<.5?0.:st<1.5?.1:.46+.03*w;}   // (the flat base takes the shade's own tone: it is the bottom of the shaded underside, not a band of its own)                   // by day: lit paper, the body a breath of grain (still lighter than the sky behind), the shade a step under the sky
    float t=st<.5?.64:st<1.5?.73:.83;if(moonR>0.){float an=acos(clamp(dot(dir,moonD),-1.,1.));t=mix(t,.3+.25*step(1.5,st),.8*exp(-max(an-moonR,0.)/(moonR*.9)));}   // at night moonlit grey, a step or two off the dark sky; the shade and base at about the low sky's own tone, so the base never prints as a plank
    return t;}
  // THE BANKS' SHADE ON THE RANGES (back on behind the word; judge.md fourth look): is the ground R cloud-heights away in direction dir in a bank's shadow? g is the point on the base plane between it and the sun or moon
  float cshade(vec3 dir,float R){vec3 L=LT();L.z=-L.z;if(L.y<.02)return 0.;vec2 g=normalize(vec2(dir.x,-dir.z))*R+L.xz/L.y;
    vec4 ids=CSC[int(floor(fract(atan(g.x,g.y)/6.28318)*float(NS)))];float sh=0.;
    for(int q=0;q<4;q++){if(ids[q]<0.)break;for(int sl=0;sl<2;sl++){vec2 P,rd,tg;float S;vec4 b2;if(!clife(int(ids[q])*2+sl,P,rd,tg,S,b2))continue;
      vec2 sv=L.xz/L.y*1.1*S,u=g-P;u-=sv*clamp(dot(u,sv)/dot(sv,sv),0.,1.);sh=max(sh,smoothstep(1.,.7,length(vec2(dot(u,tg),dot(u,rd)*1.3)/max(S,1e-3))));}}   // the whole pile's shadow: from its base to its top (1.1 S up), stretched away from the light
    return sh;}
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
