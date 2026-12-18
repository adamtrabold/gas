// ELEMENT 11 (part), SMALL THINGS ON THE LOT (elements.md 11): the phone box, standing alone off the slab to the east. Earlier hand: only behind #team.
export default {
  name: 'phone-box',
  layer: 'rest',
  solid: k => k.VIEW === 'slab' ? [] : [[12, 6, .95]],
  build(k) {
    const { Wt, Wd, K, box, plane, thing, mark } = k;
    thing('phone', 12, 6, g => { box(.9, .9, 2.3, 12, 6, 0, Wd, g); plane(.6, 1.2, 12, 5.54, 1.5, K, g); box(1.05, 1.05, .1, 12, 6, 2.3, Wt, g); mark(g, 11.54, 5.54, 1.1, .05, 2.0); mark(g, 12.1, 5.54, 2.32, .8, .05); mark(g, 12.46, 5.54, .6, .05, 1.0); });
  },
};
