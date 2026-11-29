// ELEMENT 11 (part), SMALL THINGS ON THE LOT (elements.md 11): the bench under the east window. Earlier hand: only behind #team.
export default {
  name: 'bench',
  layer: 'rest',
  solid: k => k.TEAM ? [[1.8, 4.6, 14.8, k.FN]] : [],   // (solid behind #team even where it is put away, as before)
  solidWhenHidden: true,
  build(k) {
    const { Wk, box, thing, mark } = k;
    thing('bench', 3.2, 15.4, g => { box(2.2, .45, .1, 3.2, 15.4, .42, Wk, g); box(2.2, .08, .5, 3.2, 15.62, .52, Wk, g); box(.1, .4, .42, 2.3, 15.4, 0, Wk, g); box(.1, .4, .42, 4.1, 15.4, 0, Wk, g); mark(g, 3.2, 15.17, .52, 2.0, .04); mark(g, 2.26, 15.17, .2, .04, .4); });
  },
};
