// Renders each SVG here to PNG at iPhone 14 width (390 css px, 3x). Optional arg: name prefix.
const { chromium, devices } = require('playwright');
const fs = require('fs');
const DIR = __dirname + '/';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 14'] });
  const p = await ctx.newPage();
  for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.svg') && (!process.argv[2] || f.startsWith(process.argv[2])))) {
    const svg = fs.readFileSync(DIR + f, 'utf8').replace(/width="600" height="\d+"/, 'style="width:100%;height:auto;display:block"');
    await p.setContent(`<html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#888">${svg}</body></html>`);
    await p.waitForTimeout(200);
    await p.locator('svg').screenshot({ path: DIR + f.replace('.svg', '.png') });
  }
  await b.close();
  console.log('shot');
})();
