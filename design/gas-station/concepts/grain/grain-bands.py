# Where the grain's energy sits, by size. Run: python3 -I grain-bands.py <png> x0 y0 x1 y1 [lo hi]
# Radially averaged power of (ink - its 64 px blur), summed in bands of wavelength (px). Printed as the std each band carries, share of paper-to-ink.
# On an iPhone 14 (460 ppi) at 30 cm, 1 px is 0.0105 deg: 2-4 px is 24-48 cycles/deg (near the eye's limit), 8-32 px is 3-12 cycles/deg (where the eye is most sensitive).
import sys, numpy as np
from PIL import Image, ImageFilter
def bands(path, box, lo=236., hi=20.):
  im = Image.open(path).convert('L').crop(box); a = (lo - np.asarray(im, float)) / (lo - hi)
  b = (lo - np.asarray(im.filter(ImageFilter.GaussianBlur(64)), float)) / (lo - hi); h = a - b; h -= h.mean()
  H, W = h.shape; win = np.outer(np.hanning(H), np.hanning(W)); h = h * win / np.sqrt((win ** 2).mean())
  P = np.abs(np.fft.fft2(h)) ** 2 / (H * W) ** 2
  fy = np.fft.fftfreq(H)[:, None]; fx = np.fft.fftfreq(W)[None, :]; f = np.sqrt(fx ** 2 + fy ** 2); wl = 1 / np.maximum(f, 1e-9)
  out = {}
  for lo_, hi_ in [(2, 4), (4, 8), (8, 16), (16, 32), (32, 64)]: out[f'{lo_}-{hi_}'] = np.sqrt(P[(wl >= lo_) & (wl < hi_)].sum())
  return out
if __name__ == '__main__':
  p = sys.argv[1]; box = tuple(map(int, sys.argv[2:6])); lh = list(map(float, sys.argv[6:8])) if len(sys.argv) > 7 else []
  print('  '.join(f'{k}px {v:.3f}' for k, v in bands(p, box, *lh).items()))
