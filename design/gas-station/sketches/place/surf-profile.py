#!/usr/bin/env python3
"""python3 surf-profile.py <still.png> [y0 y1] [band px]  ->  the ink, column by column (in bands), between rows y0 and y1.
For proving a crossing of the grain keeps its tone: a flat profile (within about 1 point) means no stripe. Ink is 1 at the black, 0 at the paper.
Also: python3 surf-profile.py <still.png> rows y0 y1 x0 x1 [band]  ->  the same, row by row (for a crossing that runs across the frame)."""
import sys
import numpy as np
from PIL import Image
a = np.asarray(Image.open(sys.argv[1]).convert("L")).astype(float)
ink = np.clip((236 - a) / 216, 0, 1)
if len(sys.argv) > 2 and sys.argv[2] == "rows":
    y0, y1, x0, x1 = map(int, sys.argv[3:7]); b = int(sys.argv[7]) if len(sys.argv) > 7 else 40
    v = [ink[y:y + b, x0:x1].mean() for y in range(y0, y1 - b + 1, b)]; lab = list(range(y0, y1 - b + 1, b))
else:
    y0, y1 = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (0, a.shape[0]); b = int(sys.argv[4]) if len(sys.argv) > 4 else 30
    v = [ink[y0:y1, x:x + b].mean() for x in range(0, a.shape[1] - b + 1, b)]; lab = list(range(0, a.shape[1] - b + 1, b))
v = np.array(v) * 100
print(" ".join(f"{l}:{x:.1f}" for l, x in zip(lab, v)))
print(f"min {v.min():.1f}  max {v.max():.1f}  spread {v.max() - v.min():.1f} points  (sd {v.std():.2f})")
