// ROUTES: what the address asks for. Read once, when the page loads (a change of the # reloads the page). Everything here is a plain value that the
// other modules take by name; nothing here draws.
//
// The words after the # are joined by dashes, in any order: a view (place, together, pump, slab), an hour (day, night), `view` with an element's
// name for the object viewer (#view-pump), `dots` and friends for the earlier looks, `debug` for the controls readout, `fps` for the frame-rate
// readout. The ?dials (num('name', default)) are read where they are used: search for num( to find them all.
//
// site/build.py reads three things out of THIS FILE for the project site: the VIEWS list, the hours in HOURH's list, and the "Views, by name" line
// just below. Keep their shapes.
import { ELEMENTS } from '../elements/index.js';
// Views, by name after the #: pump (alone), slab (slab, island, both pumps, open sun), together (with the canopy and a blank wall). With -day or -night.
// The other hands (brush, cut), the tall pump and "lit by the hour" are behind #team (#team-brush, #team-lot-cut-night ...).
export const Q = new URLSearchParams(location.search), num = (k, d) => Q.has(k) ? +Q.get(k) : d, STILL = Q.has('still');
// which hour and which look: names after the #, joined by a dash in any order (#night, #brush, #pen-dusk). with no hour, the visitor's own clock picks one of the three
export const HASH = location.hash.replace('#', '').toLowerCase().split(/[-+,]/), CLOCK = new Date().getHours() + new Date().getMinutes() / 60; addEventListener('hashchange', () => location.reload());
// shade: dots (the link) or, for comparison only, Sheet 2's lines and lamp-lit night: #team-lines-together, #team-lines-pump-night ... which is the owner's view, not the team's
export const GR0 = !HASH.includes('dots') && !Q.has('dots') && num('gr', 1) ? 1 : 0;
export const LINES = HASH.includes('lines') || Q.get('shade') === 'lines', TEAMH = HASH.includes('team') && !LINES, REV = HASH.includes('reversed') || HASH.includes('light') || Q.has('reversed'), TONE = HASH.includes('stipple') || Q.get('screen') === 'stipple' ? 'stipple' : 'halftone';
export const HOURH = HASH.find(h => ['day', 'night'].concat(TEAMH ? ['dusk'] : []).includes(h)), LOOKS = ['brush', 'cut', 'dot', 'paper'], LOOKH = HASH.find(h => LOOKS.includes(h));
export const MODE = Q.has('night') ? 'night' : Q.has('dusk') ? 'dusk' : Q.has('hour') || Q.has('day') ? 'day' : HOURH ? HOURH : !TEAMH || (CLOCK >= 6.5 && CLOCK < 17.75) ? 'day' : 'night', DUSK = MODE === 'dusk';   // dusk has not been redrawn: only by name, behind #team
export const TEAM = TEAMH || Q.has('study') || Q.has('team');
// THE OBJECT VIEWER: one element alone on paper, in the real look and the real light, to turn and to come close to. #view-pump, #view-slab (the slab and its island), #view-canopy; add -night (or -night-reversed).
// It is made to sit in a small frame on a page, several to a page: it draws once and then only when touched. One finger across turns it (the thing turns with the finger); up and down is left to the page, so the page still scrolls;
// two fingers pinch closer and back, and tip it. A mouse drags to turn and tip; the wheel comes closer once you have clicked on it. No words in the frame.
// (the elements that can be shown alone are the ones that declare `view`. a name with a dash in it is found by its words, the longest name first: #view-lamp-post)
export const VOBJS = ELEMENTS.filter(e => e.view).map(e => e.name), VOBJ = VOBJS.includes(Q.get('obj')) ? Q.get('obj') : HASH.includes('view') ? VOBJS.filter(o => o.split('-').every(w => HASH.includes(w))).sort((a, b) => b.split('-').length - a.split('-').length)[0] || null : null, VIEWER = !!VOBJ, VEL = ELEMENTS.find(e => e.name === VOBJ);   // VEL: the element the viewer is showing
export const TALL = TEAM && (HASH.includes('tall') || Q.has('tall')), OWN = !(TEAM && (HASH.includes('lit') || Q.has('lit'))),   // things keep their own drawing (as on the sheet) unless the link says lit: then the hour's light makes all of it
  PX = TALL ? -5.4 : -8.2;
// a view: where you stand [x, n, heading, pitch], and (for the owner's three) the hour and season it is shown in by day
export const STUDIES = { pump: [PX - 2.1, 9.2, -43, -2], slab: [-3.4, 5.2, 36, -9, 10.5, -21], place: [0, -21, 4, 3, 15.4, 4], together: [-6.8, 2.4, 0, 2, 13.5, 15], wall: [2.6, 11.2, -4, 1], ground: [-.8, 7.6, 74, -24], lot: [-2.5, 6.5, 42, 0] }, VIEWS = ['place', 'pump', 'slab', 'together'],
  STUDY = VIEWER ? VEL.view.study : STUDIES[Q.get('study')] ? Q.get('study') : VIEWS.includes(Q.get('view')) ? Q.get('view') : HASH.find(h => STUDIES[h] && (TEAM || VIEWS.includes(h))) || (TEAM ? undefined : 'place'), VIEW = VIEWS.includes(STUDY) ? STUDY : null, PLACE = VIEW === 'place', TOG = VIEW === 'together' || PLACE,   // the link shows the pump and nothing else. the rest of the place is not redrawn yet: it is behind #team (#team-lot, #team-wall, #team-ground, #team alone for the arrival)
  SV = STUDIES[STUDY] || [2.6, -21, 6, 9], SOLO = STUDY === 'pump' && num('solo', 1), NEAR = !TEAM && VIEW !== 'pump';
export const LOOKN = LOOKS.includes(Q.get('look')) ? Q.get('look') : (TEAM && LOOKH) || 'dot', LOOK = LOOKS.indexOf(LOOKN), PICK = LOOKN === 'dot' && OWN && !Q.has('nopick'), DOTS = PICK && !LINES, NN = DOTS && MODE === 'night' ? (REV && !GR0 ? 2 : 1) : 0, NSTIP = NN === 1 && TONE !== 'stipple' && num('nstip', 1) ? 1 : 0, STIP = TONE === 'stipple' || NSTIP, CANLIT = !!NN && (TEAM || TOG);   // DOTS: shade, your shadow and the dark are dots too. NN: the new night, with no lamp of yours: 1 darker by more dots, 2 reversed (paper dots on black)   // the owner's picks: dots for the thing, lines for the light
export const GR = DOTS && GR0 && !TEAM ? 1 : 0;   // GRAIN (owner.md 46): tone is carried by fine grain, not by dots or screens. the link. #…-dots brings back the dots he saw (…-dots-night is 'dark dots', …-dots-night-light 'light dots')
document.getElementById('looks').style.display = TEAM ? '' : 'none'; document.getElementById('views').style.display = TEAM ? 'none' : '';
document.querySelectorAll('#note a').forEach(a => { const h = a.dataset.hour, l = a.dataset.look, tg = a.dataset.t, vw = a.dataset.view; if (!TEAM) { const pre = (LINES ? 'team-lines-' : '') + (TONE === 'stipple' ? 'stipple-' : '') + (HASH.includes('screen') ? 'screen-' : '') + (HASH.includes('olddist') ? 'olddist-' : '') + (HASH.includes('notower') ? 'notower-' : '') + (HASH.includes('nolights') ? 'nolights-' : '') + (HASH.includes('flatclouds') ? 'flatclouds-' : '') + ((HASH.match(/depth[123]/) || [''])[0] && HASH.match(/depth[123]/)[0] + '-'), hr = MODE; if (a.dataset.rev && LINES) a.style.display = 'none'; a.href = '#' + pre + (vw || STUDY) + (vw ? (HOURH ? '-' + hr : '') : '-' + h); a.classList.toggle('on', vw ? vw === STUDY : h === hr); return; } if (a.dataset.rev) { a.style.display = 'none'; return; } if (vw) return; if (tg) { const on = { tall: TALL, lit: !OWN }, fl = k => (k === tg ? !on[k] : on[k]) ? k + '-' : ''; a.href = '#' + (TEAM ? 'team-' + (STUDY ? STUDY + '-' : '') : '') + fl('tall') + fl('lit') + LOOKN + (HOURH ? '-' + HOURH : ''); a.classList.toggle('on', on[tg]); return; } a.href = '#' + (TEAM ? 'team-' + (STUDY ? STUDY + '-' : '') : '') + (TALL ? 'tall-' : '') + (OWN ? '' : 'lit-') + (l || LOOKN) + (h || HOURH ? '-' + (h || HOURH) : ''); a.classList.toggle('on', h === MODE || l === LOOKN); }); if (STILL || VIEWER) document.getElementById('note').style.display = 'none';

// #fps (with any route, like the other words): a small frame-rate readout in the corner. core/fps.js
export const FPS = HASH.includes('fps') || Q.has('fps'); if (FPS) document.querySelectorAll('#note a[href]').forEach(a => { a.href += '-fps'; });   // (the foot links keep it on)
// is this element part of the view that is open? behind #team everything is, unless a pump is being shown alone
export const inView = e => (TEAM && !SOLO) || (e.shownIn || []).includes(STUDY);
