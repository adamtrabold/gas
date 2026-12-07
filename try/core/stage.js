// THE STAGE: the renderer, the scene, the camera and where your eye is. Owned with the core (see ../README.md).
import * as T from './three.js';
import { num, VIEWER, SV } from './routes.js';

export const R = new T.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.outputColorSpace = T.LinearSRGBColorSpace; document.body.prepend(R.domElement);
export const scene = new T.Scene();
export const v = (x, n, u) => new T.Vector3(x, u, -n);                         // x east, n north, u up
export const cam = new T.PerspectiveCamera(68, 1, .1, 1500), FOV = () => num('fov', VIEWER ? (innerWidth > innerHeight * 1.4 ? 30 : 40) : innerWidth > innerHeight ? 46 : 68), EYE = v(num('x', SV[0]), num('n', SV[1]), num('h', 1.65));
