// The day itself: what the moss can do, what the weather and the snail do
// meanwhile, and what is said about it. The wall is in wall.ts, the moss on it
// in mossfield.ts and mossy.ts, the player in patch.ts, the snail in snail.ts.
import * as THREE from 'three';
import type { Game, InputState, Kit } from '../platform/kit/types';
import { Air } from './air';
import { createSound } from './audio';
import { Finds } from './finds';
import { Flowers } from './flowers';
import { buildGarden } from './garden';
import { buildSprigs, buildWallMesh, type Shared } from './mossy';
import { MossField } from './mossfield';
import { clamp, ease, makeRng, smooth } from './noise';
import { clearOverlay, drawOverlay, type Sign } from './overlay';
import { buildPatch } from './patch';
import { seat } from './seat';
import { buildSky, skyReflections, type Shower } from './sky';
import { Snail, type Need } from './snail';
import { Springs } from './springs';
import { buildPicture, Follow } from './view';
import { buildWall, HOME, landmarks, REACH, type WallPoint } from './wall';

/** Seconds from dawn to the first stars. */
const DAY = 300;
const SPEED = 1.1;
const MOSS_SPEED = 1.8;
const SURGE_COST = 0.34;
const SURGE_REACH = 1.55;
const SPRINGS = 9;
const AT_DAWN = 3;
const AFTER_RAIN = 3;
const FINDS = 6;
const SHELTER_SECONDS = 3;

interface Surge { u: number; v: number; reach: number; age: number }

export function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.12, 420);
  scene.environment = skyReflections(kit);

  const wall = buildWall();
  const field = new MossField();
  const shared: Shared = { field: { value: field.texture }, time: { value: 0 }, wet: { value: 0 }, wind: { value: 0.3 } };
  const sky = buildSky(kit, scene);
  const sprigs = buildSprigs(kit, wall, shared);
  scene.add(buildWallMesh(kit, wall, shared), sprigs.group, buildGarden(kit, wall, shared));
  const patch = buildPatch(kit, shared);
  const snail = new Snail(kit, wall);
  const flowers = new Flowers(wall, shared);
  const springs = new Springs(wall, shared);
  const finds = new Finds(kit, wall);
  const air = new Air(kit, wall);
  scene.add(patch.group, snail.group, flowers.mesh, springs.group, finds.group, air.group);
  const sound = createSound(kit);
  const follow = new Follow(camera, wall);
  const picture = buildPicture(kit, scene, camera);

  const here: WallPoint = { position: new THREE.Vector3(), normal: new THREE.Vector3() };
  const along = new THREE.Vector3();
  const upward = new THREE.Vector3();
  const want = new THREE.Vector3();
  const spot = new THREE.Vector3();
  const lift = new THREE.Vector3(0, 0.6, 0.6);
  const GREEN = new THREE.Color(0.62, 0.85, 0.25);
  const WATER = new THREE.Color(0.6, 0.85, 1);
  const PETAL = new THREE.Color(1, 0.86, 0.8);
  const GOLD = new THREE.Color(1, 0.82, 0.4);

  let u = 0;
  let v = 1.5;
  let du = 0;
  let dv = 0;
  let heading = Math.PI / 2;
  let clock = 0;
  let day = 0;
  let playing = false;
  let ended = false;
  let dew = 0.6;
  let wet = 0;
  let shelter = 0;
  let surgeGlow = 0;
  let surgeWait = 0;
  let bloomWait = 0;
  let palette = 0;
  let need: Need = null;
  let sheltered = 0;
  let spellDone = false;
  let bedMade = false;
  let creeping = 0;
  let title = 0;
  let days = 0;
  let final = 0;
  let showers: Shower[] = [];
  let heat = { from: 0.34, to: 0.46 };
  let random = makeRng(1);
  const surges: Surge[] = [];
  const signs: Sign[] = [];
  const told = new Set<string>();
  const lines: Array<{ text: string; seconds: number }> = [];
  let speaking = 0;
  let sorted = 0;
  let passed = 0;

  const say = (text: string, seconds = 5) => { if (lines.length < 3) lines.push({ text, seconds }); };
  const once = (id: string, text: string, seconds = 5) => { if (!told.has(id)) { told.add(id); say(text, seconds); } };
  const joined = (): number => springs.all.filter((s) => s.joined).length;
  const found = (): number => finds.all.filter((f) => f.found).length;
  const spread = (): number => Math.floor(field.share * 100);
  const score = (): number => Math.round(field.share * 3000) + flowers.opened * 8 + joined() * 150 + found() * 100 + sheltered * 200;
  const button = (input: InputState, name: string, key: string, pad: string): string => (input.device === 'touch' ? name : input.device === 'gamepad' ? pad : key);

  flowers.onOpen = (order, at) => {
    if (!playing) return;
    sound.bloom(order);
    air.puff(at, lift, 3, 0.35, PETAL);
  };
  springs.onDrip = (s) => {
    if (!playing) return;
    const x = spot.copy(s.at).applyMatrix4(camera.matrixWorldInverse).x;
    sound.drip(Math.hypot(s.u - u, s.v - v), clamp(x / 7, -0.9, 0.9));
  };

  /** Lay out a day: which seeps run, when it rains, what has been left on the wall. */
  const layDay = (seed: number) => {
    random = makeRng(seed * 7919 + 13);
    const shift = () => (random() - 0.5) * 0.04;
    const a = 0.18 + shift();
    const b = 0.52 + shift();
    const c = 0.77 + shift() * 0.4;
    showers = [{ from: a, to: a + 0.11, strength: 1 }, { from: b, to: b + 0.12, strength: 1 }, { from: c, to: c + 0.07, strength: 0.65 }];
    heat = { from: 0.355, to: b - 0.07 };
    field.clear();
    springs.lay(random, field, SPRINGS, AT_DAWN);
    finds.lay(random, FINDS);
    flowers.clear();
    air.clear();
    surges.length = 0;
    palette = Math.floor(random() * 6);
  };

  const bloomAround = (count: number, reach = 0.75): number => {
    let made = 0;
    for (let i = 0; i < count * 5 && made < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.42 + Math.random() * reach;
      const uu = clamp(u + Math.cos(a) * r, -REACH, REACH);
      const vv = clamp(v + Math.sin(a) * r, 0.6, landmarks.farEdge(uu) - 0.2);
      if (field.coverAt(uu, vv) > 0.4 && flowers.plant(uu, vv, palette)) made += 1;
    }
    return made;
  };

  /** Everything that moves whether or not anyone is playing. */
  const live = (dt: number, front: number, side: number) => {
    clock += dt;
    shared.time.value = clock;
    sky.update(dt, day, showers, follow.focus);
    wet += (Math.min(1, sky.rain * 1.3) - wet) * ease(sky.rain > wet ? 0.5 : 0.06, dt);
    shared.wet.value = wet;
    shared.wind.value = 0.22 + sky.cloud * 0.35 + 0.12 * Math.sin(clock * 0.21);
    field.update(dt, sky.rain);
    sorted -= dt;
    if (sorted <= 0) { sorted = 0.4; sprigs.sort(field); }
    flowers.update(dt, sky.rain, u, v);
    springs.update(dt, clock);
    finds.update(dt);
    picture.glow.value = smooth(0.72, 0.88, day) * (1 - smooth(0.93, 1, day)) + (1 - smooth(0, 0.12, day)) * 0.7;
    kit.renderer.toneMappingExposure = 1.02 + sky.night * 0.65;
    scene.environmentIntensity = 0.32 * (1 - sky.night * 0.6);
    surgeGlow = Math.max(0, surgeGlow - dt * 1.6);
    seat(patch.group, wall, u, v, heading, 0.08, ease(7, dt));
    patch.update(dt, { side, front, dew, shelter, surge: kit.reducedMotion ? surgeGlow * 0.4 : surgeGlow, time: clock });
    air.update(dt, follow.focus, u, sky.rain, 1 - sky.night, smooth(0.86, 0.95, day));
  };

  const chooseObjective = (): string => {
    const awake = snail.mood !== 'asleep';
    if (day > 0.955) return 'The stars are coming out';
    if (need === 'night' && awake && !spellDone) return bedMade ? 'The snail is going to bed' : 'Line the snail\'s hollow with moss';
    if (need === 'sun' && awake && !spellDone) return 'Shelter the snail from the sun';
    if (sky.rain > 0.3) return need === 'rain' && awake && !spellDone && flowers.opened > 11 ? 'Shelter the snail from the rain' : 'It is raining: bloom';
    if (joined() === 0) return 'Creep toward the dripping water';
    if (!awake) return 'Wake the snail on the ledge';
    if (springs.all.some((s) => s.running && !s.joined)) return `Follow the drips: ${joined()} of ${springs.all.length}`;
    if (joined() < springs.all.length && flowers.all.length - flowers.opened < 24) return 'Set buds, ready for the rain';
    return found() < finds.all.length ? 'Look for things left on the wall' : 'Green the last of the stone';
  };

  const finish = () => {
    final = score();
    ended = true;
    playing = false;
    sound.play('dusk');
    days += 1;
    kit.store.set('days', days);
    const abed = snail.mood === 'abed' || snail.mood === 'tucked';
    const blooms = flowers.opened;
    kit.end({
      won: true,
      title: abed ? 'Goodnight, snail' : blooms >= 40 ? 'The wall is in flower' : 'A good day for moss',
      reason: abed
        ? 'The snail is asleep, the stone is cool, and the wall is a little greener than it was at dawn.'
        : 'The sun is down, the stone is cool, and the wall is a little greener than it was at dawn.',
      results: [
        { label: 'Wall covered', value: `${spread()}%` },
        { label: 'Flowers opened', value: String(blooms) },
        { label: 'Drips reached', value: `${joined()}/${springs.all.length}` },
        { label: 'Snail sheltered', value: String(sheltered) },
        { label: 'Things found', value: `${found()}/${finds.all.length}` },
        { label: 'Days on the wall', value: String(days) },
      ],
    });
  };

  // The view behind the title: a corner of the wall that has had a good spring.
  const dress = () => {
    layDay(4);
    u = -4.6;
    v = landmarks.lowerTop(u) + 0.55;
    day = 0.13;
    for (let i = 0; i < 46; i += 1) {
      const uu = -4 + (random() - 0.5) * 12;
      field.grow(uu, clamp(landmarks.lowerTop(uu) + 0.7 + (random() - 0.6) * 4.6, 0.6, 9), 0.6 + random() * 1.5, 1, 0.5 + random() * 0.5);
    }
    field.grow(u, v, 3, 1, 1);
    for (let i = 0; i < 26; i += 1) bloomAround(3, 2.4);
    for (const s of springs.all) { s.joined = field.coverAt(s.u, s.v) > 0.5; s.age = 9; }
    for (const f of flowers.all) { f.opening = true; f.grown = 1; f.open = 1; }
    snail.reset(u + 1.35, v + 0.12);
    snail.mood = 'roaming';
    snail.out = 1;
    dew = 0.8;
    follow.reset();
    follow.place(u, v, 0, true, 1, 0, 0);
    seat(patch.group, wall, u, v, heading, 0.08);
  };
  dress();
  live(0.016, 0, 0);

  const game: Game = {
    scene,
    camera,
    start() {
      days = Math.max(0, Math.floor(Number(kit.store.get('days')) || 0));
      layDay(days + 1);
      u = 0.4;
      v = 1.5;
      du = 0;
      dv = 0;
      heading = Math.PI / 2;
      day = 0;
      dew = 0.6;
      wet = 0;
      shelter = 0;
      surgeGlow = 0;
      surgeWait = 0;
      bloomWait = 0;
      need = null;
      sheltered = 0;
      spellDone = false;
      bedMade = false;
      creeping = 0;
      speaking = 0;
      passed = 0;
      lines.length = 0;
      told.clear();
      ended = false;
      playing = true;
      field.grow(u, v, 1.5, 1, 0.5);
      snail.reset(4.4, landmarks.lowerTop(4.4) + 0.5);
      follow.reset();
      follow.place(u, v, 0, true, 1, 0, 0);
      seat(patch.group, wall, u, v, heading, 0.08);
      sound.play('dawn');
      sorted = 0;
      say(days === 0 ? 'You are a patch of moss. There is no hurry. Listen for dripping water.' : `Day ${days + 1} on the wall. The water has moved in the night. Listen for it.`, 6);
    },
    update(dt: number, input: InputState) {
      if (!playing) return;
      day = Math.min(1, day + dt / DAY);
      const closing = smooth(0.962, 0.997, day);

      // Look, then steer by what is on the screen: up is up the wall, or away over the coping.
      const moving = Math.hypot(input.move.x, input.move.y);
      follow.look(input.look.x, input.look.y, moving > 0.1, dt);
      wall.along(u, along);
      wall.up(u, v, upward);
      want.copy(follow.right).multiplyScalar(input.move.x).addScaledVector(follow.ahead, input.move.y);
      let wu = want.dot(along);
      let wv = want.dot(upward);
      const flat = Math.hypot(wu, wv);
      const tucking = input.held('secondary');
      shelter = tucking ? 1 : 0;
      if (flat > 0.001) {
        const own = clamp(field.coverAt(u + (wu / flat) * 0.7, v + (wv / flat) * 0.7), 0, 1);
        const pace = (SPEED + (MOSS_SPEED - SPEED) * own) * Math.min(1, moving) * (tucking ? 0.3 : 1) * (1 - closing);
        wu = (wu / flat) * pace;
        wv = (wv / flat) * pace;
      }
      du += (wu - du) * ease(6, dt);
      dv += (wv - dv) * ease(6, dt);
      const lastU = u;
      const lastV = v;
      u = clamp(u + du * dt, -REACH, REACH);
      v = clamp(v + dv * dt, 0.75, landmarks.farEdge(u) - 0.35);
      const speed = Math.hypot(u - lastU, v - lastV) / Math.max(dt, 0.001);
      creeping += (Math.min(1, speed / 1.8) - creeping) * ease(8, dt);
      if (speed > 0.25) {
        let turn = Math.atan2(dv, du) - heading;
        while (turn > Math.PI) turn -= Math.PI * 2;
        while (turn < -Math.PI) turn += Math.PI * 2;
        heading += turn * ease(5, dt);
      }

      // Growing: always, underneath; and in a surge when asked.
      field.grow(u, v, 0.95, dt * 2.2, dt * 0.3);
      dew = clamp(dew + dt * (0.012 + field.dampAt(u, v) * 0.13 + sky.rain * 0.05), 0, 1);
      surgeWait -= dt;
      if (input.pressed('primary') && surgeWait <= 0) {
        const full = dew >= SURGE_COST;
        surges.push({ u, v, reach: full ? SURGE_REACH : 0.8, age: 0 });
        dew = Math.max(0, dew - SURGE_COST);
        surgeGlow = full ? 1 : 0.5;
        surgeWait = 0.45;
        sound.play(full ? 'grow' : 'dry');
        wall.at(u, v, here);
        air.puff(here.position, here.normal, full ? 26 : 9, 1.1, GREEN);
        if (!full) once('dry', 'Low on dew. Drink where the stone is dark and wet.', 5);
      }
      for (let i = surges.length - 1; i >= 0; i -= 1) {
        const s = surges[i];
        s.age += dt;
        field.grow(s.u, s.v, 0.5 + s.reach * smooth(0, 0.9, s.age), dt * 5, dt * 0.9);
        if (s.age > 1.1) surges.splice(i, 1);
      }

      // Flowers.
      bloomWait -= dt;
      if (input.held('use') && bloomWait <= 0) {
        bloomWait = 0.4;
        const raining = sky.rain > 0.25;
        const made = bloomAround(raining ? 2 : 1);
        if (made > 0) {
          surgeGlow = Math.max(surgeGlow, 0.35);
          sound.play('bud');
          if (!raining) once('bud', 'Buds. They will wait here and open when it rains.', 5);
        } else if (input.pressed('use')) {
          sound.play('dry');
          once('full', 'No room for more flowers here. Creep on a little.', 4);
        }
      }

      // Water.
      if (passed < showers.length - 1 && day > showers[passed].to - 0.02) {
        passed += 1;
        if (springs.release(field, AFTER_RAIN) > 0) say('The rain has found new ways through the wall. Listen.', 5);
      }
      for (const s of springs.all) {
        if (!s.running) continue;
        if (s.joined) {
          if (s.age < 7) field.grow(s.u, s.v - s.run * clamp(s.age / 7, 0, 1), 1.0 + 0.4 * Math.min(1, s.age), dt * 1.5, dt * 0.5);
          continue;
        }
        if (Math.hypot(s.u - u, s.v - v) > 1.05) continue;
        s.joined = true;
        dew = Math.min(1, dew + 0.6);
        surgeGlow = 1;
        sound.play('join');
        air.puff(s.at, lift, 34, 1.2, WATER);
        const n = joined();
        const left = springs.all.length - n;
        if (n === 1) say(`Water. Use ${button(input, 'Grow', 'the left mouse button or F', 'the right trigger')} to spread faster while you have dew.`, 6);
        else if (left === 0) say('That is every drip on the wall. Ferns are uncurling at all of them.', 5);
        else if (springs.all.every((o) => o.joined || !o.running)) say('A fern is uncurling here. There will be more water after the rain.', 5);
        else say('A fern is uncurling here.', 3);
      }

      // Things left on the wall.
      for (const f of finds.all) {
        if (f.found || Math.hypot(f.u - u, f.v - v) > 0.95) continue;
        f.found = true;
        sound.play('find');
        air.puff(f.object.position, lift, 18, 0.8, GOLD);
        say(f.line, 5);
      }

      // The snail and the weather.
      const next: Need = day > 0.86 ? 'night' : sky.rain > 0.35 ? 'rain' : day > heat.from && day < heat.to ? 'sun' : null;
      if (next !== need) {
        need = next;
        snail.shelter = 0;
        spellDone = false;
        if (snail.mood !== 'asleep') {
          const hold = button(input, 'Shelter', 'the right mouse button or G', 'the left trigger');
          if (need === 'sun') say(`The sun is high and the snail has drawn in. Go to it and hold ${hold}.`, 6);
          if (need === 'rain' && !told.has('shelter')) say(`Every drop is as big as the snail's head. Hold ${hold} beside it.`, 6);
          if (need === 'night') say(field.coverAt(HOME.u, HOME.v) > 0.5 ? 'It is getting cool. The snail is going to its hollow.' : 'It is getting cool. The snail would like a bed of moss in its hollow.', 6);
        }
      }
      if (sky.rain > 0.25) {
        const waiting = flowers.all.length > flowers.opened + 2;
        once('rain', waiting ? 'Rain. Every bud on the wall is opening.' : `Rain. Hold ${button(input, 'Bloom', 'E', 'X')} to put out flowers.`, 5);
      }
      if (snail.mood === 'asleep' && (snail.distance(u, v) < 1.3 || field.coverAt(snail.u, snail.v) > 0.5)) {
        snail.mood = 'roaming';
        sound.play('wake');
        say('A snail. It will follow the moss, and it knows where things are.', 5);
      }
      const lead = need === null && sheltered > 0 ? finds.nearest(snail.u, snail.v) : null;
      snail.update({ dt, time: clock, playerU: u, playerV: v, sheltering: tucking, need, field, lead, evening: day > 0.86 });
      if (snail.mood === 'tucked' && snail.distance(u, v) < 1.1) {
        snail.shelter += dt;
        if (!spellDone && need !== null && snail.shelter >= SHELTER_SECONDS) {
          spellDone = true;
          sheltered += 1;
          told.add('shelter');
          sound.play('tuck');
          air.puff(snail.group.position, lift, 20, 0.7, GOLD);
          say(need === 'sun' ? 'Cool and green under here. The snail is content.' : need === 'rain' ? 'Dry under the fronds. The snail is content.' : 'Warm enough. The snail is content.', 4);
        }
      }
      if (!bedMade && field.coverAt(HOME.u, HOME.v) > 0.55) {
        bedMade = true;
        say('A dry hollow, lined with moss. A good place for a snail to sleep.', 5);
      }
      if (snail.mood === 'abed' && !spellDone) {
        spellDone = true;
        if (bedMade) sheltered += 1;
        sound.play('tuck');
        say('The snail is in bed.', 4);
      }
      if (day > 0.9) once('evening', 'The light is going. You can see a long way from the top of the wall.', 6);

      // The stalks feel the moss turn as well as go.
      live(dt, Math.cos(heading) * du + Math.sin(heading) * dv, Math.sin(heading) * du - Math.cos(heading) * dv);
      follow.place(u, v, dt, false, 1 + closing * 1.7, 0, closing * 0.1);
      sound.update(dt, { rain: sky.rain, wind: shared.wind.value, night: sky.night, speed: creeping, green: field.share });

      // One line at a time, in order.
      speaking -= dt;
      if (speaking <= 0) {
        const line = lines.shift();
        if (line) { kit.hud.say(line.text, line.seconds); speaking = line.seconds + 0.6; }
      }
      const hud = kit.hud;
      hud.objective(chooseObjective());
      hud.meter('dew', 'Dew', dew);
      hud.counter('moss', 'Moss', `${spread()}%`);
      hud.counter('flowers', 'Flowers', String(flowers.opened));
      hud.counter('drips', 'Drips', `${joined()}/${springs.all.length}`);

      signs.length = 0;
      const dry = springs.all.filter((s) => s.running && !s.joined).map((s) => ({ s, d: Math.hypot(s.u - u, s.v - v) })).sort((a, b) => a.d - b.d).slice(0, 2);
      for (const { s, d } of dry) signs.push({ kind: 'water', at: s.at, distance: d, urgent: false });
      const apart = snail.distance(u, v);
      const calls = need !== null && !spellDone && snail.mood !== 'abed';
      if (snail.mood !== 'asleep' && (apart > 4.5 || (calls && apart > 1.4))) signs.push({ kind: 'snail', at: snail.group.position, distance: apart, urgent: calls });
      if (day > 0.72 && !bedMade) {
        wall.at(HOME.u, HOME.v, here);
        signs.push({ kind: 'home', at: here.position, distance: Math.hypot(HOME.u - u, HOME.v - v), urgent: false });
      }
      drawOverlay(hud.canvas, hud.layout(), { camera, day, showers, signs, time: clock, still: kit.reducedMotion, shown: 1 - closing });

      if (day >= 1 && !ended) finish();
    },
    idle(dt: number) {
      playing = false;
      title += dt;
      du = 0;
      dv = 0;
      shelter = 0;
      live(dt, 0, 0);
      snail.settle(field, dt);
      snail.rest(dt, clock);
      const wide = camera.aspect > 1.15;
      const sway = kit.reducedMotion ? 0 : 1;
      follow.yaw = Math.sin(title * 0.07) * 0.32 * sway + (ended ? 0 : 0.14);
      follow.pitch = Math.sin(title * 0.05 + 1) * 0.05 * sway;
      follow.place(u, v, dt, false, ended ? 2.7 : wide ? 0.92 : 1.05, wide ? (ended ? 3.6 : 1.5) : 0, ended ? 0.1 : 0);
      sound.update(dt, { rain: sky.rain, wind: shared.wind.value, night: sky.night, speed: 0, green: field.share });
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      const running = playing || ended;
      return {
        score: ended ? final : running ? score() : 0,
        progress: running ? day : 0,
        health: 1,
        stats: {
          mossPercent: spread(), flowersOpen: flowers.opened, budsWaiting: flowers.all.length - flowers.opened,
          dripsReached: joined(), thingsFound: found(), snailSheltered: sheltered, dewPercent: Math.round(dew * 100),
          alongWall: Math.round((u + REACH) * 10) / 10, upWall: Math.round(v * 10) / 10,
        },
      };
    },
    render(renderer) { picture.render(renderer); },
  };
  return game;
}
