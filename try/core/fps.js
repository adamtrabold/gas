// THE FRAME-RATE READOUT. Off unless the address has the word fps in it, with any route, like the other words: #fps, #place-night-fps, #together-fps
// (or ?fps). A small readout in the top right corner, refreshed twice a second while you walk:
//   frames a second, and the milliseconds that is a frame (worst: the longest single frame in that half second)
//   draw calls and triangles for one frame (the shadow maps and the last pass included)
//   the density the picture is being drawn at, and its size in pixels (it steps down once, 3 to 2, if frames run over 36 ms)
// It is not shown in still frames (?still) or in the object viewer (#view-...), which draw only when touched. window.fps() gives the same numbers.
import { FPS, STILL, VIEWER } from './routes.js';
import { R } from './stage.js';
import { DPX } from './printer.js';

const ON = FPS && !STILL && !VIEWER; let el = null, n = 0, t0 = 0, lastT = 0, worst = 0, said = null;
if (ON) { el = document.createElement('div'); el.id = 'fps';
  el.style.cssText = 'position:fixed;right:8px;top:calc(8px + env(safe-area-inset-top,0px));font:11px/1.5 monospace;color:#d8d2c4;background:rgba(20,19,18,.7);padding:4px 7px;border-radius:3px;white-space:pre;text-align:right;pointer-events:none;z-index:5';
  el.textContent = 'fps …'; document.body.append(el); R.info.autoReset = false; }   // (autoReset off: one frame is several passes, and the count is wanted for all of them)
export function fpsBegin() { if (ON) R.info.reset(); }
export function fpsEnd(now) { if (!ON) return; if (!t0) { t0 = lastT = now; return; }
  worst = Math.max(worst, now - lastT); lastT = now; n++; if (now - t0 < 500) return;
  const fps = n * 1000 / (now - t0); said = { fps: +fps.toFixed(1), ms: +(1000 / fps).toFixed(1), worstMs: +worst.toFixed(1), calls: R.info.render.calls, triangles: R.info.render.triangles, drawnAt: +DPX.toFixed(3), canvas: [R.domElement.width, R.domElement.height] };
  el.textContent = `${fps.toFixed(0)} fps · ${said.ms.toFixed(1)} ms (worst ${worst.toFixed(0)})\n${said.calls} calls · ${Math.round(said.triangles / 1000)}k tris\n${said.drawnAt}× · ${said.canvas[0]}×${said.canvas[1]}`; n = 0; t0 = now; worst = 0; }
window.fps = () => said;
