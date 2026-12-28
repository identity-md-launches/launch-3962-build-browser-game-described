# Moss: design

The implemented design of the game in `src/game`, and what was checked. Stage 3 of 3.

## Overview

Moss is a calm 3D game: one day as a patch of moss on an old stone wall, six and a half minutes from
dawn to dusk. The player creeps over the stone, follows dripping water, sets buds that open in the
rain, plants the seeds that bees leave, shelters a snail, and carries fireflies to its door. Nothing
opposes the player and the day always ends well.

The place carries the design. The wall fills most of the picture, moss is the brightest thing on it,
and the overlay is small and quiet. The platform kit draws the title, pause, settings, controls and
end screens and the in-play text; the game sets three theme colours and draws only the arc of the
day and the edge signs.

One unit is about the width of a hand. Everything on the wall lives in `(u, v)`: `u` runs along it
and `v` runs up the lower face, over the ledge, up the upper face and over the coping (`wall.ts`).

### Where things are

| File | What it holds |
| --- | --- |
| `index.ts` | The `GameDefinition`: title, copy, theme, action names |
| `game.ts` | The day: play, weather, the snail's needs, messages, score, end |
| `wall.ts` | The shape of the wall and lookups on it |
| `mossfield.ts` | Where the moss is, how deep, how damp; also the texture the wall is drawn from |
| `mossy.ts` | Stone, cushion and sprig rendering |
| `patch.ts`, `snail.ts`, `flowers.ts`, `springs.ts`, `finds.ts` | What lives and lies on the wall |
| `seeds.ts`, `plants.ts` | Ripe seeds and their flight; pockets of earth and the three plants that grow in them |
| `visitors.ts`, `fireflies.ts` | Wren, bees, butterflies, swallows and bats; the fireflies that can be carried |
| `aims.ts`, `guide.ts` | The five aims; what the objective says and the name of the hour |
| `garden.ts`, `sky.ts`, `air.ts` | Surroundings, the light of the day, rain, specks and soft glows |
| `view.ts` | Camera and post-processing |
| `overlay.ts`, `audio.ts` | HUD canvas drawing, all sound |
| `foliage.ts` | The material for everything thin that grows or flies, and how light comes through it |
| `textures.ts`, `noise.ts`, `seat.ts` | Painted surfaces, noise, setting things down on the wall |

### How things feed one another

| Do this | It gives | Which feeds |
| --- | --- | --- |
| Creep to a drip | Dew, a fern, damp stone that greens by itself | Grow |
| Grow | Moss in a wide ring, for dew | Everywhere flowers can stand |
| Bloom | Buds, which open in rain | Bees. More open flowers bring more of them, up to six |
| Take up the seed a bee leaves | A lit cup; the moss holds five | Plant |
| Plant in a pocket of earth | In about 45 seconds dry, less in rain: a wallflower (ledge), harebells (coping) or a strawberry (lower face) | Damp ground that moss closes over, a roof the snail uses by itself, a butterfly, more fireflies |
| Plant when every pocket is full | Up to nine buds where the seed falls | Flowers |
| Shelter the snail for three seconds | A content snail | A silver trail that moss grows along; it also leads the way to things left on the wall |
| Creep up to a firefly at dusk | It rides in the cups and lights the way | Taken to the snail's hollow, it hangs over the door |

### The five aims

Defined in `aims.ts` and always on the counters: 5 drips reached, 60 flowers open, 3 seeds planted, the
snail sheltered twice, 3 lights at its door. All are optional. Meeting one adds 250 to the score and
answers with sound, light and a line; missing one takes nothing away.

### A day

Times are parts of the 390-second day (`DAY`, `layDay` in `game.ts`). They shift a little from day to
day. The day follows the clock even when frames are slow, down to about two a second.

| Time | What happens |
| --- | --- |
| 0 | Dawn mist. A wren sings on the ledge. Three of the nine drips are running |
| to 0.18 | The lesson, by play: reach a drip, grow, wake the snail, set buds |
| about 0.18 to 0.29 | First shower. Buds open. Three more drips start as it ends |
| from about 0.29 | Rainbow, bees, the first seeds. Butterflies come as plants flower |
| 0.355 to about 0.45 | High sun. The snail draws in and wants shade |
| about 0.52 to 0.64 | Second shower. Plants grow at more than twice the speed. The last three drips |
| 0.5 to 0.9 | Swallows |
| about 0.72 to 0.79 | Light rain in low sun |
| 0.8 on | Fireflies: four, and up to seven more for what has been planted and has flowered |
| 0.85 | The snail heads for its hollow |
| 0.9 on | Bats, an owl, the first stars |
| 0.96 to 1 | The view draws back, to the snail's door if there is something to see there, then `kit.end({ won: true })` |

Saved between days: `days`, the number finished, which seeds the next one so drips, finds, showers and
flower colours differ; and `garden`, up to three plants, which come up again part grown.

## Colors

Theme colours, set in `index.ts` and read by `src/platform/shell.css` as custom properties:

| Token | Value | Job |
| --- | --- | --- |
| `--accent` | `#b9d25f` | Dot by the tagline, objective bar, meters, main touch button |
| `--ink` | `#f4f1e4` | In-play text |
| `--surface` | `#1c2414` | Base behind the kit's screens |

Overlay colours, in `overlay.ts`:

| Name | Value | Job |
| --- | --- | --- |
| `SHADE` | `rgba(17, 22, 14, 0.62)` | Disc or pill behind every sign |
| `INK` | `rgba(247, 243, 230, 0.96)` | Direction arrows |
| `WATER` | `rgba(190, 228, 250, 0.98)` | Drips and showers |
| day | `rgba(247, 222, 150, 0.95)`, sun `#ffd873` | The part of the day gone by |
| snail | `rgba(255, 205, 140, 0.98)` | Spiral sign |
| home | `rgba(206, 228, 140, 0.98)` | Hollow sign, and the leaves of the earth sign |
| seed | `rgba(255, 221, 138, 0.98)` | Tuft sign |
| earth | `rgba(222, 178, 138, 0.98)` | Ground line under the leaves |
| light | `rgba(232, 246, 130, 0.98)` | Firefly sign |

Each sign has its own shape as well as its own colour. The light of the day is eight keys in `KEYS`
(`sky.ts`). Stone colours are `STONES` (`wall.ts`). Moss runs from olive to emerald
(`buildSprigs` in `mossy.ts`), and the player is a lighter, yellower green (`patch.ts`).

Each action and event sends a ring of light through the moss in the colour of its kind (`pulse` in
`game.ts`): green for growth and shelter, blue for water, gold for seeds, finds and aims, brown for a
Plant that found no earth, silver for the snail, yellow-green for a firefly.

## Typography

The game draws no text of its own. All text goes through the kit:

- Screens: Rubik, embedded in `shell.css`. Title `clamp(34px, 5.4vw, 58px)` at 800, headings
  `clamp(26px, 3.4vw, 34px)` at 800, body 15px/1.5, buttons 15px at 500 or 600, labels 13px.
- In play: the system sans at 15px; counters 26px with tabular figures, 18px on a phone.

Copy is plain, in sentence case, and speaks to the player as "you". Objectives stay under about 40
characters. A message is one or two short sentences, and `say` in `game.ts` queues them so they never
overlap. Words for controls follow the device in use (`button` in `game.ts`).

## Layout

`overlay.ts` reads `kit.hud.layout()` every frame and holds no sizes of the kit's own.

- The day arc is 172 by 44 in the wide layout and 128 by 36 on phones. It sits in the top row when
  there is room beside the objective, and otherwise just under it.
- Signs keep 25px inside the free area and under the day arc. An off-screen target becomes a sign on
  the edge with an arrow. Two signs never overlap: the second steps along the edge.
- At most five signs show at once, in this order: snail, hollow, firefly, earth, seed, then up to two
  drips. The snail is marked when it is far off or wants shelter; its hollow from late afternoon until it
  is lined, and whenever fireflies are being carried; earth only while there is a seed to plant.
- The kit holds the read-outs. Meters: dew, seeds held, wall covered, and the hour by name with the day
  gone by. Counters: the five aims as `count/need`.
- The picture is darkened along its top and bottom during play so the read-outs hold over bright moss
  (`QUIET` in `view.ts`). It is part of the grade, or one sheet over the view at Low.
- In a tall view the camera stands further back (`Follow.place` in `view.ts`). On a wide title screen
  the subject sits to the right of the panel; on a phone it is centred.

| Layout | Viewports looked at |
| --- | --- |
| wide | 1280x720, 960x540 |
| upright | 390x844, 320x640 |
| short | 844x390, 800x450, 640x360 |

## Materials

One look runs through everything: rounded stone, narrow leaves, and light that comes through them.

- Every surface is painted once in `textures.ts` and shared (`shared`): stone, turf, bark, leaf mass, shell, and
  for thin things `blade`, `petal` and `down`. Each caller gets its own texture over the same picture, so it can
  repeat it as it likes without painting it again.
- Anything thin comes from `leafMaterial(kit, skin, look)` in `foliage.ts`: moss 0.78 rough, grass 0.7, ferns 0.62,
  wall flowers 0.55 to 0.66, wings 0.7, seeds 0.9. Pass its shader through `thin` so both sides light alike and
  sun from behind shows through. At Low the same picture is lit by a cheaper material.
- Stone and the cushion under the moss are read from three sides, with a second, finer layer of colour and relief.
- `skyReflections` (`sky.ts`) is `scene.environment`, so dew, shell, brass and wet stone reflect the same sky.
- Petals are round-ended: six triangles each on the wall flowers, five on the wallflower.

## Sound

All of it is made in `audio.ts` and goes through one soft compressor into `kit.audio.out`.

- **Bed, always on:** air, leaves, a slow pad. By day birds; by night crickets and an owl. The chords change from
  `CHORDS` to `LATE` at 0.8 of the day.
- **Music:** short phrases from `PHRASES`, slower in rain and evening and more frequent as the wall greens.
- **Weather:** hiss, patter and single drops on stone and leaf (`raindrop`); far thunder ahead of some showers
  (`thunder`); a rising phrase when the rain ends.
- **Events:** one sound for each action and event (`SoundName`), a note for every flower, a drop for every drip,
  louder nearby and placed left or right.

## Elevation & Depth

- Two small point lights, dark until evening: one over the moss for fireflies carried, one at the snail's door.
- One shadow-casting sun, a hemisphere light, a generated environment, and fog that thickens at dawn
  and in rain.
- From 0.8 of the day the sun swings low across the wall and then behind it. Evening and dusk have more fill and
  exposure (`KEYS` in `sky.ts`, `toneMappingExposure` in `game.ts`) so the moss still reads against the sky.
- Trees behind the meadow wear their leaves low; only the two great trees and the bushes cast shade.
- Bloom is low (strength 0.22), followed by a light grade with darker corners. Quality Low skips both.
- HUD marks have no shadows, only the `SHADE` backing. The kit's panel supplies its own border and shadow.

## Performance

- Moss sprigs are kept in no particular order, and lengths of wall far along from the player draw as few as a third
  of theirs (`sort` in `mossy.ts`). Bare lengths are not drawn.
- Shaders for rain, bees and dusk are made at the start (`warm` in `view.ts`) so nothing should stutter when it first appears.
- High drew 0.87 to 1.15 million triangles and 124 to 170 draw calls in the frames looked at; Low drew about
  0.47 million and 95 to 104.

## Shapes

Stones are rounded blocks with real gaps. Moss, flowers and ferns are built from narrow tapering
leaves. On the HUD: a pill for the day, 13px-radius discs for signs.

## Components

- **Sign** (`drawSign`, `overlay.ts`): kinds `water`, `snail`, `home`, `seed`, `soil`, `light`. `urgent` pulses it; with reduced
  motion it is drawn slightly larger and still.
- **Day arc** (`drawDay`, `overlay.ts`): time gone by, the sun, and a drop for each shower. A shower
  that has passed fades.
- **Seat** (`seat.ts`): stands any object on the wall at `(u, v)`, facing a heading. Use it for
  anything new that sits on the stone.
- **Shared** (`mossy.ts`): the uniforms for moss, wetness, wind and time that growing things read.
- **Pulse** (`pulse`, `game.ts`; `wave`, `mossy.ts`): the ring of light. Under half as bright with reduced motion.
- **Lamp** (`Air.lamp`, `air.ts`): a soft glow for one frame. Seeds and fireflies use it.
- **Cutting** (`plants.ts`): builds a plant from stems, leaves, flowers, bells and berries. Each piece
  has a birth time, so one number from 0 to 1 grows the whole plant, shadow included.
- **Actions**: Grow (primary) spreads a surge and spends dew. Bloom (use) sets buds, or flowers in
  rain. Shelter (secondary, held) raises fronds over the snail. Plant (jump) sets a seed in earth, and
  says what is missing when it cannot.

## Do's and Don'ts

- Put new things on the wall with `Wall.at` and `seat`, and let `MossField` decide where moss is.
- Give a new HUD sign a shape of its own, and place it from `kit.hud.layout()`.
- Keep every message kind. Nothing is lost, failed or timed out in this game.
- Keep the player the brightest green in view.
- Do not add a flat, unlit surface unless it is light, water or an effect.

## Validation

Checked on 28 December 2026 for stage 3. Commands, whole days and the design probe ran on the final source or its
export. Five pictures came from the final source: the title, sunlit moss with bees, and play with the full
display at 1280x720, 390x844 and 844x390. The rest came from builds made while finishing.

### Commands

| Command | Result |
| --- | --- |
| `npm ci` | Installed from the lockfile, no change to it |
| `npm run build` | Passes. Source check clean (27 files), then the Vite build |
| `npx tsc --noEmit` | No errors |
| `taste.mjs` on the export, drawing stubbed out | 14 of 16 checks pass; the two that fail are in the findings |

Headless Chromium here has no GPU, so WebGL ran in software. A script outside the delivery played whole days with
real key, touch and controller events in a build of the same source that also reported where things were, stepping
the game 20 times a second and leaving the drawing out. Separate runs drew single frames to look at.

### What was exercised

| Input | View | Result of a whole day |
| --- | --- | --- |
| Keyboard | 1280x720 | Won, 5 of 5 aims, no errors |
| Touch | 390x844 | Won, 5 of 5 aims, no errors |
| Controller (simulated) | 844x390 | Won, 5 of 5 aims, no errors |

The keyboard day was on the final source; the touch and controller days came before the last changes to light, leaf
colour, distant trees and one end-screen heading.

- **Overlay.** Every 100 to 150 steps of those days, the overlay's pixels were read inside each of the kit's pieces and
  along the edges of the view. None were found, no kit pieces overlapped, and none left the view.
- **Frames looked at.** Title, dawn, rain, after rain, noon, coping, evening, dusk and the closing view at High; two at Low.
- **The export itself**, in real time at 390 wide: title, Controls, Play, all four action buttons, pause and resume. It
  asked for its own three files and nothing else.
- **Sound**, metered from the real audio graph: never silent in any state. Peaks 0.09 to 0.24 in play, 0.41 with forty
  flowers opening in one moment.

### Better Interface review

| Domain | Status | Notes |
| --- | --- | --- |
| Accessibility | Checked in part | Every sign has its own shape; reduced motion dims the pulse and holds signs still; all actions work by key, touch and controller. No screen reader, native zoom or physical device |
| Layout | Checked | Three layouts above; probe finds no overflow at 320, 390 or 1440 |
| Writing | Checked | Lines read in the order a whole day says them |
| Typography | Checked in part | Screens by probe; in-play text by eye |
| Colors | Checked in part | Probe passes contrast on the title panel. In-play text over the moving scene was not measured |
| UI | Checked in part | Default and focused states. Hover states were not looked at |

| Severity | Finding | Outcome |
| --- | --- | --- |
| High | Evening and dusk were so dark that the moss was hard to read | Fixed: `sky.ts:19`, `game.ts:269` |
| Medium | Setup painted the same stone and leaves several times over, which delayed the title | Fixed: `textures.ts:28` |
| Medium | Moss, grass, petals and wings had no texture or roughness of their own | Fixed: `foliage.ts` |
| Medium | The wren was a dark lump at dawn | Fixed: its own plumage colours, `visitors.ts:138` |
| Medium | Trees behind the wall were bare grey columns | Fixed: `garden.ts:277` |
| Low | Bald, smooth patches of cushion showed between sprigs | Reduced: lower cushion and finer grain, `mossy.ts` |
| Low | The heading for a day with every aim met wrapped on a short view and pushed the buttons down | Fixed: `game.ts:305` |
| Low | The kit's title panel has both a border and a shadow | Open: `src/platform/shell.css` is protected |
| Medium | No favicon, description, `og:title` or `og:image` | Open: see below |

### Limitations

- **Frame rate was not measured.** That needs a real GPU; the 30 frames a second target is unconfirmed.
- **Share tags.** `index.html` has only a title, which the kit sets to "Moss" at run time. The request asks for the
  other tags and also forbids editing any file outside `src/game`, so the file was left alone.
- **README.** It covers install, running and rebuilding, but has no command for previewing the export and still
  describes the template's sample game. It was not edited, for the same reason.
- No person has played this or listened to it. Pace is judged from scripts that knew where everything was, and sound from its levels.
- Low quality with reduced motion was looked at in two frames this stage, not played for a whole day.
- A day with no input was last run in stage 2; nothing in the rules of play has changed since.

Status: complete for stage 3, except the share tags above and an unmeasured frame rate.
