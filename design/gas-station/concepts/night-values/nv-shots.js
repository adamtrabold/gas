// Stills for the night values pass (owner.md 76), at true iPhone 14 density, each new (the default) and with `oldnight` (the picture before it).
// Run: node nv-shots.js [only-prefix] [outdir] [extra-query]   -> <outdir>/nv-<view>-<new|old>.png (outdir defaults to this folder)
// Each still is ?still (one frame, nothing moving) with the clouds fixed (?cseed=3). Software rendering is slow: about a minute each; two run at once.
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium, devices } = require('playwright');
const root = path.join(__dirname, '../../sketches'), outDir = process.argv[3] || __dirname, only = process.argv[2] && process.argv[2] !== 'all' ? process.argv[2] : null, extra = process.argv[4] || '';
// [view, the query after ?still&cseed=3, the hash]
const VIEWS = [
  ['arrival-night', '', 'place-night'],
  ['lot-night', '&x=17&n=13&head=33&pitch=8', 'place-night'],
  ['road-night', '&x=32&n=-6&head=80&pitch=2&h=1.6', 'place-night'],
  ['canopy-night', '&x=6&n=15&head=140&pitch=2', 'place-night'],
  ['arrival-day', '', 'place-day'],
  ['tower-night', '&tfire=1', 'place-night'],
];
const SHOTS = []; for (const [v, q, h] of VIEWS) for (const w of ['new', 'old']) SHOTS.push(['nv-' + v + '-' + w, '?still&cseed=3' + q + extra + '#' + h + (w === 'old' ? '-oldnight' : '')]);
const types = { '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.html': 'text/html', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0].split('#')[0]); fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); }).listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const todo = SHOTS.filter(([n]) => !only || n.startsWith(only) || n.includes(only));
  const run = async ([name, q]) => {
    const ctx = await b.newContext({ ...devices['iPhone 14'] }), p = await ctx.newPage(); const t0 = Date.now();
    p.on('pageerror', e => console.log('ERR', name, e.message)); p.on('console', m => { if (m.type() === 'error') console.log(name, m.text().slice(0, 400)); });
    await p.goto('http://localhost:' + srv.address().port + '/place/index.html' + q, { waitUntil: 'commit' });
    let ok = false; for (let i = 0; i < 380 && !ok; i++) { await p.waitForTimeout(500); ok = await p.evaluate(() => !!document.querySelector('canvas') && document.title === 'done').catch(() => false); }
    if (!ok) console.log('timeout', name);
    const st = await p.evaluate(() => window.cost ? window.cost() : null).catch(() => null);
    await p.screenshot({ path: path.join(outDir, name + '.png') }); console.log(name, ((Date.now() - t0) / 1000).toFixed(0) + 's', JSON.stringify(st)); await ctx.close(); };
  const q = todo.slice(); await Promise.all([0, 1].map(async () => { while (q.length) await run(q.shift()); }));
  await b.close(); srv.close();
});
