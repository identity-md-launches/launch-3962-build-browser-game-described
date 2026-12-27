# Moss: design

The implemented design of the game in `src/game`, and what was checked. Stage 1 of 3.

## Overview

Moss is a calm five-minute 3D game: one day as a patch of moss on an old stone wall. The player
creeps over the stone, follows dripping water, sets buds that open in the rain, and keeps a snail
company. Nothing opposes the player and the day always ends well.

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
| `garden.ts`, `sky.ts`, `air.ts` | Surroundings, the light of the day, rain and specks |
| `view.ts` | Camera and post-processing |
| `overlay.ts`, `audio.ts` | HUD canvas drawing, all sound |
| `textures.ts`, `noise.ts`, `seat.ts` | Painted surfaces, noise, setting things down on the wall |

### A day

Times are parts of the 300-second day (`DAY`, `layDay` in `game.ts`). They shift a little from day to day.

| Time | What happens |
| --- | --- |
| 0 | Dawn mist. Three of the nine drips are running |
| about 0.18 to 0.29 | First shower. Buds open. Three more drips start as it ends |
| 0.355 to about 0.45 | High sun. The snail draws in and wants shade |
| about 0.52 to 0.64 | Second shower, a rainbow, the last three drips |
| about 0.77 to 0.84 | Light rain in low sun |
| 0.86 | The snail heads for its hollow |
| 0.96 to 1 | The view draws back, stars come out, `kit.end({ won: true })` |

The number of days finished is saved under `days` and seeds the next one, so drips, finds, showers
and flower colours differ from day to day.

## Colors

Theme colours, set in `index.ts` and read by `src/platform/shell.css` as custom properties:

| Token | Value | Job |
| --- | --- | --- |
| `--accent` | `#7f9c3a` | Dot by the tagline, objective bar, dew meter, main touch button |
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
| home | `rgba(206, 228, 140, 0.98)` | Hollow sign |

Each sign has its own shape as well as its own colour. The light of the day is eight keys in `KEYS`
(`sky.ts`). Stone colours are `STONES` (`wall.ts`). Moss runs from olive to emerald
(`buildSprigs` in `mossy.ts`), and the player is a lighter, yellower green (`patch.ts`).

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
- At most two drips are marked at once, the nearest ones. The snail is marked when it is far off or
  wants shelter, and its hollow from late afternoon until it is lined.
- In a tall view the camera stands further back (`Follow.place` in `view.ts`). On a wide title screen
  the subject sits to the right of the panel; on a phone it is centred.

| Layout | Viewports looked at |
| --- | --- |
| wide | 1120x630, 960x540 |
| upright | 390x844, 320x640 |
| short | 844x390, 800x450, 640x360 |

## Elevation & Depth

- One shadow-casting sun, a hemisphere light, a generated environment, and fog that thickens at dawn
  and in rain.
- Bloom is low (strength 0.22), followed by a light grade with darker corners. Quality Low skips both.
- HUD marks have no shadows, only the `SHADE` backing. The kit's panel supplies its own border and shadow.

## Shapes

Stones are rounded blocks with real gaps. Moss, flowers and ferns are built from narrow tapering
leaves. On the HUD: a pill for the day, 13px-radius discs for signs.

## Components

- **Sign** (`drawSign`, `overlay.ts`): kinds `water`, `snail`, `home`. `urgent` pulses it; with reduced
  motion it is drawn slightly larger and still.
- **Day arc** (`drawDay`, `overlay.ts`): time gone by, the sun, and a drop for each shower. A shower
  that has passed fades.
- **Seat** (`seat.ts`): stands any object on the wall at `(u, v)`, facing a heading. Use it for
  anything new that sits on the stone.
- **Shared** (`mossy.ts`): the uniforms for moss, wetness, wind and time that growing things read.
- **Actions**: Grow (primary) spreads a surge and spends dew. Bloom (use) sets buds, or flowers in
  rain. Shelter (secondary, held) raises fronds over the snail.

## Do's and Don'ts

- Put new things on the wall with `Wall.at` and `seat`, and let `MossField` decide where moss is.
- Give a new HUD sign a shape of its own, and place it from `kit.hud.layout()`.
- Keep every message kind. Nothing is lost, failed or timed out in this game.
- Keep the player the brightest green in view.
- Do not add a flat, unlit surface unless it is light, water or an effect.

## Validation

Checked on 27 December 2026 against the final source, on the export in `dist/`, served from a subpath.

### Commands

| Command | Result |
| --- | --- |
| `npm ci` | Installed from the lockfile, no change to it |
| `npm run build` | Passes. Source check clean (20 files), then the Vite build |
| `npx tsc --noEmit` | No errors |
| `taste.mjs` on the page with drawing stubbed out | 14 of 16 checks pass; see findings |

Headless Chromium here has no GPU, so WebGL ran in software. To test whole days, a script outside the
delivery stepped the built game at 20 steps a simulated second and drew only the frames it captured.

### What was exercised

- A full day with no input: ends at progress 1 with "A good day for moss". Health stays 1.
- A full day played by a script: 92% of the wall covered, 394 flowers, 9 of 9 drips, 6 of 6 finds, the
  snail sheltered 5 times and put to bed. It used the real key events but a copy of the game that
  also reported where things were, and it ran before the last polish to result wording, dusk light
  and coping camera angle.
- Progress never fell during either day. "Play again" starts from zero.
- In real time with drawing stubbed out: Play from the keyboard, move, click to grow, pause (progress
  holds), resume, quit to title. Audio produced a signal. No console errors.
- Touch stick, drag to look and all three touch buttons, using synthetic pointer events.
- Controller stick, look, trigger and X, using a mocked controller.
- Reduced motion on at 320 wide, and Quality Low.

### Better Interface review

| Domain | Status | Notes |
| --- | --- | --- |
| Accessibility | Checked in part | Play is focused on load; Enter, P and Resume work; signs differ by shape; reduced motion holds the camera and signs still. No screen reader, native zoom or physical device |
| Layout | Checked | Seven viewports in the table above; probe finds no overflow at 320, 390 or 1440 |
| Writing | Checked | Every string read against what it does |
| Typography | Checked in part | Title screen by probe; in-play text by eye |
| Colors | Checked in part | Probe passes 4.5:1 on the title panel. In-play text sits over a moving scene and was not measured |
| UI | Checked in part | Default and focused states. Hover states were not looked at |

| Severity | Finding | Outcome |
| --- | --- | --- |
| High | Every drip and find was done 50 seconds into a scripted day | Fixed: drips start in three groups (`springs.ts:67`), growth and travel slowed. The same script now meets its last drip after two thirds of the day |
| Medium | Moss showed bald patches as it spread | Fixed: sprigs rise before the cushion (`mossy.ts:155`) |
| Medium | Stone texture smeared on steep edges | Fixed: three-sided mapping (`mossy.ts:12`) |
| Medium | Score kept rising behind the end screen | Fixed: score is frozen at dusk (`game.ts:191`) |
| Medium | The view from the coping hid the sky | Fixed: lower camera angle (`view.ts:63`) |
| Low | Result values wrapped in a short view | Fixed: shorter values (`game.ts:209`) |
| Low | The kit's title panel has both a border and a shadow | Open: `src/platform/shell.css` is protected |
| Medium | No favicon, description, `og:title` or `og:image` | Open: see below |

### Limitations

- **Share tags.** `index.html` has only a title, which the kit sets to "Moss" at run time. The request
  asks for the other tags and also forbids editing any file outside `src/game`. The file was left alone.
- **README.** It already covers install, preview and rebuild. For the same reason it was not edited, so
  it still describes the template's sample game.
- **Frame rate was not measured.** That needs a real GPU. At High a frame has about 1.1 million
  triangles and 130 draw calls; at Low about 0.6 million and 55. Game code took roughly 1 to 2 ms a frame here.
- Sound was checked for a signal, not by ear.

Status: complete for stage 1, except the share tags above.
