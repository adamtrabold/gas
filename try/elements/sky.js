// ELEMENT 7 (part), THE SKY AND THE FAR LAND (elements.md 7; lights.md "The sky"). None of it has a surface. In the grain look it is all worked out in the
// last pass from the direction each pixel looks (`sky`, below): the desert floor carrying on, distant brush, mesas, a far range, the day sky and clouds,
// the night sky, the moon and the stars. It costs no geometry and goes with you like the sun, so the world's join cannot show in it.
let far; const stars = [];
export default {
  name: 'sky',
  layer: 'sky',                          // 'sky' is never hidden, in any view
  // GLSL for the last pass (core/printer.js): `float skyT(vec3 dir)` gives the tone (0 paper, 1 black) of the sky or far land in the direction `dir`.
  // It may read the printer's uniforms: night (0 or 1), skyA (x: the far desert floor's tone, y: how much cloud, z: 1 in the object viewer, w: 1 for the day with no blinding highlights, 0 as it was behind #…-screen),
  // moonD and moonR (where the moon is and its radius, radians), pxa (radians a pixel) and pxs (pixels a point).
  sky: `
  float hsh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float vn(vec2 x){vec2 i=floor(x),q=fract(x);q=q*q*(3.-2.*q);return mix(mix(hsh(i),hsh(i+vec2(1.,0.)),q.x),mix(hsh(i+vec2(0.,1.)),hsh(i+vec2(1.,1.)),q.x),q.y);}
  float bump(float az,float c,float wd,float sl){float d=abs(az-c);d=min(d,6.2832-d);return clamp((wd*.5-d)/sl,0.,1.);}
  // THE SKY AND THE FAR LAND, which have no surface: they are worked out from the direction you look, so they go with you like the sun, and the world's join can't show in them.
  // dir: the way this pixel looks. returns its tone. Below eye level with nothing there: the desert floor carrying on. Then distant brush on the horizon, mesas, a far range; then sky: by day a gradient and a few clouds, at night dark, paler toward the horizon, stars, and the moon
  float skyT(vec3 dir){float hl=max(length(dir.xz),1e-4),h=dir.y/hl,az=atan(dir.x,-dir.z);if(h<0.)return skyA.x;vec2 cz=vec2(cos(az),sin(az));
    float br=step(.5,vn(vec2(az*230.,3.)))*(.0012+.0045*vn(vec2(az*520.,9.)))*step(.35,vn(cz*5.+2.));if(h<br)return night>.5?.97:.72;                       // brush in the distance: a broken dark line of it along the foot of everything
    float r1=vn(cz*2.1+3.)*.6+vn(cz*5.3+7.)*.4,m1=smoothstep(.52,.55,r1)*.03+smoothstep(.63,.66,r1)*.022+bump(az,.3,.44,.03)*.105+bump(az,-.23,.12,.014)*.085,h1=m1>0.?m1+(vn(vec2(az*90.,1.))-.5)*.004:0.;   // mesas: flat tops, steep sides. one long one stands behind the station as you arrive, and a butte to the right of it
    if(h<h1){float k=h/h1;return night>.5?.955:k>.7?.5:.2+.1*vn(vec2(az*40.,h*300.));}                                                                               // by day: a dark band of cliff under the rim, a paler skirt of scree
    float r2=vn(cz*3.7+11.)*.55+vn(cz*9.1+5.)*.3+vn(cz*23.+1.)*.15,h2=.012+.085*r2*r2;if(h<h2)return night>.5?.9:.13+.13*skyA.w;                                           // a far range, pale with distance
    float el=atan(h);
    if(night>.5){float t=mix(.76,.95,smoothstep(0.,.75,el));
      float ca=dot(dir,moonD),an=acos(clamp(ca,-1.,1.));
      if(moonR>0.){if(an<moonR){vec3 mu=normalize(cross(moonD,vec3(0.,1.,0.))),mv=cross(mu,moonD);vec2 q=vec2(dot(dir,mu),dot(dir,mv))/sin(moonR);float rr=length(q),sea=vn(q*1.9+4.)*.6+vn(q*4.7+1.)*.4;
          return (.02+.16*pow(rr,5.))*(1.-skyA.w)+.22*smoothstep(.48,.6,sea)+.1*smoothstep(.56,.75,sea)*step(q.y,.5);}   // (with the surface grain, skyA.w 1: the disc is clean paper to its edge, no darker limb, so its outline is a hard edge against the glow, as in his DKNG moon; the finer grain broke a darker limb into specks)                                                                // the moon: paper, its seas a tone of grain, a little darker at the limb
        t=mix(t,.4,.8*exp(-(an-moonR)/(moonR*.75)));}                                                                                                               // and round it the sky pales: a glow made of grain
      vec3 sp=dir*70.,ci=floor(sp);float hh=hsh(ci.xy+ci.z*17.3);if(hh>.972&&dir.y>.03){vec3 sc=normalize(ci+.5+(vec3(hsh(ci.yz+3.),hsh(ci.zx+5.),hsh(ci.xy+7.))-.5)*.6);float sz=(.45+.9*pow(fract(hh*77.),3.))*pxa*pxs;if(length(cross(dir,sc))<sz&&t>.6)return 0.;}   // stars: points of paper, a few bigger. fewer near the moon
      return t;}
    float t=.035+.11*skyA.w+(.3+.12*skyA.w)*pow(clamp(el/(1.25-.4*skyA.w),0.,1.),1.15);   // skyA.w 1 (the default since owner.md 49, "too much blinding highlights"): the day sky is a gradient: open and light at the horizon, closing to a mid tone overhead (look-judge-4: a flat mid-grey sky read as static); the far range a step darker than the low sky; the clouds stay the paper
    if(dir.y>.035){vec2 u=dir.xz/dir.y*.5;float c=vn(u*.42+3.)*.55+vn(u*1.1+9.)*.3+vn(u*2.9)*.15,cl=skyA.y;if(c>cl){float c2=vn((u+vec2(.5,.35))*.42+3.)*.55+vn((u+vec2(.5,.35))*1.1+9.)*.3+vn(u*2.9)*.15;return c2>cl+.045?.2+.1*skyA.w:.0;}}   // clouds: flat paper shapes, few and low, a tone of grain on the side away from the sun
    return t;}`,
  build(k) {
    const { T, num, TEAM, GR, DUSK, LAT, RAD, NIGHT, MOON, MOONI, scene, parts, layer, paintTex, sheetR, dr } = k;
    // ---- the earlier looks' sky, kept for comparison (#team, #…-dots): star strokes, a ring of painted horizon, a dotted moon, a dusk sky
    // the sky at night: one stroke per star, laid round the still point
    const pole = new T.Vector3(0, Math.sin(LAT), -Math.cos(LAT)), e1 = new T.Vector3(1, 0, 0), e2 = new T.Vector3().crossVectors(pole, e1).normalize();
    let sd = 9; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 36; i++) { const rho = (5 + rnd() * 60) * RAD, psi = rnd() * 6.283, tail = 60 * RAD, n = 28, pos = [], w0 = 1.6 + rnd() * 2.2;
      const dir = a => pole.clone().multiplyScalar(Math.cos(rho)).add(e2.clone().multiplyScalar(Math.cos(a) * Math.sin(rho))).add(e1.clone().multiplyScalar(Math.sin(a) * Math.sin(rho)));
      let ok = true; const P = []; for (let k = 0; k <= n; k++) { const d = dir(psi + tail * k / n); if (d.y < .05) { ok = false; break; } P.push(d.multiplyScalar(400)); } if (!ok) continue;
      for (let k = 0; k < n; k++) { const a = P[k], b = P[k + 1], side = new T.Vector3().crossVectors(a, b).normalize(), wa = w0 * Math.pow(Math.sin(Math.PI * Math.pow(k / n, .6)), 1.2) + .1, wb = w0 * Math.pow(Math.sin(Math.PI * Math.pow((k + 1) / n, .6)), 1.2) + .1; const q = [a.clone().addScaledVector(side, wa), a.clone().addScaledVector(side, -wa), b.clone().addScaledVector(side, wb), b.clone().addScaledVector(side, -wb)];[0, 1, 2, 2, 1, 3].forEach(j => pos.push(q[j].x, q[j].y, q[j].z)); }
      const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); const m = new T.Mesh(geo, new T.MeshBasicMaterial({ color: 0xffffff, side: T.DoubleSide })); m.visible = false; m.frustumCulled = false; scene.add(m); stars.push(m); }
    layer('rest');   // (the star strokes are put away with the rest; the far group below always shows)
    // the horizon, all the way round: low mesas and hills, each a few long dry strokes, dense along the top and letting go toward the ground. it goes with you, like the sky, so the world's edge can't show in it
    far = new T.Group(); scene.add(far); far.userData.layer = 'sky'; parts.far = far;   // the horizon is not redrawn yet, so it shows only behind #team; the moon, which is also in this group, always shows
    if (!NIGHT) { const W = 4096, Hc = 256, c = document.createElement('canvas'); c.width = W; c.height = Hc; const g = c.getContext('2d'), im = g.createImageData(W, Hc), P = new Float32Array(W);
      for (let x = 0; x < W; x++) P[x] = .09 + .035 * Math.sin(x / W * 6.283 * 3 + 1) + .025 * Math.sin(x / W * 6.283 * 11);
      const at = (hd, wdeg, ht, sldeg) => { const th = (hd + 180) / 360 * W, wd = wdeg / 360 * W, sl = sldeg / 360 * W; for (let x = 0; x < W; x++) { let d = Math.abs(x - th); d = Math.min(d, W - d); P[x] = Math.max(P[x], ht * Math.max(0, Math.min(1, (wd / 2 - d) / sl))); } };
      at(17, 25, .84, 1.6); at(-13, 7, .6, .8);                                            // a long mesa that stands up behind the station as you arrive, and a butte to the right of the sign
      for (let i = 0; i < 15; i++) { const th = dr() * W, wd = (5 + dr() * 24) / 360 * W, ht = i < 4 ? .5 + dr() * .4 : .14 + dr() * .2, sl = (.5 + dr() * 2) / 360 * W; for (let x = 0; x < W; x++) { let d = Math.abs(x - th); d = Math.min(d, W - d); P[x] = Math.max(P[x], ht * Math.max(0, Math.min(1, (wd / 2 - d) / sl))); } }
      for (let y = 0; y < Hc; y++) for (let x = 0; x < W; x++) { const h = 1 - (y + .5) / Hc; if (h < P[x]) { const rel = h / P[x]; if (sheetR(x / W * 7, y / Hc * .22 + .2) > .74 - .66 * Math.pow(rel, 1.6)) im.data[(y * W + x) * 4 + 3] = 255; } }
      g.putImageData(im, 0, 0); const t = paintTex(c); t.wrapS = T.RepeatWrapping;
      const m = new T.Mesh(new T.CylinderGeometry(600, 600, 95, 96, 1, true), new T.MeshBasicMaterial({ color: 0, map: t, transparent: true, depthWrite: false, side: T.BackSide })); m.position.y = 46.5; m.renderOrder = 2; m.visible = TEAM; far.add(m); }
    if (MOONI && !GR) { const N = 1024, Rm = N * .4, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); g.arc(N / 2, N / 2, Rm, 0, 7); g.fill(); let ms = 77; const mr = () => (ms = (ms * 16807) % 2147483647) / 2147483647;   // the moon: a paper disc, its seas a screen of dots, and round it two rows of even dots (his stippled flash sheet rings its oval the same way). the disc is 80% of the picture
      const sp = Rm * 2 / 40, ca = Math.cos(.5), sa = Math.sin(.5), seas = Array.from({ length: 9 }, () => [N / 2 + (mr() * .6 - .3) * 2 * Rm, N / 2 + (mr() * .55 - .32) * 2 * Rm, 2 * Rm * (.07 + .13 * mr())]);
      [[1.085, .3], [1.165, .17]].forEach(([rr, k], q) => { const n = Math.round(6.283 * Rm * 1.085 / sp); for (let i = 0; i < n; i++) { const a = (i + q * .5) / n * 6.283; g.beginPath(); g.arc(N / 2 + Math.cos(a) * Rm * rr, N / 2 + Math.sin(a) * Rm * rr, sp * k, 0, 7); g.fill(); } }); g.fillStyle = '#000';
      for (let i = -60; i < 60; i++) for (let j = -60; j < 60; j++) { const x = N / 2 + (i * ca - j * sa) * sp, y = N / 2 + (i * sa + j * ca) * sp, rr = Math.hypot(x - N / 2, y - N / 2) / Rm; if (rr > .95) continue; let t = .1 + .5 * Math.pow(rr, 6); seas.forEach(([sx, sy, sr]) => { t = Math.max(t, .62 * Math.max(0, Math.min(1, 1.6 - Math.hypot(x - sx, y - sy) / sr))); }); g.beginPath(); g.arc(x, y, sp * .62 * Math.sqrt(t), 0, 7); g.fill(); }
      const m = new T.Mesh(new T.CircleGeometry(900 * Math.tan(num('moonsize', 13) / 2 * RAD) / .8, 64), new T.MeshBasicMaterial({ map: paintTex(c), transparent: true, depthWrite: false })); m.position.copy(MOON).multiplyScalar(900); m.lookAt(0, 0, 0); m.renderOrder = 3; far.add(m); }
    // dusk: the sky is inked in from the top, in level strokes far bigger than any on the ground
    if (DUSK) { const W = 2048, Hc = 512, c = document.createElement('canvas'); c.width = W; c.height = Hc; const g = c.getContext('2d'), im = g.createImageData(W, Hc), down = num('skydown', 13);
      for (let y = 0; y < Hc; y++) { const el = (1 - (y + .5) / Hc) * 90, k = Math.max(0, Math.min(1, (el - down) / 24)), Tt = 1.02 - 1.12 * k * k * (3 - 2 * k); for (let x = 0; x < W; x++) if (sheetR(x / W * 3 + .2, y / Hc * .42) > Tt) im.data[(y * W + x) * 4 + 3] = 255; }
      g.putImageData(im, 0, 0); const m = new T.Mesh(new T.SphereGeometry(650, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), new T.MeshBasicMaterial({ color: 0, map: paintTex(c), transparent: true, depthWrite: false, side: T.BackSide })); m.rotation.y = 2.2; m.renderOrder = 1; far.add(m); }
  },
  frame(k, you) { far.position.set(you.eye.x, 0, you.eye.z);
    const nvis = k.NIGHT && k.TEAM ? Math.floor(you.adapt * stars.length) : 0; stars.forEach((s, i) => s.visible = i < nvis); },
};
