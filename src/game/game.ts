// The day itself: what the moss can do, what the weather and the snail do
// meanwhile, and what is said about it.
//
// Everything there is to do feeds something else. Water gives dew, and dew is
// growth. Buds open in rain; bees come to open flowers and leave seeds; a seed
// set in earth becomes a plant that keeps the stone damp, shelters the snail and
// brings fireflies. A sheltered snail leaves a trail for moss to follow. At dusk
// the fireflies can be carried to its door.
import * as THREE from 'three';
import type { Game, InputState, Kit } from '../platform/kit/types';
import { Aims, type AimId } from './aims';
import { Air } from './air';
import { createSound } from './audio';
import { Finds } from './finds';
import { Fireflies, type Perch } from './fireflies';
import { Flowers } from './flowers';
import { buildGarden } from './garden';
import { button, hour, objective } from './guide';
import { buildSprigs, buildWallMesh, type Shared } from './mossy';
import { MossField } from './mossfield';
import { clamp, ease, makeRng, mix, smooth } from './noise';
import { clearOverlay, drawOverlay, type Sign } from './overlay';
import { buildPatch } from './patch';
import { Plants } from './plants';
import { seat } from './seat';
import { Seeds } from './seeds';
import { buildSky, skyReflections, type Shower } from './sky';
import { Snail, type Need } from './snail';
import { Springs } from './springs';
import { buildPicture, Follow } from './view';
import { Visitors } from './visitors';
import { buildWall, HOME, landmarks, REACH, U0, type WallPoint } from './wall';

/** Seconds from dawn to the first stars. */
const DAY = 390;
const SPEED = 1.1;
const MOSS_SPEED = 1.8;
const SURGE_COST = 0.34;
const SURGE_REACH = 1.55;
const SPRINGS = 9;
const AT_DAWN = 3;
const AFTER_RAIN = 3;
const FINDS = 6;
const SHELTER_SECONDS = 3;
/** Seeds the cups will hold. */
const CUPS = 5;
const SEED_REACH = 1.05;
const PLANT_REACH = 1.25;
/** How far off the snail will notice a plant to shelter under. */
const SHADE_REACH = 7;
/** The part of the day when fireflies begin to come out. */
const FIREFLIES = 0.8;

interface Surge { u: number; v: number; reach: number; age: number }

export function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.12, 420);
  scene.environment = skyReflections(kit);

  const wall = buildWall();
  const field = new MossField();
  const shared: Shared = { field: { value: field.texture }, time: { value: 0 }, wet: { value: 0 }, wind: { value: 0.3 }, pulse: { value: new THREE.Vector4(0, 0, 0, 0) }, pulseTint: { value: new THREE.Color() } };
  const sky = buildSky(kit, scene);
  const sprigs = buildSprigs(kit, wall, shared);
  scene.add(buildWallMesh(kit, wall, shared), sprigs.group, buildGarden(kit, wall, shared));
  const patch = buildPatch(kit, shared);
  const snail = new Snail(kit, wall);
  const flowers = new Flowers(kit, wall, shared);
  const springs = new Springs(kit, wall, shared);
  const finds = new Finds(kit, wall);
  const air = new Air(kit, wall);
  const plants = new Plants(kit, wall, shared);
  const seeds = new Seeds(kit);
  const visitors = new Visitors(kit, wall);
  const fireflies = new Fireflies(wall, air);
  const aims = new Aims();
  scene.add(patch.group, snail.group, flowers.mesh, springs.group, finds.group, plants.group, seeds.mesh, visitors.group, fireflies.group, air.group);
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
  const EARTH = new THREE.Color(0.62, 0.4, 0.24);
  const FIRE = new THREE.Color(0.9, 1, 0.35);
  const SILVER = new THREE.Color(0.8, 0.9, 1);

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
  /** Seeds in the cups, and seeds on their way to them. */
  let carried = 0;
  let coming = 0;
  let hasGrown = false;
  let held = false;
  let hourShown = '';
  let lastFrame = 0;
  let pulseAge = 9;
  let pulsePower = 0;

  const say = (text: string, seconds = 5) => { if (lines.length < 3) lines.push({ text, seconds }); };
  /** For what is happening now: said next, before anything waiting. */
  const now = (text: string, seconds = 5) => { lines.unshift({ text, seconds }); lines.length = Math.min(lines.length, 3); speaking = Math.min(speaking, 1); };
  const once = (id: string, text: string, seconds = 5) => { if (!told.has(id)) { told.add(id); say(text, seconds); } };
  const joined = (): number => springs.all.filter((s) => s.joined).length;
  const found = (): number => finds.all.filter((f) => f.found).length;
  const spread = (): number => Math.floor(field.share * 100);
  const score = (): number => Math.round(field.share * 3000) + flowers.opened * 8 + joined() * 150 + found() * 100 + sheltered * 200 + plants.setToday * 120 + fireflies.count('door') * 60 + aims.met * 250;

  /** A ring of light running out through the moss from (uu, vv). */
  const pulse = (uu: number, vv: number, tint: THREE.Color, power = 1) => {
    shared.pulse.value.set(uu - U0, vv, 0, 0);
    shared.pulseTint.value.copy(tint);
    pulseAge = 0;
    pulsePower = kit.reducedMotion ? power * 0.45 : power;
  };
  const reach = (id: AimId, count: number) => {
    const met = aims.note(id, count);
    if (!met) return;
    sound.play('aim');
    pulse(u, v, GOLD, 1.3);
    wall.at(u, v, here);
    air.puff(here.position, here.normal, 30, 1.3, GOLD);
    say(aims.met === aims.all.length ? 'That is every aim for today. The rest of the light is yours.' : met.line, 5);
  };

  flowers.onOpen = (order, at) => {
    if (!playing) return;
    sound.bloom(order);
    air.puff(at, lift, 3, 0.35, PETAL);
  };
  visitors.onSeed = (flower) => {
    if (!playing) return;
    air.puff(flower.at, lift, 5, 0.3, GOLD);
    once('bee', 'A bee has been here, and left a seed. Creep close to take it up.', 6);
  };
  visitors.onWren = () => { if (playing) sound.play('wren'); };
  plants.onGrown = (p) => {
    if (!playing) return;
    sound.play('sprout');
    pulse(p.u, p.v, GREEN, 1.2);
    air.puff(spot.copy(p.at).addScaledVector(lift, 1.6), lift, 26, 0.9, PETAL);
    if (p.today) once('grown', p.kind === 'wallflower' ? 'The wallflower is out. The snail can shelter under it now.' : p.kind === 'harebell' ? 'The harebells are out. The snail can shelter under them now.' : 'The strawberry is in fruit. The snail can shelter under it now.', 5);
  };
  fireflies.onCaught = (at, riding) => {
    sound.play('light');
    surgeGlow = Math.max(surgeGlow, 0.45);
    pulse(u, v, FIRE, 0.7);
    air.puff(at, lift, 8, 0.4, FIRE);
    if (riding === 1) once('firefly', 'It has settled in your cups. Take it to the snail\'s hollow, and any others you meet.', 6);
  };
  fireflies.onDoor = (at, count) => {
    sound.play('door');
    pulse(HOME.u, HOME.v, GOLD, 0.9);
    air.puff(at, lift, 12, 0.5, GOLD);
    once('door', 'A light over the snail\'s door.', 4);
    reach('lights', count);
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
    const c = 0.72 + shift() * 0.4;
    showers = [{ from: a, to: a + 0.11, strength: 1 }, { from: b, to: b + 0.12, strength: 1 }, { from: c, to: c + 0.07, strength: 0.65 }];
    heat = { from: 0.355, to: b - 0.07 };
    field.clear();
    springs.lay(random, field, SPRINGS, AT_DAWN);
    finds.lay(random, FINDS);
    flowers.clear();
    air.clear();
    seeds.clear();
    visitors.clear();
    fireflies.clear();
    carried = 0;
    coming = 0;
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

  /** Places a firefly might come to: grown plants first, then flowers, then ferns, then the ledge. */
  const perches = (): Perch[] => {
    const out: Perch[] = plants.grown.map((p) => ({ u: p.u, v: p.v }));
    for (let i = 0; i < flowers.all.length; i += 9) if (flowers.all[i].opening) out.push(flowers.all[i]);
    if (out.length < 8) for (const s of springs.all) if (s.joined) out.push(s);
    if (out.length < 12) for (const off of [-9, -6, -3, 3, 6, 9]) { const uu = clamp(u + off, -REACH + 1, REACH - 1); out.push({ u: uu, v: landmarks.lowerTop(uu) + 0.4 }); }
    return out;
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
    if (sorted <= 0) { sorted = 0.4; sprigs.sort(field, u); }
    flowers.update(dt, sky.rain, u, v);
    springs.update(dt, clock);
    finds.update(dt);
    plants.update(dt, sky.rain, field);
    pulseAge += dt;
    shared.pulse.value.z = pulseAge * 5.2;
    shared.pulse.value.w = pulsePower * (1 - smooth(0.15, 1.2, pulseAge));
    picture.glow.value = smooth(0.72, 0.88, day) * (1 - smooth(0.93, 1, day)) + (1 - smooth(0, 0.12, day)) * 0.7;
    picture.quiet.value += ((playing ? 1 - smooth(0.96, 0.99, day) : 0) - picture.quiet.value) * ease(2, dt);
    kit.renderer.toneMappingExposure = 1.2 + 0.18 * smooth(0.76, 0.9, day) + sky.night * 0.42;
    scene.environmentIntensity = 0.32 * (1 - sky.night * 0.6);
    surgeGlow = Math.max(0, surgeGlow - dt * 1.6);
    seat(patch.group, wall, u, v, heading, 0.08, ease(7, dt));
    wall.at(u, v, here);
    visitors.update({ dt, time: clock, day, rain: sky.rain, night: sky.night, focus: follow.focus, u, v, flowers, seeds, plants });
    seeds.update(dt, clock, air);
    const most = day > FIREFLIES && sky.rain < 0.1 ? 4 + Math.min(4, plants.grown.length) + Math.min(3, Math.floor(flowers.opened / 70)) : 0;
    fireflies.update({ dt, time: clock, most, u, v, stand: here.position, normal: here.normal, perches, playing });
    patch.update(dt, { side, front, dew, shelter, seeds: carried, surge: kit.reducedMotion ? surgeGlow * 0.4 : surgeGlow, time: clock });
    air.update(dt, follow.focus, u, sky.rain, 1 - sky.night, smooth(0.86, 0.95, day));
  };

  const chooseObjective = (input: InputState): string => objective({
    input, day, rain: sky.rain, need, awake: snail.mood !== 'asleep', abed: snail.mood === 'abed', spellDone, bedMade, hasGrown,
    drips: joined(), dripsRunning: springs.all.filter((s) => s.running).length, dripsInAll: springs.all.length,
    buds: flowers.all.length, opened: flowers.opened, seeds: carried, ripe: seeds.ripe.length, planted: plants.setToday, room: plants.empty(u, v) !== null,
    wild: fireflies.count('wild'), riding: fireflies.count('riding'), finds: finds.all.length - found(),
  });

  const finish = () => {
    final = score();
    ended = true;
    playing = false;
    sound.play('dusk');
    days += 1;
    kit.store.set('days', days);
    const today = plants.all.filter((p) => p.today).map((p) => p.id);
    // Three of them live through the night and come up again tomorrow.
    kit.store.set('garden', (today.length > 0 ? today : plants.all.filter((p) => p.planted).map((p) => p.id)).slice(-3).join(','));
    const abed = snail.mood === 'abed' || snail.mood === 'tucked';
    const blooms = flowers.opened;
    const lights = fireflies.count('door');
    const rest = lights > 1 ? `with ${lights} fireflies over its door` : lights === 1 ? 'with a firefly over its door' : 'and the stone is cool';
    kit.end({
      won: true,
      title: aims.met === aims.all.length ? 'A perfect day for moss' : abed ? 'Goodnight, snail' : blooms >= 40 ? 'The wall is in flower' : 'A good day for moss',
      reason: abed
        ? `The snail is asleep, ${rest}. The wall is greener than it was at dawn.`
        : `The sun is down${lights > 0 ? `, and ${lights === 1 ? 'a firefly hangs' : `${lights} fireflies hang`} over the snail\'s hollow` : ' and the stone is cool'}. The wall is greener than it was at dawn.`,
      results: [
        { label: 'Aims met', value: `${aims.met}/${aims.all.length}` },
        { label: 'Wall covered', value: `${spread()}%` },
        { label: 'Drips reached', value: `${joined()}/${springs.all.length}` },
        { label: 'Flowers opened', value: String(blooms) },
        { label: 'Seeds planted', value: String(plants.setToday) },
        { label: 'Snail sheltered', value: String(sheltered) },
      ],
    });
  };

  // The view behind the title: a corner of the wall that has had a good spring.
  const dress = () => {
    layDay(4);
    u = -4.6;
    v = landmarks.lowerTop(u) + 0.55;
    // Just after the first shower: sun on wet stone, and a rainbow behind.
    day = showers[0].to + 0.042;
    for (let i = 0; i < 46; i += 1) {
      const uu = -4 + (random() - 0.5) * 12;
      field.grow(uu, clamp(landmarks.lowerTop(uu) + 0.7 + (random() - 0.6) * 4.6, 0.6, 9), 0.6 + random() * 1.5, 1, 0.5 + random() * 0.5);
    }
    field.grow(u, v, 3, 1, 1);
    for (let i = 0; i < 26; i += 1) bloomAround(3, 2.4);
    for (const s of springs.all) { s.joined = field.coverAt(s.u, s.v) > 0.5; s.age = 9; }
    for (const f of flowers.all) { f.opening = true; f.grown = 1; f.open = 1; }
    plants.lay([2, 4, 5, 6]);
    for (const p of plants.all) if (p.planted) p.grow = 0.99;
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
  picture.warm(kit.renderer);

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
      hasGrown = false;
      held = false;
      hourShown = '';
      lastFrame = performance.now();
      aims.clear();
      const kept = kit.store.get('garden');
      const again = typeof kept === 'string' ? kept.split(',').map(Number).filter((id) => plants.all.some((p) => p.id === id)) : [];
      plants.lay(again.slice(0, 3));
      say(days === 0 ? 'You are a patch of moss. There is no hurry. Listen for dripping water.' : `Day ${days + 1} on the wall. The water has moved in the night. Listen for it.`, 6);
      say(again.length > 0 ? 'What you planted yesterday has come up again. Today\'s five aims are on the counters.' : 'There are five small aims for the day, on the counters. None of them has to be met.', 6);
    },
    update(dt: number, input: InputState) {
      if (!playing) return;
      // The kit shortens a slow frame's step. The day does not, or it would run long on a slow machine.
      const clockNow = performance.now();
      const real = (clockNow - lastFrame) / 1000;
      lastFrame = clockNow;
      day = Math.min(1, day + (real > dt && real < 0.6 ? real : dt) / DAY);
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
      if (tucking && !held) { sound.play('shelter'); pulse(u, v, GREEN, 0.4); }
      held = tucking;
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
        hasGrown = true;
        pulse(u, v, GREEN, full ? 1 : 0.35);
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
          if (pulseAge > 0.5) pulse(u, v, PETAL, 0.4);
          if (!raining) once('bud', 'Buds. They will wait here and open when it rains.', 5);
        } else if (input.pressed('use')) {
          sound.play('dry');
          surgeGlow = Math.max(surgeGlow, 0.2);
          once('full', 'No room for more flowers here. Creep on a little.', 4);
        }
      }

      reach('flowers', flowers.opened);

      // Seeds: taken up in passing, set in earth on purpose.
      if (carried + coming < CUPS && seeds.gather(u, v, SEED_REACH, patch.group.position, () => {
        coming -= 1;
        carried += 1;
        surgeGlow = Math.max(surgeGlow, 0.5);
        sound.play('seed');
        pulse(u, v, GOLD, 0.45);
        once('seed', `A seed. Look for a pocket of dark earth, and use ${button(input, 'Plant', 'Space', 'A')} beside it.`, 6);
      })) coming += 1;
      if (input.pressed('jump')) {
        const near = plants.empty(u, v);
        if (carried > 0 && near && near.distance < PLANT_REACH) {
          const p = near.pocket;
          carried -= 1;
          p.planted = true;
          p.today = true;
          p.grow = 0;
          p.grown = false;
          surgeGlow = Math.max(surgeGlow, 0.6);
          sound.play('light');
          const count = plants.setToday;
          seeds.fly(patch.group.position, p.at, () => {
            sound.play('plant');
            pulse(p.u, p.v, GOLD, 1.1);
            air.puff(p.at, lift, 16, 0.6, EARTH);
            once('plant', 'Set. It will be grown in under a minute, sooner if it rains, and moss will close in round it.', 6);
            reach('planted', count);
          });
        } else if (carried > 0 && !near) {
          // Every pocket is taken: let it go over the moss, and buds come up where it falls.
          carried -= 1;
          bloomAround(9, 1.4);
          surgeGlow = Math.max(surgeGlow, 0.6);
          sound.play('seed');
          sound.play('bud');
          pulse(u, v, GOLD, 0.8);
          wall.at(u, v, here);
          air.puff(here.position, here.normal, 22, 0.9, GOLD);
          once('scatter', 'Every pocket of earth is full, so the seed goes to the moss. Buds will come up where it falls.', 6);
        } else {
          sound.play('dry');
          surgeGlow = Math.max(surgeGlow, 0.25);
          pulse(u, v, EARTH, 0.35);
          if (carried === 0) once('empty', 'No seeds yet. Bees leave them on open flowers, after the rain.', 5);
          else once('no earth', 'No earth just here. Follow the leaf sign to a pocket of it.', 5);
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
        pulse(s.u, s.v, WATER, 1.3);
        air.puff(s.at, lift, 34, 1.2, WATER);
        const n = joined();
        const left = springs.all.length - n;
        if (n === 1) say(`Water. Use ${button(input, 'Grow', 'the left mouse button or F', 'the right trigger')} to spread faster while you have dew.`, 6);
        else if (left === 0) say('That is every drip on the wall. Ferns are uncurling at all of them.', 5);
        else if (springs.all.every((o) => o.joined || !o.running)) say('A fern is uncurling here. There will be more water after the rain.', 5);
        else say('A fern is uncurling here.', 3);
        reach('drips', n);
      }

      // Things left on the wall.
      for (const f of finds.all) {
        if (f.found || Math.hypot(f.u - u, f.v - v) > 0.95) continue;
        f.found = true;
        sound.play('find');
        pulse(f.u, f.v, GOLD, 0.8);
        air.puff(f.object.position, lift, 18, 0.8, GOLD);
        say(f.line, 5);
      }

      // The snail and the weather.
      const next: Need = day > 0.85 ? 'night' : sky.rain > 0.35 ? 'rain' : day > heat.from && day < heat.to ? 'sun' : null;
      if (next !== need) {
        need = next;
        snail.shelter = 0;
        spellDone = false;
        if (snail.mood !== 'asleep') {
          const hold = button(input, 'Shelter', 'the right mouse button or G', 'the left trigger');
          const roof = plants.shade(snail.u, snail.v);
          const covered = roof !== null && roof.distance < SHADE_REACH;
          if (need === 'sun' && covered) now('The sun is high. The snail is making for the shade of what you planted.', 6);
          else if (need === 'sun') now(`The sun is high and the snail has drawn in. Go to it and hold ${hold}.`, 6);
          if (need === 'rain' && !covered && !told.has('shelter')) now(`Every drop is as big as the snail's head. Hold ${hold} beside it.`, 6);
          if (need === 'night') now(field.coverAt(HOME.u, HOME.v) > 0.5 ? 'It is getting cool. The snail is going to its hollow.' : 'It is getting cool. The snail would like a bed of moss in its hollow.', 6);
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
      const leaf = plants.shade(snail.u, snail.v);
      const shade = leaf && leaf.distance < SHADE_REACH ? leaf.pocket : null;
      snail.update({ dt, time: clock, playerU: u, playerV: v, sheltering: tucking, need, field, lead, shade, evening: day > 0.85 });
      if ((snail.mood === 'tucked' && snail.distance(u, v) < 1.1) || snail.mood === 'shaded') {
        snail.shelter += dt;
        if (!spellDone && need !== null && snail.shelter >= SHELTER_SECONDS) {
          spellDone = true;
          sheltered += 1;
          sound.play('tuck');
          pulse(snail.u, snail.v, SILVER, 0.9);
          air.puff(snail.group.position, lift, 20, 0.7, GOLD);
          if (!told.has('shelter')) { told.add('shelter'); say('The snail is content. It will leave a silver trail now, and moss will follow it.', 6); }
          else if (snail.mood === 'shaded') say('The snail is content under what you planted.', 4);
          else say(need === 'sun' ? 'Cool and green under here. The snail is content.' : need === 'rain' ? 'Dry under the fronds. The snail is content.' : 'Warm enough. The snail is content.', 4);
        }
      }
      if (sheltered > 0 && snail.gliding) {
        field.dampen(snail.u, snail.v, 0.45, 0.9);
        field.grow(snail.u, snail.v, 0.75, dt * 2, dt * 0.4);
        if (Math.random() < dt * 9) air.puff(snail.group.position, lift, 1, 0.12, SILVER);
      }
      reach('snail', sheltered);
      if (!bedMade && field.coverAt(HOME.u, HOME.v) > 0.55) {
        bedMade = true;
        pulse(HOME.u, HOME.v, GREEN, 0.9);
        say('A dry hollow, lined with moss. A good place for a snail to sleep.', 5);
      }
      if (snail.mood === 'abed' && !spellDone) {
        spellDone = true;
        if (bedMade) sheltered += 1;
        sound.play('tuck');
        say('The snail is in bed.', 4);
      }
      if (fireflies.count('wild') > 0) once('evening', 'Fireflies are coming out over what has grown. Creep up to one.', 6);

      // The stalks feel the moss turn as well as go.
      live(dt, Math.cos(heading) * du + Math.sin(heading) * dv, Math.sin(heading) * du - Math.cos(heading) * dv);
      // The last look back is at the snail's door, if there is something to see there.
      const homing = snail.mood === 'abed' || fireflies.count('door') > 0 ? smooth(0, 0.6, closing) : 0;
      follow.place(mix(u, HOME.u, homing), mix(v, HOME.v, homing), dt, false, 1 + closing * (homing > 0 ? 0.75 : 1.7), 0, closing * 0.1);
      sound.update(dt, { rain: sky.rain, wind: shared.wind.value, night: sky.night, day, speed: creeping, green: field.share, bees: visitors.hum });

      // One line at a time, in order.
      speaking -= dt;
      if (speaking <= 0) {
        const line = lines.shift();
        if (line) { kit.hud.say(line.text, line.seconds); speaking = line.seconds + 0.6; }
      }
      const hud = kit.hud;
      hud.objective(chooseObjective(input));
      hud.meter('dew', 'Dew', dew);
      hud.meter('seeds', 'Seeds', carried / CUPS);
      hud.meter('moss', 'Wall covered', field.share);
      if (hour(day) !== hourShown) { hourShown = hour(day); hud.meter('day', hourShown, null); }
      hud.meter('day', hourShown, day);
      for (const aim of aims.all) hud.counter(aim.id, aim.label, `${aim.count}/${aim.need}`);

      // Signs, in order of what matters: at most five at once.
      signs.length = 0;
      const apart = snail.distance(u, v);
      const calls = need !== null && !spellDone && snail.mood !== 'abed' && snail.mood !== 'shaded';
      if (snail.mood !== 'asleep' && snail.mood !== 'abed' && (apart > 4.5 || (calls && apart > 1.4))) signs.push({ kind: 'snail', at: snail.group.position, distance: apart, urgent: calls });
      const riding = fireflies.count('riding');
      if ((day > 0.72 && !bedMade) || riding > 0) {
        wall.at(HOME.u, HOME.v, here);
        signs.push({ kind: 'home', at: here.position, distance: Math.hypot(HOME.u - u, HOME.v - v), urgent: riding > 0 && day > 0.92 });
      }
      const fly = fireflies.nearest(u, v);
      if (fly) signs.push({ kind: 'light', at: fly.fly.at, distance: fly.distance, urgent: false });
      const soil = carried > 0 ? plants.empty(u, v) : null;
      if (soil) signs.push({ kind: 'soil', at: soil.pocket.at, distance: soil.distance, urgent: soil.distance < PLANT_REACH });
      const ripe = carried + coming < CUPS && !fly ? seeds.nearest(u, v) : null;
      if (ripe) signs.push({ kind: 'seed', at: ripe.flower.at, distance: ripe.distance, urgent: false });
      const water = springs.all.filter((s) => s.running && !s.joined).map((s) => ({ s, d: Math.hypot(s.u - u, s.v - v) })).sort((a, b) => a.d - b.d);
      for (const { s, d } of water.slice(0, clamp(5 - signs.length, 0, 2))) signs.push({ kind: 'water', at: s.at, distance: d, urgent: false });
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
      sound.update(dt, { rain: sky.rain, wind: shared.wind.value, night: sky.night, day, speed: 0, green: field.share, bees: visitors.hum });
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
          dripsReached: joined(), thingsFound: found(), snailSheltered: sheltered, seedsCarried: carried, seedsRipe: seeds.ripe.length,
          seedsPlanted: plants.setToday, plantsGrown: plants.grown.length, firefliesOut: fireflies.count('wild'), firefliesCarried: fireflies.count('riding'), lightsAtDoor: fireflies.count('door'), aimsMet: aims.met, dewPercent: Math.round(dew * 100),
          alongWall: Math.round((u + REACH) * 10) / 10, upWall: Math.round(v * 10) / 10,
        },
      };
    },
    render(renderer) { picture.render(renderer); },
  };
  return game;
}
