// Renders each sign SVG to PNG at phone width (iPhone 14 width, 3x), and a contact strip to look at.
const { chromium, devices } = require('playwright');
const fs = require('fs');
const DIR = '/home/user/gas/design/gas-station/concepts/sign/';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 14'] });
  const p = await ctx.newPage();
  for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.svg') && (!process.argv[2] || f.startsWith(process.argv[2])))) {
    const svg = fs.readFileSync(DIR + f, 'utf8');
    await p.setContent(`<html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#888"><div style="width:100vw">${svg.replace('width="600" height="1100"', 'style="width:100%;height:auto;display:block"')}</div></body></html>`);
    await p.waitForTimeout(150);
    await p.locator('svg').screenshot({ path: DIR + f.replace('.svg', '.png') });
  }
  await b.close();
  console.log('shot');
})();
