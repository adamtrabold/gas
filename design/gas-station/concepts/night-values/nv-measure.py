# Ink of each plane in the night-values stills (owner.md 76). Ink = share of the print that is black, from the paper (236) to the ink (20) grey.
# Run: python3 nv-measure.py <dir> [new|old] [--draw]   (reads <dir>/nv-<view>-<w>.png; --draw writes nv-<view>-<w>-rects.png to check where each box sits)
import sys, numpy as np
from PIL import Image, ImageDraw
R = {   # boxes on the 1170 x 1992 still (x0, y0, x1, y1), chosen by eye on each view and checked with --draw
 'arrival-night': {
  'sky top': (100, 30, 1100, 250), 'sky high (40 deg)': (100, 420, 600, 540), 'band, just over the ridge': (150, 845, 450, 868),
  'low cloud in the band': (880, 760, 1060, 815), 'high cloud': (1065, 628, 1150, 652),
  'far range': (150, 900, 450, 935), 'near range': (110, 960, 240, 1050), 'far desert floor': (110, 1080, 240, 1120),
  'lot, unlit': (100, 1150, 240, 1190), 'lit pool under the canopy': (690, 1115, 900, 1140), 'road': (300, 1228, 1100, 1268),
  'near ground': (300, 1500, 1100, 1900), 'wall, moonlit': (270, 985, 430, 1035), 'wall, shaded': (470, 1070, 580, 1125),
  'canopy fascia (moonlit)': (600, 945, 1040, 975), 'canopy underside': (640, 990, 960, 1005), 'brush': (300, 1395, 330, 1440),
  'tower (lattice + sky)': (712, 650, 768, 760), 'sky beside the tower': (800, 650, 880, 700),
 },
 'lot-night': {
  'sky top': (650, 20, 1150, 300), 'sky high': (800, 450, 1150, 650), 'band, over the ridge': (900, 930, 1150, 990),
  'range': (900, 1060, 1150, 1150), 'far desert floor': (880, 1200, 1150, 1230), 'near ground': (100, 1500, 1000, 1950),
  'wall, moonlit': (20, 1000, 300, 1350), 'angled roof face': (100, 450, 380, 750), 'tower hut, moonlit face': (745, 1170, 800, 1320),
  'tower (lattice + sky)': (460, 600, 700, 900), 'sky beside the tower': (760, 600, 1000, 800),
 },
 'road-night': {
  'sky top': (100, 20, 1100, 300), 'band': (100, 700, 900, 800), 'low cloud (lit)': (300, 470, 800, 540),
  'range (dark)': (500, 870, 900, 1000), 'road': (200, 1600, 700, 1900), 'shoulder/near ground': (900, 1250, 1170, 1450),
  'canopy fascia': (955, 930, 1160, 960),
 },
 'canopy-night': {
  'canopy underside': (0, 20, 1170, 230), 'sky near the moon (glow)': (700, 380, 1100, 480), 'band / low cloud': (0, 720, 400, 820),
  'lit slab': (300, 1800, 1100, 1980), 'island kerb, lit': (420, 1720, 900, 1760), 'pump body, lit': (380, 1150, 480, 1450),
  'lot beyond the pool': (0, 1100, 330, 1250), 'road beyond': (650, 1050, 830, 1100),
 },
 'arrival-day': {
  'sky top': (100, 30, 1100, 250), 'sky low': (100, 700, 600, 800), 'cloud': (1030, 625, 1150, 655), 'far range': (0, 880, 200, 960),
  'wall, sunlit': (270, 990, 560, 1120), 'canopy shade': (650, 1030, 750, 1100), 'lot': (100, 1150, 240, 1190), 'road': (300, 1228, 1100, 1268),
  'near ground': (300, 1500, 1100, 1900), 'angled roof': (950, 840, 1050, 900),
 },
}
R['tower-night'] = R['arrival-night']
def ink(a, b): x0, y0, x1, y1 = b; s = a[y0:y1, x0:x1]; return float(np.clip((236 - s).mean() / 216, 0, 1))
d, w = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else 'new')
for v, boxes in R.items():
  try: im = Image.open(f'{d}/nv-{v}-{w}.png').convert('L')
  except FileNotFoundError: continue
  a = np.asarray(im).astype(float); print(f'\n{v} ({w}): whole {ink(a, (0, 0, a.shape[1], a.shape[0])) * 100:.1f}')
  for k, b in boxes.items(): print(f'  {k:32s} {ink(a, b) * 100:5.1f}')
  if '--draw' in sys.argv:
    c = im.convert('RGB'); g = ImageDraw.Draw(c)
    for k, b in boxes.items(): g.rectangle(b, outline=(255, 0, 0), width=3); g.text((b[0] + 4, b[1] + 2), k, fill=(255, 60, 60))
    c.save(f'{d}/nv-{v}-{w}-rects.png')
