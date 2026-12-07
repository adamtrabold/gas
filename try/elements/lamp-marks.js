// NOT AN ELEMENT OF THE PLACE: the marks your lamp left on the door and the station front in the earlier looks (the lamp is struck, elements.md 10). Only behind #team.
export default {
  name: 'lamp-marks',
  layer: 'rest',
  build(k) {
    const { BX0, FN, BH, thing, mark } = k;
    thing('door', 0, FN, g => { mark(g, -.62, FN - .03, 1.1, .05, 2.1); mark(g, 0, FN - .03, 2.27, 1.1, .05); });
    thing('station', -3, FN, g => { mark(g, -3, FN - .03, BH - .5, 12, .08); mark(g, BX0 + .1, FN - .03, 1.6, .06, 3.0); mark(g, 4, FN - .03, BH - .92, 5, .05); });
  },
};
