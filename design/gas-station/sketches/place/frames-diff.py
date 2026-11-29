#!/usr/bin/env python3
"""python3 frames-diff.py <before dir> <after dir>  ->  for each frame in both: how many pixels differ, and by how much.

The other half of frames.js. Exit status 0 only if every frame is the same, pixel for pixel. Needs Pillow."""
import os, sys
from PIL import Image, ImageChops

a, b = sys.argv[1], sys.argv[2]
names = sorted(f for f in os.listdir(a) if f.endswith(".png"))
bad = 0
for f in names:
    if not os.path.isfile(os.path.join(b, f)):
        print(f"{f:36} missing in {b}"); bad += 1; continue
    x, y = Image.open(os.path.join(a, f)).convert("RGB"), Image.open(os.path.join(b, f)).convert("RGB")
    if x.size != y.size:
        print(f"{f:36} sizes differ: {x.size} and {y.size}"); bad += 1; continue
    d = ImageChops.difference(x, y)
    if d.getbbox() is None:
        print(f"{f:36} identical  ({x.size[0]} x {x.size[1]})"); continue
    px = d.convert("L").point(lambda v: 255 if v else 0)
    n = px.histogram()[255]
    print(f"{f:36} DIFFERENT  {n} of {x.size[0] * x.size[1]} pixels ({100 * n / (x.size[0] * x.size[1]):.4f} %), largest step {max(m for _, m in d.getextrema())}, in box {d.getbbox()}")
    bad += 1
print("all identical" if not bad else f"{bad} frame(s) differ or are missing")
sys.exit(1 if bad else 0)
