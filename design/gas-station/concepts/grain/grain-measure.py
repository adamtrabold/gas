# How loud a grain is, on a true-size crop. Run: python3 -I grain-measure.py <png> x0 y0 x1 y1 [lo hi]
# lo/hi: the paper and the ink grey (default the station's 236 and 20). Reports, in that range (0 paper .. 1 ink):
#  ink    mean ink of the crop
#  hf     contrast of the grain: std of (picture - its 6 px blur), as a share of paper-to-ink
#  bin    share of pixels within 12 % of pure paper or pure ink (how hard the threshold is)
#  speck  speck size in px: where the high-passed picture's autocorrelation falls to 1/2 (diameter)
#  mott   clumping: std of the picture blurred 4 px minus blurred 24 px (the 8-50 px band), share of range
import sys, numpy as np
from PIL import Image, ImageFilter
def m(path, box, lo=236., hi=20.):
  im = Image.open(path).convert('L').crop(box); a = (lo - np.asarray(im, float)) / (lo - hi)
  def bl(r): return (lo - np.asarray(Image.fromarray(np.uint8(np.clip(lo - a * (lo - hi), 0, 255))).filter(ImageFilter.GaussianBlur(r)), float)) / (lo - hi)
  h = a - bl(6); hf = h.std(); bn = ((a < .12) | (a > .88)).mean()
  f = np.fft.fft2(h - h.mean()); ac = np.real(np.fft.ifft2(f * np.conj(f))); ac /= ac[0, 0]
  r = np.r_[ac[0, :12]]; c = np.r_[ac[:12, 0]]; prof = (r + c) / 2; k = np.argmax(prof < .5); fr = k - 1 + (prof[k - 1] - .5) / (prof[k - 1] - prof[k])
  mott = (bl(4) - bl(24)).std()
  return dict(ink=a.mean(), hf=hf, bin=bn, speck=2 * fr, mott=mott)
if __name__ == '__main__':
  p = sys.argv[1]; box = tuple(map(int, sys.argv[2:6])); lh = list(map(float, sys.argv[6:8])) if len(sys.argv) > 7 else []
  d = m(p, box, *lh); print('  '.join(f'{k} {v:.3f}' for k, v in d.items()))
