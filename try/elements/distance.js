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
const H = location.hash.toLowerCase().replace('#', '').split(/[-+,]/), Q = new URLSearchParams(location.search), OLD = H.includes('olddist') || Q.has('olddist'), CLOUDS = H.includes('piledclouds') || Q.has('piledclouds');   /* owner.md 75: "I just want flat". The piled clouds stay only behind this word. */   // the clouds with dimension are the station's clouds (owner.md 62; director passed them, judge.md). #…-flatclouds brings the flat ones back
const SEED = Q.has('cseed') ? +Q.get('cseed') : Q.has('still') ? 3 : Math.floor(Math.random() * 1e5);   // the one random thing at load, on purpose: he asked for "randomized clouds". stills stay repeatable
let sd = (SEED * 16807 + 11) % 2147483647 || 1; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 4; i++) r();
const wa = r() * 6.2832, ws = .008 + .008 * r(), ma = wa + (r() - .5) * 1.5;                              // the wind: one way, in cloud-plane units a second (overhead about half a degree a second)
globalThis.GAS_WIND = { x: -Math.cos(wa), z: -Math.sin(wa), seed: SEED };   // ONE WEATHER: the way the wind blows across the ground (three's x and z), the way the clouds drift (the field is read at u + CW t, so they go toward -CW); read by the scrub's sway and the tumbleweed. Set here, at load, before anything is built
const f = x => x.toFixed(5), CS = [r() * 200 - 100, r() * 200 - 100], CW = [Math.cos(wa) * ws, Math.sin(wa) * ws], CM = [Math.cos(ma) * ws * .6, Math.sin(ma) * ws * .6], CL = .55 + .06 * r();   // where in the noise; the wind; the second layer's extra slide; how few (higher, fewer)

const NV0 = !(H.includes('oldnight') || Q.has('oldnight')), NC = (NV0 ? [Q.has('ncl') ? +Q.get('ncl') : .72, Q.has('ncs') ? +Q.get('ncs') : .8, .5, .8] : [.6, .74, .2, .85]).map(x => x.toFixed(2).replace(/0$/, '').replace(/^0/, ''));   // the flat clouds at night: lit side, shade side, the tone near the moon, how far toward it
const FLATC = `
  // THE FLAT CLOUDS (the default, as published): a cloud in the direction dir: its tone, or -1 for none. the side toward the light is lit, the far side a tone darker
  float cloudT(vec3 dir){if(dir.y<=.035)return -1.;vec2 u=dir.xz/dir.y*.5;float cl=CL+cA+.025*night,c=cfield(u);if(c<=cl)return -1.;vec3 L=LT();   // a little fewer at night, so the dark sky stays most of it
    bool sh=cfield(u+normalize(L.xz+vec2(1e-4))*.18)>cl+.045;
    if(night<.5)return sh?.2+.1*skyA.w+cDy:cDy;
    float t=(sh?${NC[1]}:${NC[0]})+cN;if(moonR>0.){float an=acos(clamp(dot(dir,moonD),-1.,1.));t=mix(t,${NC[2]},${NC[3]}*exp(-max(an-moonR,0.)/(moonR*.9)));}   // moonlit; brightest near the moon. (owner.md 76: "as are the clouds": NC, a step darker, so they sit in the sky, never glowing)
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
const NS = 30, TL = 600, CV = .001, KQ = .14, ND = 18, DEG = Math.PI / 180;   // sectors for the shader's lookup (12 degrees); seconds for two lives; drift in cloud-heights a second (under a degree a minute); how flat a dome is along the line to you; domes a bank
const ARR = -4 * DEG, HALF = 21.6 * DEG;   // the arrival frame (#place: heading 4, which is 4 degrees west of north; 68 degrees tall on a phone, so about 43 wide)
export const CHECK = {};   // what the generator made of the arrival frame (banks, the largest's width in degrees, any cut, any overlap): for checking scripts
const wrap = a => ((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
function cloudPlan(seed) {
  let s = (seed * 48271 + 7) % 2147483647 || 1; const r = () => (s = (s * 48271) % 2147483647) / 2147483647; for (let i = 0; i < 5; i++) r();
  // TEMPLATES: twelve piles of ND domes (across, depth, up from the base, radius), in units of the bank's half-width. Each is checked; a bad one is rebuilt
  const tpl = [], tall = []; let guard = 0;
  // the outline's top and bottom at t (across), for the checks
  const prof = (d, t) => { let top = -9; for (const e of d) { const h = e[3] * e[3] - (t - e[0]) ** 2; if (h > 0) top = Math.max(top, e[2] + Math.sqrt(h)); } return top; };
  // a cluster of lobes: n overlapping domes of unequal size spread sideways round (x, y), wider than tall: the RKO card's cauliflower, never one ball
  const lobes = (d, x, y, w, rr, n) => { for (let i = 0; i < n; i++) { const f = n > 1 ? i / (n - 1) - .5 : 0; d.push([x + f * w + (r() - .5) * .15 * w, (r() - .5) * .3 * rr, y + (r() - .5) * .35 * rr - Math.abs(f) * .5 * rr, rr * (.65 + .55 * r())]); } };
  while ((tpl.length < 12 || tall.length < 4) && guard++ < 40000) {
    // ROWS OF LOBES (judge.md sixth look: cauliflower, not balls): a base row of medium lobes, smaller toward its ends, then rows above it, each narrower, set
    // over to one side (the lean) and sunk into the row below; the top row is the crown, two or three lobes. Every outer arc is a lobe of about the same size
    const d = [], broad = r() < .4, R0 = .5, sk = r() < .5 ? -1 : 1, rows = broad ? 2 : 3 + (r() < .45 ? 1 : 0), lean = sk * (.08 + .3 * r());
    let c = 0, hw = 1, y = 0, rr = broad ? .26 + .05 * r() : .3 + .06 * r();
    for (let k = 0; k < rows; k++) {
      const n = Math.max(2, Math.round(2 * hw / (1.25 * rr)) + (r() < .5 ? 0 : 1)), top = k === rows - 1;
      for (let i = 0; i < n; i++) { const f = n > 1 ? i / (n - 1) * 2 - 1 : 0, ri = rr * (.75 + .5 * r()) * (k ? 1 : 1 - .45 * Math.abs(f) ** 1.6);
        d.push([c + f * (hw - ri * (k ? .8 : 1.5)) + (r() - .5) * .15 * rr, (r() - .5) * .5 * ri, (k ? y + (r() - .5) * .3 * rr : -ri * (.15 + .3 * r())) - (k ? Math.abs(f) * .25 * rr : 0), ri]); }
      if (top) break;
      y += rr * (.7 + .25 * r()); c += lean * hw * .45; hw *= broad ? .62 + .1 * r() : .58 + .12 * r(); rr *= .82 + .1 * r();
    }
    if (d.length > ND) continue;
    while (d.length < ND) { const e = d[Math.floor(r() * d.length)]; d.push([e[0] + (r() - .5) * e[3] * .6, e[1], e[2] - e[3] * (.2 + .2 * r()), e[3] * (.7 + .2 * r())]); }   // spare domes filled into the body, below the tops
    const lo = Math.min(...d.map(e => e[0] - e[3])), hi = Math.max(...d.map(e => e[0] + e[3])), k = 2 / (hi - lo), mid = (lo + hi) / 2;
    d.forEach(e => { e[0] = (e[0] - mid) * k; e[1] *= k; e[2] *= k; e[3] *= k; });
    const P = Array.from({ length: 81 }, (_, i) => Math.max(0, prof(d, -1 + i * .025))), H = Math.max(...P), ip = P.indexOf(H);
    let mono = true; for (const st of [1, -1]) { let mn = H; for (let i = ip; i >= 0 && i <= 80; i += st) { mn = Math.min(mn, P[i]); if (P[i] > mn + .04 * H) mono = false; } }
    { const nz = P.map(v => v > .002), a0 = nz.indexOf(true), a1 = nz.lastIndexOf(true); for (let i = a0; i <= a1; i++) if (!nz[i]) mono = false; }   // and no gap: one outline, nothing standing apart   // falls away from the top on both sides: no knob at an end
    const asym = P.reduce((a, v, i) => a + Math.abs(v - P[80 - i]), 0) / 81 / H;                                       // not the same both sides
    const taper = P[4] < .45 * H && P[76] < .45 * H;
    // NO BALL ON TOP (judge.md sixth look): the crown, the outline above 80 % of the height, must be at least 2.2 times as wide as it is deep (a lone round dome is 1.5 to 2),
    // and hold two bumps or more (local tops) so it is a cluster of lobes
    const cw = P.filter(v => v > .8 * H).length * .025, bumps = P.filter((v, i) => i > 0 && i < 80 && v > .78 * H && v >= P[i - 1] && v > P[i + 1]).length;
    const ball = cw < 2.2 * .2 * H || bumps < 2;
    const joined = d.every((e, i) => d.some((g, j) => j !== i && Math.hypot(e[0] - g[0], e[2] - g[2]) < e[3] + g[3] - .35 * Math.min(e[3], g[3])));   // every lobe well into another: none stands off as a fleck or a knob
    const ar = 2 / H, ok = joined && mono && asym > .1 && taper && !ball && Math.min(...d.map(e => e[3])) > .05;
    if (ok && ar >= 1.3 && ar <= 1.95 && !broad && tall.length < 4) { tall.push(tpl.length); tpl.push(d); }
    else if (ok && ar > 1.95 && ar <= 2.9 && tpl.length - tall.length < 8) tpl.push(d);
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
  // TEMPLATES: the frame's large bank (and the life after it) a tall one, the others broad or middling (one tall pile a frame); no two lives in the frame alike, at load or after
  const short = [...Array(12).keys()].filter(i => !tall.includes(i)), pick = (pool, not) => { let c = pool.filter(i => !not.includes(i)); if (!c.length) c = [...Array(12).keys()].filter(i => !not.includes(i)); return c[Math.floor(r() * c.length)]; }, used = [];
  IV.forEach(iv => { const a = life(iv, 0), b = life(iv, 1); b.ph = (a.ph + .5) % 1; [a, b].forEach(l => { l.tp = iv.first ? pick(l.big ? tall : short, used) : Math.floor(r() * 12); if (iv.first) used.push(l.tp); l.m = r() < .5 ? -1 : 1; B.push(l); }); });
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
  // cup: is this point in the LIT BODY of the lobe the ray meets (the nearest lobe face above the base)? each lobe keeps a smaller copy of itself, raised and set toward
  // the light, lit; the rest of the lobe, its lower and lee crescent, is shade. So the shade is the underside of every lobe, inside the outline, its edge an arc of that lobe
  float cup(vec3 D,vec2 P,vec2 tg,vec2 rd,float S,float m,int t0,vec2 lq){
    vec3 o=vec3(-dot(P,tg),0.,-dot(P,rd)/KQ),v=vec3(D.x*tg.x+D.z*tg.y,D.y,(D.x*rd.x+D.z*rd.y)/KQ);float va=dot(v,v),bt=1e9,bz=0.;vec3 bc=vec3(0.);float br=0.;
    for(int j=0;j<ND;j++){vec4 e=CT[t0+j];float R=cdR(e,S,j);vec3 C=vec3(e.x*m*S,1.+e.z*S,e.y*S);
      vec3 oc=o-C;float pb=dot(oc,v),ds=pb*pb-va*(dot(oc,oc)-R*R);if(ds>0.){float t=(-pb-sqrt(ds))/va;if(t*D.y>=1.&&t<bt){bt=t;bc=C;br=R;bz=e.z;}}}
    if(bt>1e8)return 2.;
    vec3 C=bc+vec3(lq.x*.18*br,(.26+.14*lq.y)*br,0.);float R=br*.8;vec3 oc=o-C;float pb=dot(oc,v),ds=pb*pb-va*(dot(oc,oc)-R*R);
    return ds>0.?1.:0.;}   // 1 the lobe's lit cap, 0 its crescent
  // cupU: the bank's big shade (judge.md sixth look, kept): is the ray in the LIT BODY of the whole bank, every lobe drawn smaller and raised toward the light? outside it,
  // inside the bank, is the underside and lee side of the pile as a whole
  float cupU(vec3 D,vec2 P,vec2 tg,vec2 rd,float S,float m,int t0,vec2 lq){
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
      vec2 l2=vec2(lq.x*bm,lq.y);st=cupU(D,bP,btg,brd,bS,bm,bt,l2)<.5?2.:cup(D,bP,btg,brd,bS,bm,bt,l2)>.5?0.:1.;}   // THREE STEPS: the pile's own underside and lee side the shade; within the lit part each lobe's cap paper and its lower lee crescent the body, so the lobes read as cauliflower, not one smooth mass   // shade: outside every dome's lit body; else lit: the rim toward the light
    if(night<.5){float w=skyA.w;return st<.5?0.:st<1.5?.15:.46+.03*w;}   // (the flat base takes the shade's own tone: it is the bottom of the shaded underside, not a band of its own)                   // by day: lit paper, the body a breath of grain (still lighter than the sky behind), the shade a step under the sky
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
  uniform float hzB,hzH,cA,cN,cDy,ctm,stK;uniform vec2 cOff;uniform vec3 hzR;   // the panel's dials (core/tuning.js; this file's controls()): the band's tone and height, the ranges' tones; the clouds' amount, darkness at night and by day, pattern, and their own clock (ctm: tm, sped up or slowed)
  float cfield(vec2 u){vec2 a=u+CS+cOff+CW*ctm;return vn(a*.75+3.)*.55+vn((a+CM*ctm)*1.9+9.)*.3+vn(a*4.6)*.15;}
${CLOUDS ? DIMC : FLATC}
  // is the ground R cloud-heights away in direction dir in a cloud's shade? (the cloud between it and the light)
${CLOUDS ? '' : `  float cshade(vec3 dir,float R){vec3 L=LT();if(L.y<.02)return 0.;vec2 p=normalize(dir.xz)*R+L.xz/L.y;return smoothstep(CL+cA-.01,CL+cA+.03,cfield(p*.5));}`}
  // the sky above the land: by day elements/sky.js's gradient; at night its dark sky, moon and stars (unchanged); the clouds over both
  float upper(vec3 dir,float el){float cl=cloudT(dir);if(cl>=0.)return cl;
    if(night>.5){float t=mix(.76,.95,smoothstep(0.,.75,el));
      float ca=dot(dir,moonD),an=acos(clamp(ca,-1.,1.));
      if(moonR>0.){if(an<moonR){vec3 mu=normalize(cross(moonD,vec3(0.,1.,0.))),mv=cross(mu,moonD);vec2 q=vec2(dot(dir,mu),dot(dir,mv))/sin(moonR);float rr=length(q),sea=vn(q*1.9+4.)*.6+vn(q*4.7+1.)*.4;
          return (.02+.16*pow(rr,5.))*(1.-skyA.w)+.22*smoothstep(.48,.6,sea)+.1*smoothstep(.56,.75,sea)*step(q.y,.5);}
        t=mix(t,.4,.8*exp(-(an-moonR)/(moonR*.75)));}
      vec3 sp=dir*70.,ci=floor(sp);float hh=hsh(ci.xy+ci.z*17.3);if(hh>stK&&dir.y>.03){vec3 sc=normalize(ci+.5+(vec3(hsh(ci.yz+3.),hsh(ci.zx+5.),hsh(ci.xy+7.))-.5)*.6);float sz=(.45+.9*pow(fract(hh*77.),3.))*pxa*pxs;if(length(cross(dir,sc))<sz&&t>.6)return 0.;}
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

// THE AIR AT NIGHT (owner.md 66, 71: the default; core/look.js DEPTH): a paler band of sky low down, behind the ranges, like a lit
// backdrop behind a stage; the ranges stepped darker toward you, the near one almost black, so the land, the tower and the station stand against it as
// silhouettes. Above the band (about 17 degrees up) the sky goes a little darker than before, so the far things the air has paled stand out against it. By day nothing here changes. #…-depth0 (or ?depth0): the sky as it was before
// THE NIGHT'S VALUES (owner.md 76: "The glow behind the mountains is too bright, as are the clouds"): the band keeps its shape (he chose "as now", owner.md 76) and
// comes down a step (just over the ridge about a quarter less paper); the ranges keep their tones, so the ridge still reads, a little softer. #…-oldnight: the values before it.
// [band at the horizon, its height (radians), far, middle, near range]
const HZ = NV0 ? [.68, .3, .87, .945, .99] : [.6, .3, .87, .945, .99];
const AIRW = !(H.includes('depth0') || Q.has('depth0')), qn = (k, d) => (Q.has(k) ? +Q.get(k) : d).toFixed(4);
const SKYG = !AIRW ? GLSL : GLSL
  .replace('float t=mix(.76,.95,smoothstep(0.,.75,el));', 'float t=mix(hzB,.95,smoothstep(0.,hzH,el));')
  .replace('return N?.975-.09*l:.84-.26*l;', 'return N?hzR.z-.05*l:.84-.26*l;')
  .replace('return N?.915-.05*l:.62-.12*l;', 'return N?hzR.y-.04*l:.62-.12*l;')
  .replace('if(h<hF)return N?.83:', 'if(h<hF)return N?hzR.x:');
// THE PANEL'S DIALS for the sky (owner.md 79: "Add controls for the horizon glow and clouds too"). Uniforms on the last pass (core/printer.js merges them), so a drag never rebuilds the shader.
// Their starting values are exactly the numbers that were written into the GLSL before, so with nothing touched the picture is the same, pixel for pixel.
const U = { hzB: { value: +qn('airb', HZ[0]) }, hzH: { value: +qn('airh', HZ[1]) }, hzR: { value: [+qn('airr2', HZ[2]), +qn('airr1', HZ[3]), +qn('airr0', HZ[4])] }, cA: { value: 0 }, cN: { value: 0 }, cDy: { value: 0 }, cOff: { value: [0, 0] }, ctm: { value: 0 }, cSpd: { value: 1 }, cT0: { value: 0 }, stK: { value: .972 } };
export default {
  name: 'distance',
  layer: 'sky',
  shownIn: [],
  skyOver: OLD ? undefined : SKYG,
  skyUniforms: U,
  build() {},
  // THE DIALS (README.md, "Controls"): the horizon glow and the clouds, and the mountains. Each `set` only changes a number on the GPU.
  controls(k) {
    if (OLD) return [];
    const HZ0 = U.hzB.value, pc = v => Math.round(v * 100) + ' %', sgn = v => (v > 0 ? '+' : '') + Math.round(v * 100);
    const vec = (o, i) => v => { const a = o.value.slice(); a[i] = v; o.value = a; };
    // RANGES set by the worst corner of each pair, not each dial alone (judge.md, fix 3; measured on ?still&cseed=45000 from the arrival, patterns 1 and 2, `how many` at its most):
    // at night the brightest clouds (.10) stay darker than the lamp-lit ground and the sky stays darker than the moonlit land; by day the darkest cloud (.28) stays lighter than the
    // mountains' shade; the horizon glow at its brightest (.40) stays darker than the moonlit ground at every height. At night "how many" stops at .10: past it the clouds join into a grey sky and the gaps close into black ovals (the saucer read; judge.md second look). Past these, night read as day, day as night, night as a stormy dusk
    const hz = [
      { id: 'bright', label: 'brightness', min: .05, max: .4, step: .01, value: +(1 - U.hzB.value).toFixed(2), format: v => Math.round(v * 100), set: v => { U.hzB.value = v === +(1 - HZ0).toFixed(2) ? HZ0 : 1 - v; } },
      { id: 'height', label: 'how high it climbs', min: .03, max: .9, step: .01, value: U.hzH.value, format: v => Math.round(v * 57.3) + '°', set: v => { U.hzH.value = v; } } ];
    const cl = [
      { id: 'amount', label: 'how many', min: -.25, max: k.NIGHT ? .1 : .25, step: .01, value: 0, format: v => v === 0 ? 'as now' : (v > 0 ? 'more ' : 'fewer ') + Math.round(Math.abs(v) * 100), set: v => { U.cA.value = -v; } },
      { id: 'night', label: 'brightness at night', min: -.25, max: .1, step: .01, value: 0, format: v => v === 0 ? 'as now' : sgn(v), set: v => { U.cN.value = -v; } },
      { id: 'day', label: 'darkness by day', min: 0, max: .28, step: .01, value: 0, format: v => v === 0 ? 'as now' : sgn(v), set: v => { U.cDy.value = v; } },
      { id: 'speed', label: 'how fast they drift', min: 0, max: 8, step: .1, value: 1, format: v => v === 1 ? 'as now' : 'x' + v, set: v => { const t = k.printerTime(); U.cT0.value += t * (U.cSpd.value - v); U.cSpd.value = v; } },
      { id: 'pattern', kind: 'counter', label: 'pattern', button: 'new pattern', value: 0, zero: 'new each visit', set: v => { if (!v) { U.cOff.value = [0, 0]; return; } let s = (v * 2654435761) % 2147483647 || 1; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; U.cOff.value = [r() * 200 - 100 - CS[0], r() * 200 - 100 - CS[1]]; } } ];
    const mt = [
      { id: 'far', label: 'far range, darkness at night', min: .5, max: 1, step: .005, value: U.hzR.value[0], format: pc, set: vec(U.hzR, 0) },
      { id: 'middle', label: 'middle range, darkness at night', min: .5, max: 1, step: .005, value: U.hzR.value[1], format: pc, set: vec(U.hzR, 1) },
      { id: 'near', label: 'near range, darkness at night', min: .5, max: 1, step: .005, value: U.hzR.value[2], format: pc, set: vec(U.hzR, 2) } ];
    return [
      { group: 'horizon', label: 'horizon glow', order: 3, note: k.NIGHT ? '' : 'The glow is only there at night: switch to night to see these change.', dials: hz },
      { group: 'clouds', label: 'clouds', order: 4, note: CLOUDS ? 'These dials are for the flat clouds; the piled ones are on.' : '', dials: cl },
      ...(k.NIGHT ? [{ group: 'moon', label: 'moon', order: 22, dials: [{ id: 'stars', label: 'how many stars', min: 0, max: .1, step: .001, value: .028, format: v => v === .028 ? 'as now' : (v * 1000 / 28).toFixed(1) + ' x', set: v => { U.stK.value = v === .028 ? .972 : 1 - v; } }] }] : []),
      { group: 'mountains', label: 'mountains', order: 20, note: k.NIGHT ? '' : 'These are the night tones: switch to night to see them change.', dials: mt } ];
  },
};
