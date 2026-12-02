// ELEMENT 7 (part), SCRUB (elements.md 7). Still the earlier look's brush-drawn black tufts: about 80 round the lot and 22 in the slab's joints.
// Its places come from the old desert's one random stream (k.dr), which the far mesas (by day) and the old fence also draw from: change nothing about the order.
// (At night the mesas don't draw, so the scrub stood somewhere else: BACKLOG. Fixed: at night the 60 draws the mesas make by day are skipped first, so it stands where it does by day.)
// THE WIND (owner.md 53: "environmental natural movement from wind or whatever on the cactuses and brush"): every tuft bends downwind in the vertex stage, more at its tips.
// Gusts pass across the lot as bands moving with the wind, so neighbours move together and far ones don't; each tuft also flutters on its own. The wind's way is
// the clouds' (globalThis.GAS_WIND, set by elements/distance.js): one weather. ?wind=0 stills it; ?wind=2 doubles it. Nothing moves in a still.
const WT = { value: 0 }, WD = { value: [1, 0] }, WA = { value: 1 };
const SWAY = `uniform float wT,wA;uniform vec2 wD;
float wh(float x){return fract(sin(x*127.1)*43758.5453);}
float wn(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(wh(i),wh(i+1.),f);}
vec3 sway(vec3 p,float hgt,float sz){vec2 b=p.xz;float a=dot(b,wD),c=dot(b,vec2(-wD.y,wD.x));
  float g=.25+.75*pow(wn(a*.07-wT*.38+wn(c*.05)*2.),2.);                                       // a gust: a band of stronger wind moving downwind at about 5 m/s
  float fl=sin(wT*(5.5+1.5*wh(b.x+b.y*7.))+wh(b.y)*6.28)*.35;                                  // each tuft's own flutter
  float d=wA*.16*sz*hgt*hgt*(g*(1.+fl));return p+vec3(wD.x*d,-.25*d*d/max(sz,.1),wD.y*d);}`;
const swayed = (mat, far) => { mat.onBeforeCompile = sh => { Object.assign(sh.uniforms, { wT: WT, wD: WD, wA: WA });
  sh.vertexShader = (far ? 'varying float vFar;\n' : '') + SWAY + '\n' + sh.vertexShader.replace('#include <project_vertex>', 'vec4 mvPosition=instanceMatrix*vec4(transformed,1.);mvPosition.xyz=sway(mvPosition.xyz,position.y,length(instanceMatrix[0].xyz));mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;' + (far ? '\nvFar=distance((modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz,cameraPosition)-(38.+9.*fract(sin(dot(instanceMatrix[3].xz,vec2(12.9,78.2)))*43758.5));' : ''));
  if (far) sh.fragmentShader = 'varying float vFar;\n' + sh.fragmentShader.replace('void main() {', 'void main() {\nif(vFar>0.)discard;'); }; };
export default {
  name: 'scrub',
  layer: 'env',                          // (the tufts in the slab's joints are tagged 'slab' below, so they come and go with the slab)
  shownIn: ['place'],
  // THE DIALS (README.md, "Controls"): how hard the wind blows the brush (it is one number in the vertex stage)
  controls(k) { if (!k.PLACE) return []; return [{ group: 'wind', label: 'wind', order: 13, dials: [{ id: 'brush', label: 'how hard it moves the brush', min: 0, max: 4, step: .05, value: WA.value, format: v => v === 0 ? 'still' : 'x' + v.toFixed(2), set: v => { WA.value = v; } }] }]; },
  build(k) {
    const { T, GR, scene, v, paintTex, dr, NIGHT, num } = k; if (NIGHT) for (let i = 0; i < 60; i++) dr();   // the mesas' draws by day (sky.js), so the scrub stands in the same places day and night
    const W = globalThis.GAS_WIND; if (W) WD.value = [W.x, W.z]; WA.value = num('wind', 1);
    // scrub: sparse tufts on the open ground, each a few flicked strokes. small things are lost sooner than big ones (about 45 m), which also keeps them from showing where the world turns round
    { const tuft = () => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#000'; const n = 6 + Math.floor(dr() * 6);
        for (let i = 0; i < n; i++) { const a = (dr() - .5) * 2.3, len = 45 + dr() * 70, bend = (dr() - .5) * 40, w0 = 2.2 + dr() * 3.5, bx = 64 + (dr() - .5) * 26, L = [], Rr = [];
          for (let k = 0; k <= 10; k++) { const t = k / 10, x = bx + Math.sin(a) * len * t + Math.cos(a) * bend * t * t, y = 124 - Math.cos(a) * len * t, w = w0 * Math.pow(1 - t, 1.1) * (1 + .25 * Math.sin(t * 9 + i)) + .3; L.push([x - w * Math.cos(a), y - w * Math.sin(a)]); Rr.unshift([x + w * Math.cos(a), y + w * Math.sin(a)]); }
          g.beginPath(); L.concat(Rr).forEach((q, k) => k ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.fill(); }
        for (let i = 0; i < 3; i++) g.fillRect(20 + dr() * 70, 121 + dr() * 4, 8 + dr() * 22, 1.5 + dr() * 2); return paintTex(c); };
      const geo = new T.PlaneGeometry(1, 1); geo.translate(0, .5, 0); const V = 4, per = 80, o = new T.Object3D();
      for (let k = 0; k < V; k++) { const mat = new T.MeshBasicMaterial({ color: 0, map: tuft(), alphaTest: .5, side: T.DoubleSide });
        swayed(mat, true);
        const im = new T.InstancedMesh(geo, mat, per * 2); im.frustumCulled = false; im.userData.layer = 'env'; im.castShadow = !!GR; let i = 0;
        while (i < per) { const r = 12 + dr() * 72, th = dr() * 6.283, x = Math.cos(th) * r, n = Math.sin(th) * r; if ((x > -18 && x < 16 && n > -3.4 && n < 29) || (n > -10.6 && n < -2.6) || Math.hypot(x - 2.6, n + 21) < 6) continue; const sz = .45 + dr() * dr() * 1.3, a = dr() * 3.14;
          for (let q = 0; q < 2; q++) { o.position.copy(v(x, n, -.02)); o.rotation.set(0, a + q * 1.5708, 0); o.scale.setScalar(sz); o.updateMatrix(); im.setMatrixAt(i * 2 + q, o.matrix); } i++; }
        scene.add(im); }
      // scrub in the slab's joints [Abandoned]: small tufts along the joint lines, more of them toward the slab's edges
      { const N = 22, jm = new T.MeshBasicMaterial({ color: 0, map: tuft(), alphaTest: .5, side: T.DoubleSide }); swayed(jm, false); const im = new T.InstancedMesh(geo, jm, N * 2); im.frustumCulled = false; im.userData.layer = 'slab'; let i = 0, guard = 0;
        while (i < N && guard++ < 4000) { const onX = dr() < .5, x = onX ? 3.2 * Math.round(-4 + dr() * 7) - .4 : -14.5 + dr() * 23, n = onX ? -1 + dr() * 16 : .2 + 4 * Math.floor(dr() * 4); if (Math.hypot((x + 3) / 12.5, (n - 7) / 9) < .35 + dr() * .75 || (Math.abs(x - k.IX) < (k.OLDB ? 3.4 : 2.4) && Math.abs(n - k.IN) < 1)) continue; const sz = .12 + dr() * .22, a = dr() * 3.14;
          for (let q = 0; q < 2; q++) { o.position.copy(v(x, n, 0)); o.rotation.set(0, a + q * 1.5708, 0); o.scale.setScalar(sz); o.updateMatrix(); im.setMatrixAt(i * 2 + q, o.matrix); } i++; }
        scene.add(im); } }
  },
  frame(k) { WT.value = k.STILL ? k.num('ctime', 0) : performance.now() / 1000; },
};
