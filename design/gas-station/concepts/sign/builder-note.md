# For the builder, once he has picked a sign

Do not build until he has picked. This says how the picked one becomes an element. The contract is `sketches/place/README.md`, "The element contract".

**The file.** `sketches/place/elements/sign.js` already exists: the earlier hand's stand-in (seven boxes, an arrow, a starburst that has since been dropped), shown only behind `#team`. Replace its contents rather than adding a second sign file; keep `name: 'sign'` and its place in `elements/index.js`, so the registry order doesn't change. Give it `shownIn: ['place', 'together']` and a `view` so it gets `#view-sign` (write that hash in `concepts/look-notes.md`). Check with the builder who holds `core/` before relying on anything the kit lacks.

**Where it stands.** It is the origin of the plan: x 0, n 0, at the road, straight south of the door (`core/plan.js`; the front wall is at n 16). You arrive 21 m south of it, facing north. Its faces look south, at you, not up and down the road (kept on purpose, `elements.md` 5). `solid`: the pole, `[[0, 0, .3]]` for the pole option ("Name in boxes down a pole"); the slanted panel's base is a rectangle about `[-2.7, 2.9, -.4, .4]`; the big arrow's base about `[-1.6, 2.6, -.4, .4]`. Measurements for each are in `concepts/sign/draw.js` (metres, x east, u up; the drawings' n is 0). For the pole option: pole 12 m; seven boxes 0.92 m wide, 1.0 m tall, 1.07 m apart, tops from 11.5 m down, centred 0.72 m west of the pole, about 0.4 m deep; arrow channel 0.5 m wide, 0.62 m east, from 11.3 m down to 3.25 m, then in and down to a head at about 2 m; stone base 3 m by 0.7 m.

**How it is made.**
- Boxes, panel, arrow and pole are ordinary `inkMat` stuffs (steel, rust running from the bolts). The painted letters are matter on the box face: give the face its own stuff in this file (`materials: { signface: … }`) with the letter shape as a mask, pale paint on dark, faded. By day the name reads from this paint alone.
- The tubes are real thin geometry following the same letter paths (the paths are in `draw.js`, `GL`), two lines per letter, a few centimetres off the face. Unlit by day: grey glass. At night: flat white (`LIT`), so the printer leaves them bare paper.
- The bulbs: one instanced mesh; each bulb's lit/dead state from `k.rng`, about a third dead, the same every load.

**Its light is real light** (`lights.md`, "The station's own lights").
- **The arrow:** one PointLight that casts shadows, placed at the arrow's middle, `k.lamp(light, 18)`. Its strength follows the chase: three sets of bulbs in turn, then all together (the "flash" is the light's peak). This is the sign's one shadow-throwing light; with the canopy lamp that makes two of the phone's two or three.
- **The name:** a light that throws no shadow, low strength, reach about 4 m, at the box column (or one per two boxes if one reads too even). It lights the box faces, the pole, the ground round the foot. Each box face is also lifted by its own letter (an emissive term in `signface`, masked to a soft halo round the tube), which is what makes each letter a glow on its box at 21 m.
- **The stutter** (`elements.md` 5, the flicker rule): one letter at a time; never dark longer than a blink; none in the first few seconds after you arrive at night; none when the phone asks for less motion (`prefers-reduced-motion`, as `core/controls.js` reads it). It is a flutter, dimming and catching again, sometimes out for one beat, not a clean on/off. The name light dips a little with it. Time comes from the frame clock, not `Math.random()`; seed the pattern with `k.rng`.
- **Dusk:** the letters come on one a second.
- **Slanted panel on legs only:** the blank board is a second soft light, no shadows, reach about 5 m (it is PROPOSED and needs his yes).

**Checks before calling it done:** the name read at night from the arrival spot at true iPhone density (the list's first test for the sign); its shadow by day (seven blocks with gaps, the arrow's hook); the arrow's flash reaching the front wall weakly, not like lightning. Motion and the stutter's feel only his phone can confirm.
