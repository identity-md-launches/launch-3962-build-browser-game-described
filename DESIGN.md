# Moss: design

The implemented design of the game in `src/game`, and what was checked. Stage 2 of 3.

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

## Elevation & Depth

- Two small point lights, dark until evening: one over the moss for fireflies carried, one at the snail's door.
- One shadow-casting sun, a hemisphere light, a generated environment, and fog that thickens at dawn
  and in rain.
- Bloom is low (strength 0.22), followed by a light grade with darker corners. Quality Low skips both.
- HUD marks have no shadows, only the `SHADE` backing. The kit's panel supplies its own border and shadow.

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

Checked on 27 December 2026 for stage 2, against the final source and the export in `dist/`.

### Commands

| Command | Result |
| --- | --- |
| `npm ci` | Installed from the lockfile, no change to it |
| `npm run build` | Passes. Source check clean (26 files), then the Vite build |
| `npx tsc --noEmit` | No errors |
| `taste.mjs` on the export with drawing stubbed out | 14 of 16 checks pass; see findings |

Headless Chromium here has no GPU, so WebGL ran in software. Whole days were played by a script outside
the delivery, in a build of the same source that also reported where things were. It stepped the game
20 times a simulated second, pressed real keys, and drew only the frames it captured.

### What was exercised

- **Length.** 390 seconds played by the script, 390 with no input, and 390 on a machine held to 5
  frames a second. Progress never fell in the day it was watched. All ended as won, with health 1.
- **Aims.** A busy script met all five. So did one that did nothing for two thirds of the time. A day
  with no input met none, lost nothing and ended with its own summary.
- **Each link, one at a time.** Drip gives dew; Grow spends it; buds wait and open in rain; bees leave
  seeds; creeping close takes one up; planting damps the stone and moss closes in with nobody near; the
  snail shelters under a grown plant by itself; its trail grows moss; a firefly is carried and hung; a
  seed with no earth left becomes buds.
- **Answers.** Plant with no seed says why. Shelter raises and lowers the fronds, and the snail comes under.
- **Next day.** "Play again" starts from zero, with three of yesterday's plants up.
- **The export itself**, in real time with drawing stubbed out: touch play at 390 wide, a button for each
  of the four actions, pause holds the day, resume goes on without a jump, sound gives a signal.
- Quality Low with reduced motion, set from the Settings screen, for a whole day.
- No console errors. The kit logs one warning about a retired shadow type.

### Better Interface review

| Domain | Status | Notes |
| --- | --- | --- |
| Accessibility | Checked in part | Every sign has its own shape; reduced motion dims the pulse and holds signs still; all four actions work by key and touch. No screen reader, native zoom, controller or physical device this time |
| Layout | Checked | Viewports in the table above, seen in play; probe finds no overflow at 320, 390 or 1440 |
| Writing | Checked | Every new line read against what it does in play |
| Typography | Checked in part | Title screen by probe; in-play text by eye |
| Colors | Checked in part | Probe passes 4.5:1 on the title panel. In-play text sits over a moving scene and was not measured |
| UI | Checked in part | Default and focused states. Hover states were not looked at |

| Severity | Finding | Outcome |
| --- | --- | --- |
| High | The day ran long whenever frames were slow, because the kit shortens a slow frame's step | Fixed: the day follows the clock (`game.ts:397`) |
| Medium | The last picture of the day arc could stay behind the end screen | Fixed: the overlay is emptied for certain when play ends (`overlay.ts:26`) |
| Medium | Meters and counters were hard to read over bright moss | Fixed: quieter edges (`view.ts:84`) and a lighter accent (`index.ts:14`) |
| Medium | Lines about sun and rain waited behind older ones and arrived late | Fixed: they are said next (`game.ts:143`) |
| Medium | A busy player fills every pocket by midday, and later seeds had no use | Fixed: a seed now scatters as buds when there is no earth (`game.ts:510`), and seeds ripen more slowly |
| Low | Pockets of earth stood up from the wall like pots | Fixed: flatter and paler (`plants.ts:234`) |
| Low | Result values wrapped in a short view | Fixed: shorter values (`game.ts:310`) |
| Low | The kit's title panel has both a border and a shadow | Open: `src/platform/shell.css` is protected |
| Medium | No favicon, description, `og:title` or `og:image` | Open: see below |

### Limitations

- **Share tags.** `index.html` has only a title, which the kit sets to "Moss" at run time. The request
  asks for the other tags and also forbids editing any file outside `src/game`. The file was left alone.
- **README.** It already covers install, preview and rebuild. For the same reason it was not edited, so
  it still describes the template's sample game.
- **Frame rate was not measured.** That needs a real GPU. At High the frames looked at had 1.1 to 1.5
  million triangles and 130 to 180 draw calls; at Low about 0.8 million and 75 to 90. Game code took
  about 1.1 ms a frame here at the busiest hour.
- The scripts knew where everything was. No person has played this stage, so pace and difficulty are judged from them.
- Sound was checked for a signal, not by ear.

Status: complete for stage 2, except the share tags above.
