// Stills for the glass bay doors (owner.md 109). Same machinery as built-shots.js and wafer-shots.js.
// Run: node glass-doors-shots.js <prefix> [outdir] [only]   -> <outdir>/<prefix>-<view>.png. ROOT=<a copy of the repo> renders that copy (the before stills: HEAD's building.js); EXTRA=x=..&n=.. overrides where you stand
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium, devices } = require('playwright');
const root = process.env.ROOT || path.join(__dirname, '../../../..'), pre = process.argv[2] || 'glass-doors', outDir = process.argv[3] || __dirname, only = process.argv[4] || null;
// arrival (day, night); front left of the building; close, in front of the two bay doors. (glass-doors-inside-day: EXTRA='x=-8.6&n=21&head=180&pitch=5', the arrival-day view's name)
const SHOTS = [
  ['arrival-day', '?still#place-day'],
  ['arrival-night', '?still#place-night'],
  ['frontleft-day', '?still&x=-16&n=-10&head=-42&pitch=8#place-day'],
  ['close-day', '?still&x=-6.8&n=8&head=8&pitch=10#place-day'],
];
const types = { '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.html': 'text/html', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0].split('#')[0]); fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); }).listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const [name, q0] of SHOTS) { if (only && !name.startsWith(only)) continue; const q = process.env.EXTRA ? q0.replace('?still', '?still&' + process.env.EXTRA) : q0;
    const ctx = await b.newContext({ ...devices['iPhone 14'] }), p = await ctx.newPage(); const t0 = Date.now();
    p.on('pageerror', e => console.log('ERR', name, e.message)); p.on('console', m => { if (m.type() === 'error') console.log(name, m.text().slice(0, 400)); });
    await p.goto('http://localhost:' + srv.address().port + '/design/gas-station/sketches/place/index.html' + q, { waitUntil: 'commit' });
    let ok = false; for (let i = 0; i < 360 && !ok; i++) { await p.waitForTimeout(500); ok = await p.evaluate(() => !!document.querySelector('canvas') && document.title === 'done').catch(() => false); }
    if (!ok) console.log('timeout', name);
    await p.screenshot({ path: path.join(outDir, pre + '-' + name + '.png') }); console.log(name, ((Date.now() - t0) / 1000).toFixed(0) + 's'); await ctx.close(); }
  await b.close(); srv.close();
});
