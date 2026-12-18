// ELEMENT 11 (part), SMALL THINGS ON THE LOT (elements.md 11): between the pumps, a rack of oil cans; a bucket and its squeegee. Earlier hand: only behind #team.
export default {
  name: 'oil-rack',
  layer: 'rest',                         // 'rest': not in any of the owner's views yet; shown behind #team
  build(k) {
    const { T, Wt, Wp, K, box, rod, IX, IN, PUMPS } = k;   // between the pumps, on the island (core/plan.js), wherever it stands
    const canG = new T.CylinderGeometry(.05, .05, .15, 14);
    { box(.5, .34, .78, IX, IN, .14, Wt); box(.56, .4, .03, IX, IN, .92, Wt); for (let k = 0; k < 4; k++) { const c = rod(.05, .05, .15, IX - .18 + k * .12, IN, .95, Wp); c.geometry = canG; } rod(.17, .14, .34, PUMPS[1] + .9, IN - .2, .14, Wp); rod(.012, .012, .7, PUMPS[1] + .98, IN - .2, .3, K); }   // between the pumps: a rack of oil cans. a bucket and its squeegee
  },
};
