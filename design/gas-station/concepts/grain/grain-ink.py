# Ink of each plane, and how loud its grain is, for each grain choice. Run: python3 -I grain-ink.py <dir> now,finegrain,softgrain
# Ink: share of the print that is black, paper (236) to ink (20). Boxes on the 1170 x 1992 still; arrival and canopy boxes are concepts/night-values/nv-measure.py's.
# Loudness on the big planes: hf (contrast of the grain at speck size, std of picture minus its 6 px blur) and b8 (the 8-16 px band, where the eye is most sensitive).
import sys, os, importlib.util, numpy as np
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
def load(n):
  s = importlib.util.spec_from_file_location(n, os.path.join(here, n + '.py')); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
gm, gb = load('grain-measure'), load('grain-bands')
R = {
 'arrival-day': {'sky top': (100, 30, 1100, 250), 'sky low': (100, 700, 600, 800), 'cloud': (1030, 625, 1150, 655), 'far range': (0, 880, 200, 960),
  'wall, sunlit': (270, 990, 560, 1120), 'canopy shade': (650, 1030, 750, 1100), 'lot': (100, 1150, 240, 1190), 'road': (300, 1228, 1100, 1268), 'near ground': (300, 1500, 1100, 1900), 'angled roof': (950, 840, 1050, 900)},
 'arrival-night': {'sky top': (100, 30, 1100, 250), 'sky high (40 deg)': (100, 420, 600, 540), 'band, just over the ridge': (150, 845, 450, 868), 'low cloud in the band': (880, 760, 1060, 815),
  'far range': (150, 900, 450, 935), 'far desert floor': (110, 1080, 240, 1120), 'lot, unlit': (100, 1150, 240, 1190), 'lit pool under the canopy': (690, 1115, 900, 1140), 'road': (300, 1228, 1100, 1268),
  'near ground': (300, 1500, 1100, 1900), 'wall, moonlit': (270, 985, 430, 1035), 'wall, shaded': (470, 1070, 580, 1125), 'canopy fascia': (600, 945, 1040, 975)},
 'wall-day': {'sky': (0, 20, 1170, 200), 'fascia, lit': (0, 260, 1170, 330), 'glass': (100, 600, 800, 900), 'wall below glass, lit': (200, 1450, 1100, 1700), 'slab, sun': (600, 1820, 1170, 1980)},
 'feet-day': {'dirt': (100, 100, 1100, 1500), 'your shadow': (600, 1840, 1000, 1950)},
 'canopy-night': {'canopy underside': (0, 20, 1170, 230), 'band / low cloud': (0, 720, 400, 820), 'lit slab': (300, 1800, 1100, 1980), 'island kerb, lit': (420, 1720, 900, 1760),
  'pump body, lit': (380, 1150, 480, 1450), 'lot beyond the pool': (0, 1100, 330, 1250), 'road beyond': (650, 1050, 830, 1100)},
}
def ink(a, b): x0, y0, x1, y1 = b; return float(np.clip((236 - a[y0:y1, x0:x1]).mean() / 216, 0, 1))
d, ws = sys.argv[1], sys.argv[2].split(',')
for v, boxes in R.items():
  ims = {w: np.asarray(Image.open(f'{d}/grain-{w}-{v}.png').convert('L')).astype(float) for w in ws}
  print(f'\n{v}: ink % ' + ' / '.join(ws) + '   [hf, b8 per choice on planes over 80 px]')
  print(f'  {"whole":30s} ' + ' '.join(f'{ink(ims[w], (0, 0, 1170, 1992)) * 100:6.1f}' for w in ws))
  for k, b in boxes.items():
    s = f'  {k:30s} ' + ' '.join(f'{ink(ims[w], b) * 100:6.1f}' for w in ws)
    if min(b[2] - b[0], b[3] - b[1]) >= 80:
      s += '   ' + '  '.join(f'{gm.m(f"{d}/grain-{w}-{v}.png", b)["hf"]:.2f},{gb.bands(f"{d}/grain-{w}-{v}.png", b)["8-16"]:.3f}' for w in ws)
    print(s)
