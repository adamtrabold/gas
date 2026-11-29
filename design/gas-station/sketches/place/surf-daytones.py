#!/usr/bin/env python3
"""python3 surf-daytones.py <arrival-day still> ...  ->  the ink of each big surface in the arrival frame by day (the stand #place-day opens on, iPhone 14 at 3x).
The boxes were placed by eye on that frame: keep the stand, or move them. Ink is 1 at the black, 0 at the paper; reported in %."""
import sys
import numpy as np
from PIL import Image
BOX = {  # name: (x0, y0, x1, y1)
    'sky, top': (0, 100, 1170, 400), 'sky, middle': (0, 450, 1170, 600), 'sky, low (over the station)': (650, 890, 830, 950),
    'far ground (left, beyond the lot)': (0, 1080, 130, 1140), 'sunlit wall (west of the canopy shade)': (200, 1000, 320, 1100), 'sunlit wall (east of it)': (770, 1000, 840, 1100), 'wall in canopy shade': (600, 1000, 760, 1100),
    'slab in sun': (300, 1160, 1100, 1195), 'road': (0, 1215, 1170, 1270), 'open ground, near': (500, 1600, 1170, 1990), 'open ground, middle': (500, 1330, 1170, 1450)}
for f in sys.argv[1:]:
    a = np.asarray(Image.open(f).convert("L")).astype(float); ink = np.clip((236 - a) / 216, 0, 1)
    print(f.split('/')[-1]); [print(f"  {k:30} {100 * ink[y0:y1, x0:x1].mean():5.1f} %") for k, (x0, y0, x1, y1) in BOX.items()]
