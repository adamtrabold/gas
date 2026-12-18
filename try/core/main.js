// THE PLACE, WALKED: the boot. Build the place, then draw: once for a still (?still), on touch for the object viewer (#view-...), every frame otherwise.
// Serve the `sketches/` folder over http (three.js is shared from ../ink-is-shadow/vendor). README.md says where everything is.
import { STILL, VIEWER } from './routes.js';
import { buildPlace } from './build.js';
import { stepDown } from './printer.js';
import { step } from './frame.js';
import './probes.js';
import { startViewer } from './viewer.js';
import { fpsBegin, fpsEnd } from './fps.js';
import { startTuning } from './tuning.js';
import { BENCH, benchTick } from './bench.js';

buildPlace();
startTuning();   // the panel of dials (core/tuning.js): settings he changed are put back before the first frame
if (VIEWER) startViewer();
else if (STILL) { const go = () => { if (!window.papersLoaded) return setTimeout(go, 50); step(performance.now()); step(performance.now()); document.title = 'done'; }; go(); }
else { let n = -90, t0 = 0, slow = 0; const loop = now => { requestAnimationFrame(loop); fpsBegin(); if (BENCH.on) { const t1 = performance.now(); step(now); benchTick(now, performance.now() - t1); } else step(now); fpsEnd(now); if (n === 0) t0 = now;
    if (++n === 40) { const ms = (now - t0) / 40; window.lastMs = ms; n = 0; slow = ms > 36 && !document.hidden ? slow + 1 : 0; if (slow >= 2 && stepDown()) { slow = 0; n = -20; } } }; requestAnimationFrame(loop); }   // if frames run over 36 ms the drawing steps down in density, once
