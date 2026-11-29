// ELEMENT 11 (part), SMALL THINGS ON THE LOT (elements.md 11): between the pumps, a rack of oil cans; a bucket and its squeegee. Earlier hand: only behind #team.
export default {
  name: 'oil-rack',
  layer: 'rest',                         // 'rest': not in any of the owner's views yet; shown behind #team
  build(k) {
    const { T, Wt, Wp, K, box, rod } = k;
    const canG = new T.CylinderGeometry(.05, .05, .15, 14);
    { box(.5, .34, .78, -6.8, 11.5, .14, Wt); box(.56, .4, .03, -6.8, 11.5, .92, Wt); for (let k = 0; k < 4; k++) { const c = rod(.05, .05, .15, -6.98 + k * .12, 11.5, .95, Wp); c.geometry = canG; } rod(.17, .14, .34, -4.5, 11.3, .14, Wp); rod(.012, .012, .7, -4.42, 11.3, .3, K); }   // between the pumps: a rack of oil cans. a bucket and its squeegee
  },
};
