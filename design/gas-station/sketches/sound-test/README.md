# Sound test

A throwaway page for hearing a first ten of the place's sounds. One file, `index.html`. No libraries, no build step. Every sound is generated in the browser as `../../sound.md` describes ("For a test page"). Nobody has listened to them yet.

## Replacing a sound with a recording

Make a folder called `sounds` beside `index.html` and put the recording in it, named after its slot. The page then plays the file instead of the generated sound for that slot. The rest stay generated.

Accepted endings: `.m4a`, `.mp3`, `.wav`. If more than one is there, `.m4a` wins, then `.mp3`, then `.wav`.

| File name (plus ending) | What it is | Kind |
|---|---|---|
| `wind-open` | Wind | steady: loops |
| `crickets` | Crickets | steady: loops |
| `neon-buzz` | The sign's buzz | steady: loops |
| `neon-stutter` | One letter cutting out and catching | one-off |
| `arrow-relay` | The arrow's clicks, the whole pattern | steady: loops |
| `settle-gravel` | Scuff and step on gravel | one-off |
| `settle-concrete` | Scuff and step on concrete | one-off |
| `door-latch` | The door's latch | one-off |
| `door-hinge` | The door's hinge | one-off |
| `door-bell` | The small bell over the door | one-off |
| `cord-pull` | Two clicks of the chain | one-off |
| `tube-start` | The tube stuttering before it holds | one-off; the hum starts when it ends (3 s at most) |
| `tube-counter` | The tube's hum | steady: loops |
| `compressor` | The cooler | steady: loops. A file plays without the 15 s on / 10 s off cycle; put the cycle in the recording |
| `counter-bell` | The counter bell | one-off |
| `phone-ring` | The payphone ringing | loops until you touch the page |

Example: `sounds/counter-bell.m4a`.

Steady ones want ten to twenty seconds that loop without a bump. One-offs want to start at once and end clean. One channel, not stereo.

A recording of a hum keeps its own pitch: the "hums" buttons only retune the generated ones.

Several takes of one sound (`settle-gravel-1`, `-2`) are not read by this page.

## How the page finds them

After the first tap on "Sound on", the page asks for every name above with each ending (48 small requests to its own folder). Missing ones come back "not found"; the browser's console lists each as a 404. That is expected. Opened straight from disk (`file://`) it does not look, and plays the generated sounds.

## Links

- `index.html#night` starts at night.
- `index.html#debug` shows how many steady sounds are on, the output peak, and how many recordings were found.
