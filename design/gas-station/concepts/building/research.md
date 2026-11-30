# Building riffs: sources and notes (team file)

For the team, not the owner. Backs `options.md` and `riff-1..4`. Drawn by `riffs.js` (same conventions, line weights and scale bar as `../interior/plans.js`); rendered at phone width by `render.js` (390 css px, 3x). Run: `node riffs.js && NODE_PATH=/opt/node-tools/node_modules node render.js`.

## What is his, what is ours

- **His (§52):** more glass; at least one bay; a ceiling with more character; the canopy connected; maybe an angled Googie triangle on the right ("Idk"). Earlier: Route 66 with Googie "in places" (§3); stucco over brick (§15); abandoned, power on (§16); Employee of the Month, Art Bell, plaque "Art" (§39).
- **From his pictures:** roof slab running out as canopy, stepped/ringed columns, glass office (Richfield, inspo 01; its name on the glass left off: his name goes on the sign only); long angled canopy, low building, ribbon windows (DKNG, inspo 30); sharply angled roofs with glass under them (the diner in inspo 12); black tile, porthole door (inspo 31); the lean and lift of Googie (inspo 12, 30, 03).
- **PROPOSED (ours):** every ceiling; every light position; the wing wall (1); the stems that grow (2); V-columns and the leaning glass end (3); the barrel roof, the fan window, the trusses, the leaning column (4); where Art hangs; rest-room positions; moving the canopy and pumps from the west end to the middle or the right in all four (the triangle on the right pulls them that way); the black tile and porthole door were put on riff 1 by a random draw (`shuf -i 1-4`), so the bar miniature shows up in one riff, not all four.

## Fit to the standing building (sketches/place/core/plan.js, elements/building.js, canopy.js)

- Footprint kept in all four: 20 x 8 m, front at n = 16, x -13..7. The aisle opening in the back wall (x 4.6..6.4) is kept in all four.
- Height: now 3.8 m. Riff 1 keeps it (the wing rises to about 8.7 m). Riff 2 runs 2.9 m at the bay end to 6.0 m at the glass end (walls rebuilt above 2.9 m at the east end). Riff 3 keeps 3.9 m at the bays and rises to about 6.5 m at the prow. Riff 4's bay roof rises to about 5.8 m at the crown; the office stays 3.8 m.
- The canopy now sits over the west end (x -11.6..-2.2), in front of the painted garage door, with the pumps at x -8.4 and -5.2. Every riff puts a real bay door there instead, so the canopy and pumps move: to the middle (1) or to the right (2–4). The canopy lamps (one working, one dead, one gone) carry over. `lights.md` would need its canopy entry moved.
- Bay door sizes: 3.2–3.6 m wide, 2.6–3.0 m high. Riff 2's low end only clears 2.6 m. That's low but plausible for the 1930s; check before building.

## Sources

- **Richfield, Coalinga CA (inspo 01):** built 1934 at Fifth and Glenn St., restored 2003, moved 2004, beside the R.C. Baker Memorial Museum (hmdb.org/m.asp?m=63890; roadsideamerica.com/tip/14658). "PROPRIETOR R.C. BAKER" on the glass names the museum's namesake, not a documented operator (search summaries). Richfield canopy supports have rings near the top, and the canopies have square corners (roadarch.com/gas/carich.html, via search summary). Those rings are the "stepped columns" in riff 1.
- **Phillips 66 "batwing" (riff 4):** Clarence Reinhardt, Phillips' in-house architect, tried V-shaped canopies from 1956 (Pier 66 Marina, Fort Lauderdale). The "New Look" station from about 1959–60 had "an upswept triangular canopy supported at its apex on a single steel pylon", inspired by Los Angeles drive-ins, and more than 3,000 were built by the late 1960s (scaroadside.substack.com "Vanishing Points: Phillips' Postwar New Look"; theroute-66.com/gull-wing-stations.html; nps.gov "forty four sixty six service station"). Sources differ on the date: 1956 or 1959–60. Riff 4's leaning column is our twist on the single pylon.
- **Folded roofs (riff 3):** Googie roadside buildings 1945 to early 1970s, gas stations and coffee shops among them. Johnie's Coffee Shop, Los Angeles (1956–57, Armet & Davis) has a folded, diamond-patterned roof. A Michigan example has a folded roof sweeping up into three steep glass-enclosed pitches. Googie's own roof was cellular steel deck; Henry's, Pomona, laminated timber (Wikipedia "Googie architecture"; michiganarchitecturalfoundation.org "Everyday Modern: Michigan's Googie"; pcad.lib.washington.edu/building/10176). No source reached on folded-plate construction details. The V-columns and the leaning glass end are ours.
- **Bowstring trusses (riff 4):** a tied arch, curved top chord and straight bottom tie (structuremag.org "Lessons from bowstring truss failures in Chicago"). Heavy-timber bowstrings were built from the 1920s to the early 1960s; one lattice-web design drawing is dated 1924 (Western Wood Structures, "An Update on Bowstring Truss Issues"). They're now often reused as shops and restaurants because of the visible trusses (vertexeng.com, historic building systems post 3). **No source tied them to gas-station bays specifically.** They were common on garages and auto showrooms, but that's general knowledge. Check before leaning on it.
- **Fluorescent grid ceiling (riff 1):** gridded fluorescent ceilings spread through 1950s offices. A recessed fluorescent grid with louvers is reported at the Rockefeller Guest House, 1949. Fully luminous ceilings were rare in the US until the Seagram Building, 1958 (architectmagazine.com "The Luminous Ceiling"; ACSA proceedings via search). **Fluorescent strips in 1950s canopy soffits: not sourced.** So riff 1 mixes a 1934 shell with a 1950s ceiling, as if it was refitted later. That fits "an amalgamation", but say so if asked.
- **How reached:** web-search summaries only. No page was opened directly. Before building, open the pages above to check them.

## Light (for systems and lights.md)

- 1: many tubes. All on, they give faint shadows every way; one left on gives one soft shadow. The concept turns on a readable shadow, so a single working tube may be the useful state.
- 2: bulbs under shades at one height (2.6 m): an even row of hard pools.
- 3: bare bulbs at different heights under the folds; each roof face takes a different tone. This suits the two-value grain best.
- 4: reflectors on chains at 2.9 m: the hardest shadows of the four.

## Ideas cut from the owner's page

- The porthole door used as the rest-room door from outside (the "somewhere else" door from the interior thoughts).
- The wing wall in riff 1 lit along its edge with neon tube, tying it to the sign.
- In riff 2, the roof boards run straight out through the glass and on as the canopy underside, inside and out the same.
