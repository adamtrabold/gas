# Globes: research

## What the photos show (inspo/41, 42, 43)

- **The globe:** frosted cream glass, about 40 to 50 cm across (judged against the pylon and post; built at 45 cm). It sits low in a small cup on a short fitter, so the cup hides its bottom fifth.
- **The cage:** open, dark metal. Six ribs rise from the cup, follow the globe and flare out a little above its middle to a ring; a second ring at the middle. In 41 and 43, seen from further off, it reads as a dark armature round a pale ball. Built: six ribs, two rings, flaring by 12 %.
- **The pylon (41, 43):** square, stucco, with vertical flutes (grooves) on each face, a plain plinth, a dark stepped cap. It stands proud of the corner and rises about a quarter of the wall's height above the parapet. Built: 64 cm shaft, 86 cm plinth, two ribs a face, cap 82 and 68 cm, top at 5.4 m (roof edge 4.4 m).
- **The flagpole (41, 43):** pale metal, tapered, mounted on the wall beside the pylon on a triangular bracket at about two thirds of the wall's height, leaning out about 30° from upright, a ball on top, a rope down to a cleat lower on the wall. No flag. Built the same, leaning out over the bays and toward the road.
- **The post (42):** black round post, a wider foot, a collar of rings about three quarters up, a thinner neck, then the cup and the caged globe. Built at 3.75 m to the cup.
- **Style:** streamline moderne, the 1930s and 40s, the same years as the station's roof edge and ringed canopy posts. Caged globes on pylons and posts are a familiar streamline entrance detail (from memory, not checked against a source); the cage is there to protect the glass.

## How such a lamp lights, really

- An open-bottom frosted globe with an incandescent bulb of 100 to 200 W spreads light roughly evenly in all directions; the glass is the bright thing, a soft disc, not a point. At night, from across a road, it reads as a bright ball with a halo. Its light falls off with the square of distance: a few metres below it, on a pale wall, it would be clearly brighter than moonlight.
- Globes like this were usually on a time switch or a photocell, so "power still on" means they would come on at dusk unattended. That fits Left on.
- Incandescent bulbs last about 1,000 to 2,000 hours, so on an unattended building they die one by one over months. One dead, one burning is the likelier sight than a matched pair. (The concept already accepts that something still burns.)
- Open-top or loosely fitted globes collect insects. A frosted globe with a dark band of dead moths in its bottom, seen through the glass, is common. Drawn as a darker cap of the globe, lit faintly from inside.

## Why no real light

- `concepts/fps/phone-3.txt`: the page now holds 60 frames a second on his iPhone at full sharpness. Every three.js light enters every shader program and is worked out at every pixel; adding one changes all programs (README, "Lights it owns"; CONTEXT §7). So the globes use only what is free: the globe drawn as light (the stock white, as the other bulbs) and the glow quad (core/glow.js), two draws each, at night only.
- The cost of this: no spill on the pylon or wall from its own globe. Named in options.md.

## Draw calls, measured

Arrival (`#place-day`, `#place-night`, `?still`, iPhone 14, software rendering), `window.cost()`: before 176 day / 245 night; corners 187 / 261; canopy 183 / 257; posts 183 / 255; none 176 / 245, and the pixels identical to before (also after switching a place on and back to none by a `tune` link). No new shadow-casting light (shadow lights 1 by day, 3 at night, as before).
