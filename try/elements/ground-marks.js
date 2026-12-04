// ELEMENT 12, MARKS ON THE GROUND (elements.md 12): marked out, and in another hand (folded in from 04): dashed footprints and three circles on the ground. Earlier hand: only behind #team.
export default {
  name: 'ground-marks',
  layer: 'rest',
  build(k) {
    const { K, plane, label } = k;
    function dashes(pts, close) { for (let i = 0; i < pts.length - (close ? 0 : 1); i++) { const a = pts[i], b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nseg = Math.max(1, Math.round(L / .5)); for (let k = 0; k < nseg; k++) { const t0 = k / nseg, t1 = (k + .55) / nseg, m = plane(L * (t1 - t0), .09, a[0] + (b[0] - a[0]) * (t0 + t1) / 2, a[1] + (b[1] - a[1]) * (t0 + t1) / 2, .012, K); m.rotation.set(-Math.PI / 2, 0, Math.atan2(b[1] - a[1], b[0] - a[0])); } } }
    dashes([[5.6, 14.6], [6.9, 14.6], [6.9, 15.8], [5.6, 15.8]], true);
    { const m = plane(1.5, .5, 6.25, 14.1, .012, label('ice box', 1.5, .5, 'italic 150px "DejaVu Serif",serif', 'transparent')); m.rotation.x = -Math.PI / 2; }
    [[15.5, 9.5], [17.4, 11.6], [14.8, 12.2]].forEach(c => dashes(Array.from({ length: 14 }, (_, i) => [c[0] + Math.cos(i / 14 * 6.283) * .8, c[1] + Math.sin(i / 14 * 6.283) * .8]), true));
  },
};
