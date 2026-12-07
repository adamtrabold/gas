// THE OBJECT VIEWER: one element alone on paper, in the real look and the real light, to turn and to come close to. #view-pump, #view-slab, #view-canopy;
// add -night. Which element, what else is put away and where the camera starts all come from that element's `view` (elements/*.js).
// It is made to sit in a small frame on a page, several to a page: it draws once and then only when touched. One finger across turns it (the thing turns
// with the finger); up and down is left to the page, so the page still scrolls; two fingers pinch closer and back, and tip it. A mouse drags to turn and
// tip; the wheel comes closer once you have clicked on it. No words in the frame. Owned with the core (see ../README.md).
import { num, VIEWER, VEL } from './routes.js';
import { R, EYE } from './stage.js';
import { you } from './controls.js';
import { step } from './frame.js';

// the viewer's camera goes round the thing. az: which side you are on (0: in front of it, south). el: how far above. r: how far off
const ORB = VIEWER && VEL.view.orbit, CV = R.domElement; let az = num('az', ORB ? ORB[6] : 0), el = num('el', ORB ? ORB[7] : 0), orr = num('r', ORB ? ORB[3] : 1), pend = false;
function orbit() { pend = false; el = Math.max(.02, Math.min(1.35, el)); orr = Math.max(ORB[4], Math.min(ORB[5], orr)); const ce = Math.cos(el); EYE.set(ORB[0] + orr * Math.sin(az) * ce, ORB[1] + orr * Math.sin(el), ORB[2] + orr * Math.cos(az) * ce); you.heading = az; you.pitch = -el; step(performance.now()); }
export function startViewer() { [document.documentElement, document.body, CV].forEach(e => { e.style.touchAction = 'pan-y'; }); const ask = () => { if (!pend) { pend = true; requestAnimationFrame(orbit); } }; let t0 = null, md = null, active = false;
  const pts = e => Array.from(e.touches, t => [t.clientX, t.clientY]), gap = t => Math.hypot(t[0][0] - t[1][0], t[0][1] - t[1][1]);
  CV.addEventListener('touchstart', e => { t0 = pts(e); if (t0.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false });
  CV.addEventListener('touchmove', e => { const t = pts(e); if (!t0 || t0.length !== t.length) { t0 = t; return; }
    if (t.length === 1) az -= (t[0][0] - t0[0][0]) * .009;                                            // across: the thing turns with the finger. up and down is the page's
    else { if (e.cancelable) e.preventDefault(); orr *= gap(t0) / Math.max(gap(t), 1); el += ((t[0][1] + t[1][1]) - (t0[0][1] + t0[1][1])) * .003; }   // two fingers: apart comes closer, together backs off; both up or down tips it
    t0 = t; ask(); }, { passive: false });
  ['touchend', 'touchcancel'].forEach(n => CV.addEventListener(n, e => { t0 = e.touches.length ? pts(e) : null; }));
  CV.addEventListener('mousedown', e => { md = [e.clientX, e.clientY]; active = true; e.preventDefault(); }); addEventListener('mouseup', () => { md = null; }); CV.addEventListener('mouseleave', () => { active = false; });
  addEventListener('mousemove', e => { if (!md) return; az -= (e.clientX - md[0]) * .009; el += (e.clientY - md[1]) * .006; md = [e.clientX, e.clientY]; ask(); });
  CV.addEventListener('wheel', e => { if (!active) return; e.preventDefault(); orr *= Math.exp(e.deltaY * .0015); ask(); }, { passive: false });
  addEventListener('resize', ask); window.turn = (a, e2, r2) => { az = a; el = e2 ?? el; orr = r2 ?? orr; orbit(); };
  const go = () => { if (!window.papersLoaded) return setTimeout(go, 50); orbit(); orbit(); document.title = 'done'; }; go(); }
