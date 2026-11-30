// Stills of the chosen building as built into the walked station (sketches/place), at true iPhone 14 density.
// Run: node built-shots.js [only-prefix] [outdir]   -> <outdir>/built-<view>-<hour>.png (outdir defaults to this folder)
// Each still is ?still (one frame, nothing moving). Software rendering is slow: each takes about a minute.
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium, devices } = require('playwright');
const root = path.join(__dirname, '../../sketches'), outDir = process.argv[3] || __dirname, only = process.argv[2] && process.argv[2] !== 'all' ? process.argv[2] : null;
// [file name, the address after index.html]
const SHOTS = [
  ['built-arrival-day', '?still#place-day'],
  ['built-arrival-night', '?still#place-night'],
  ['built-end-day', '?still&x=30&n=14&head=80&pitch=6#place-day'],
  ['built-end-night', '?still&x=30&n=14&head=80&pitch=6#place-night'],
  ['built-road-day', '?still&x=15.5&n=1&head=40&pitch=8&h=1.6#place-day'],
  ['built-front-day', '?still&x=0&n=-6&head=-2&pitch=5#place-day'],
  ['built-behind-day', '?still&x=24&n=28.5&head=112&pitch=10#place-day'],
  ['built-oldbuilding-arrival-day', '?still#place-day-oldbuilding'],
  ['built-oldbuilding-arrival-night', '?still#place-night-oldbuilding'],
];
const types = { '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.html': 'text/html', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0].split('#')[0]); fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); }).listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const [name, q] of SHOTS) { if (only && !name.startsWith(only)) continue;
    const ctx = await b.newContext({ ...devices['iPhone 14'] }), p = await ctx.newPage(); const t0 = Date.now();
    p.on('pageerror', e => console.log('ERR', name, e.message)); p.on('console', m => { if (m.type() === 'error') console.log(name, m.text().slice(0, 400)); });
    await p.goto('http://localhost:' + srv.address().port + '/place/index.html' + q, { waitUntil: 'commit' });
    let ok = false; for (let i = 0; i < 360 && !ok; i++) { await p.waitForTimeout(500); ok = await p.evaluate(() => !!document.querySelector('canvas') && document.title === 'done').catch(() => false); }
    if (!ok) console.log('timeout', name);
    const st = await p.evaluate(() => window.cost ? window.cost() : null).catch(() => null);
    await p.screenshot({ path: path.join(outDir, name + '.png') }); console.log(name, ((Date.now() - t0) / 1000).toFixed(0) + 's', JSON.stringify(st)); await ctx.close(); }
  await b.close(); srv.close();
});
