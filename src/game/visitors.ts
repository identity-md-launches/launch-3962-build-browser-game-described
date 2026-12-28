// Who else is about, and when. A wren on the ledge in the early morning; bees in
// dry weather once flowers have opened, which leave a ripe seed on each flower
// they visit; a butterfly for every grown plant; swallows high up through the
// afternoon, and bats after them.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { flatUv, leafMaterial } from './foliage';
import type { Flower, Flowers } from './flowers';
import { clamp, ease, noise2, smooth } from './noise';
import type { Plants } from './plants';
import { seat } from './seat';
import type { Seeds } from './seeds';
import { barkSurface, bladeSurface, downSurface } from './textures';
import { landmarks, type Wall, type WallPoint } from './wall';

const BEES = 6;
const BUTTERFLIES = 6;
const FLOCK = 9;

interface Bee { at: THREE.Vector3; way: THREE.Vector3; goal: Flower | null; stay: number; seed: number; out: boolean }
interface Butterfly { at: THREE.Vector3; heading: number; seed: number; here: number }

export interface VisitorWorld {
  dt: number; time: number; day: number; rain: number; night: number;
  focus: THREE.Vector3; u: number; v: number;
  flowers: Flowers; seeds: Seeds; plants: Plants;
}

/** Give a geometry one colour, or a colour for each point. */
function paint(g: THREE.BufferGeometry, rule: (x: number, y: number, z: number) => [number, number, number]): THREE.BufferGeometry {
  const at = g.getAttribute('position');
  const c = new Float32Array(at.count * 3);
  for (let i = 0; i < at.count; i += 1) c.set(rule(at.getX(i), at.getY(i), at.getZ(i)), i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return g;
}

function beeBody(): THREE.BufferGeometry {
  const body = paint(new THREE.SphereGeometry(1, 14, 10).scale(0.62, 0.6, 0.95), (_x, y, z) => (z < -0.62 ? [0.95, 0.9, 0.8] : Math.sin(z * 7.5 + 0.6) > -0.1 ? [1, 0.62, 0.1] : [0.09, 0.06, 0.04]).map((n) => n * (0.8 + y * 0.35)) as [number, number, number]);
  const head = paint(new THREE.SphereGeometry(0.36, 10, 8).translate(0, 0.02, 1.0), () => [0.07, 0.05, 0.04]);
  return mergeGeometries([body, head]);
}

/** One wing, hinged along z at x = 0. */
function wing(points: Array<[number, number]>, colour: (r: number, edge: number) => [number, number, number]): THREE.BufferGeometry {
  const p: number[] = [];
  const n: number[] = [];
  const c: number[] = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const [ax, az] = points[i];
    const [bx, bz] = points[i + 1];
    // Two rings, so the edge can be dark.
    const put = (x: number, z: number, k: number) => { p.push(x * k, 0, z * k); n.push(0, 1, 0); c.push(...colour(Math.hypot(x, z) * k, k)); };
    put(0, 0, 0); put(ax, az, 0.74); put(bx, bz, 0.74);
    put(ax, az, 0.74); put(ax, az, 1); put(bx, bz, 1);
    put(ax, az, 0.74); put(bx, bz, 1); put(bx, bz, 0.74);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  return flatUv(g, 1.2);
}

/** A bird against the sky: long bent wings that beat, and a forked tail. */
function flier(): THREE.BufferGeometry {
  const p: number[] = [];
  const beat: number[] = [];
  const n: number[] = [];
  const tri = (pts: Array<[number, number, number, number]>) => { for (const [x, y, z, b] of pts) { p.push(x, y, z); beat.push(b); n.push(0, 1, 0); } };
  for (const s of [-1, 1]) {
    tri([[0, 0, 0.16, 0], [s * 0.42, 0.02, 0.2, 0.45], [0, 0, -0.1, 0]]);
    tri([[0, 0, -0.1, 0], [s * 0.42, 0.02, 0.2, 0.45], [s * 0.4, 0.02, 0.02, 0.45]]);
    tri([[s * 0.42, 0.02, 0.2, 0.45], [s * 1.02, 0, -0.24, 1.1], [s * 0.4, 0.02, 0.02, 0.45]]);
    tri([[0, 0, -0.1, 0], [s * 0.05, 0, -0.12, 0], [s * 0.17, 0, -0.62, 0]]);
    tri([[0, 0.03, 0.4, 0], [s * 0.075, 0, 0.14, 0], [0, -0.02, -0.24, 0]]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.setAttribute('aBeat', new THREE.Float32BufferAttribute(beat, 1));
  return flatUv(g, 1.5);
}

export class Visitors {
  readonly group = new THREE.Group();
  /** 0 to 1: how close and how many the bees are, for the sound of them. */
  hum = 0;
  private readonly bees: Bee[] = [];
  private readonly beeMesh: THREE.InstancedMesh;
  private readonly beeWings: THREE.InstancedMesh;
  private readonly butterflies: Butterfly[] = [];
  private readonly wings: THREE.InstancedMesh;
  private readonly flock: THREE.InstancedMesh;
  private readonly beating = { uTime: { value: 0 }, uRate: { value: 9 } };
  private readonly wren = new THREE.Group();
  private readonly wrenHead = new THREE.Group();
  private readonly wrenTail: THREE.Mesh;
  private readonly wrenAt = { u: -1.5, v: 0, heading: 0.4, hop: 0, wait: 1, gone: 0 };
  private readonly point: WallPoint = { position: new THREE.Vector3(), normal: new THREE.Vector3() };
  private readonly matrix = new THREE.Matrix4();
  private readonly turn = new THREE.Quaternion();
  private readonly other = new THREE.Quaternion();
  private readonly spot = new THREE.Vector3();
  private readonly size = new THREE.Vector3();
  private readonly up = new THREE.Vector3(0, 1, 0);
  private readonly forward = new THREE.Vector3(0, 0, 1);
  onSeed: (flower: Flower) => void = () => {};
  onWren: () => void = () => {};

  constructor(kit: Kit, private readonly wall: Wall) {
    const fur = barkSurface(kit);
    const down = downSurface(kit);
    this.beeMesh = new THREE.InstancedMesh(beeBody(), new THREE.MeshStandardMaterial({ map: down.map, bumpMap: down.bump, bumpScale: 2, vertexColors: true, roughness: 0.92 }), BEES);
    this.beeMesh.castShadow = true;
    const blur = wing([[0.1, 0.32], [0.5, 0.42], [1.1, 0.3], [1.3, 0], [1.05, -0.3], [0.45, -0.32], [0.1, -0.15]], () => [0.9, 0.95, 1]);
    this.beeWings = new THREE.InstancedMesh(blur, new THREE.MeshStandardMaterial({ map: bladeSurface(kit).map, color: 0xe8f2ff, transparent: true, opacity: 0.42, side: THREE.DoubleSide, roughness: 0.2, depthWrite: false }), BEES * 2);
    const tortoise = wing([[0.02, 0.75], [0.5, 1.02], [0.98, 0.95], [0.86, 0.4], [0.66, 0.08], [0.82, -0.32], [0.62, -0.78], [0.26, -0.82], [0.02, -0.4]], (r, edge) => (edge > 0.9 ? [0.1, 0.07, 0.06] : r > 0.55 && r < 0.68 ? [1, 0.78, 0.3] : [1, 0.42 - r * 0.12, 0.08]));
    this.wings = new THREE.InstancedMesh(tortoise, leafMaterial(kit, 'down', { roughness: 0.7 }), BUTTERFLIES * 2);
    this.wings.castShadow = true;
    const slate = new THREE.MeshStandardMaterial({ map: down.map, color: 0x20283c, side: THREE.DoubleSide, roughness: 0.6 });
    slate.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = this.beating.uTime;
      shader.uniforms.uRate = this.beating.uRate;
      shader.vertexShader = `attribute float aBeat;\nuniform float uTime;\nuniform float uRate;\n${shader.vertexShader}`.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        float own = float(gl_InstanceID) * 1.7;
        float glide = smoothstep(-0.2, 0.5, sin(uTime * 0.7 + own));
        transformed.y += sin(uTime * uRate + own) * aBeat * mix(0.08, 0.42, glide);`);
    };
    this.flock = new THREE.InstancedMesh(flier(), slate, FLOCK);
    for (const m of [this.beeMesh, this.beeWings, this.wings, this.flock]) { m.frustumCulled = false; m.count = 0; this.group.add(m); }
    for (let i = 0; i < BEES; i += 1) this.bees.push({ at: new THREE.Vector3(), way: new THREE.Vector3(0, 0, 1), goal: null, stay: 0, seed: i * 7.3, out: false });
    for (let i = 0; i < BUTTERFLIES; i += 1) this.butterflies.push({ at: new THREE.Vector3(), heading: 0, seed: i * 5.1, here: 0 });

    // The wren: a round brown bird with a cocked tail.
    const coat = (r: number, g: number, b: number) => new THREE.MeshStandardMaterial({ map: down.map, bumpMap: fur.bump, bumpScale: 0.6, color: new THREE.Color(r, g, b), roughness: 0.88 });
    const brown = coat(0.5, 0.29, 0.15);
    const pale = coat(0.86, 0.74, 0.58);
    const add = (to: THREE.Group, g: THREE.BufferGeometry, m: THREE.Material): THREE.Mesh => { const mesh = new THREE.Mesh(g, m); mesh.castShadow = true; mesh.receiveShadow = true; to.add(mesh); return mesh; };
    add(this.wren, new THREE.SphereGeometry(0.3, 22, 16).scale(0.88, 0.92, 1.18).rotateX(-0.3).translate(0, 0.42, 0), brown);
    add(this.wren, new THREE.SphereGeometry(0.255, 20, 14).scale(0.86, 0.9, 1.02).translate(0, 0.37, 0.095), pale);
    for (const s of [-1, 1]) {
      add(this.wren, new THREE.SphereGeometry(0.2, 14, 10).scale(0.3, 0.72, 1.28).rotateX(-0.35).translate(s * 0.235, 0.45, -0.07), coat(0.32, 0.17, 0.09));
      const leg = add(this.wren, new THREE.CylinderGeometry(0.012, 0.014, 0.24, 5).translate(s * 0.09, 0.1, 0.02), coat(0.45, 0.3, 0.22));
      leg.receiveShadow = false;
    }
    this.wrenTail = add(this.wren, new THREE.BoxGeometry(0.13, 0.03, 0.34).translate(0, 0, -0.16), coat(0.32, 0.17, 0.09));
    this.wrenTail.position.set(0, 0.52, -0.28);
    add(this.wrenHead, new THREE.SphereGeometry(0.195, 18, 14), brown);
    for (const s of [-1, 1]) {
      const eye = add(this.wrenHead, new THREE.SphereGeometry(0.028, 8, 6).translate(s * 0.145, 0.045, 0.115), new THREE.MeshStandardMaterial({ map: fur.map, color: 0x120c08, roughness: 0.1 }));
      eye.receiveShadow = false;
      add(this.wrenHead, new THREE.SphereGeometry(0.06, 8, 6).scale(0.5, 0.35, 1.7).rotateX(0.15).translate(s * 0.148, 0.1, 0.07), pale);
    }
    add(this.wrenHead, new THREE.ConeGeometry(0.03, 0.17, 6).rotateX(Math.PI / 2 + 0.12).translate(0, 0, 0.255), coat(0.22, 0.17, 0.13));
    this.wrenHead.position.set(0, 0.66, 0.2);
    this.wren.add(this.wrenHead);
    this.group.add(this.wren);
  }

  clear(): void {
    for (const b of this.bees) { b.out = false; b.goal = null; }
    for (const b of this.butterflies) b.here = 0;
    this.wrenAt.u = -1.5;
    this.wrenAt.v = landmarks.lowerTop(-1.5) + 0.35;
    this.wrenAt.heading = 0.4;
    this.wrenAt.gone = 0;
    this.wrenAt.hop = 0;
    this.hum = 0;
  }

  /** Off the wall, for a scene the wren is not wanted in. */
  sendWrenAway(): void { this.wrenAt.gone = 1; }

  update(w: VisitorWorld): void {
    this.updateBees(w);
    this.updateButterflies(w);
    this.updateFlock(w);
    this.updateWren(w);
  }

  private pickFlower(w: VisitorWorld, bee: Bee): Flower | null {
    const { all } = w.flowers;
    let best: Flower | null = null;
    let least = Infinity;
    for (let tries = 0; tries < 14 && all.length > 0; tries += 1) {
      const f = all[Math.floor(Math.random() * all.length)];
      if (!f.opening || f.open < 0.9 || f.visited || this.bees.some((b) => b !== bee && b.goal === f)) continue;
      // Not right under the moss, and not out of its sight.
      const away = Math.hypot(f.u - w.u, f.v - w.v);
      const cost = Math.abs(away - 3.2) + bee.at.distanceTo(f.at) * 0.35 + Math.random() * 2;
      if (cost < least) { least = cost; best = f; }
    }
    return best;
  }

  private updateBees(w: VisitorWorld): void {
    const { dt, time } = w;
    const fine = w.rain < 0.1 && w.day > 0.12 && w.day < 0.88;
    const opened = w.flowers.opened;
    const wanted = fine && opened >= 3 ? clamp(1 + Math.floor(opened / 35), 1, BEES) : 0;
    let n = 0;
    let hum = 0;
    for (let i = 0; i < BEES; i += 1) {
      const b = this.bees[i];
      if (i < wanted && !b.out) {
        b.out = true;
        b.goal = null;
        b.at.copy(w.focus).add(this.spot.set((i % 2 ? 1 : -1) * 9, 5 + i, 6));
      }
      if (!b.out) continue;
      if (i >= wanted) {
        // Home, up and away over the wall.
        b.at.y += dt * 3.2;
        b.at.x += dt * (i % 2 ? 2.4 : -2.4);
        if (b.at.y > w.focus.y + 11) { b.out = false; continue; }
      } else {
        if (!b.goal || !w.flowers.all.includes(b.goal)) { b.goal = this.pickFlower(w, b); b.stay = 3.5 + Math.random() * 3; }
        if (b.goal) this.spot.copy(b.goal.at); else this.spot.copy(w.focus).add(this.size.set(Math.sin(time * 0.4 + b.seed) * 3.5, 1.6, 1.8));
        this.spot.y += 0.16 + 0.05 * Math.sin(time * 5 + b.seed);
        const far = b.at.distanceTo(this.spot);
        const sway = Math.min(1, far) * 0.9;
        this.spot.x += Math.sin(time * 3.1 + b.seed) * sway;
        this.spot.y += Math.sin(time * 2.3 + b.seed * 2) * sway * 0.7 + Math.min(0.8, far * 0.12);
        this.spot.z += 0.1 + Math.min(1.1, far * 0.25);
        this.size.copy(this.spot).sub(b.at);
        const step = Math.min(this.size.length(), Math.min(4.4, 0.7 + far * 1.7) * dt);
        if (this.size.lengthSq() > 0.0001) {
          this.size.normalize();
          b.at.addScaledVector(this.size, step);
          this.size.y *= 0.3;
          b.way.lerp(this.size, ease(4, dt)).normalize();
        }
        if (b.goal && far < 0.42) {
          b.stay -= dt;
          if (b.stay <= 0) { if (w.seeds.ripen(b.goal)) this.onSeed(b.goal); else b.goal.visited = true; b.goal = null; }
        }
      }
      this.turn.setFromUnitVectors(this.forward, b.way);
      const s = 0.135;
      this.matrix.compose(b.at, this.turn, this.size.set(s, s, s));
      this.beeMesh.setMatrixAt(n, this.matrix);
      for (const side of [0, 1]) {
        // Wings too fast to see: a blur that opens and closes a little.
        this.other.setFromAxisAngle(this.forward, (side ? 1 : -1) * (0.35 + 0.3 * Math.sin(time * 61 + i)) + (side ? 0 : Math.PI));
        this.spot.copy(b.at);
        this.spot.y += 0.075;
        this.matrix.compose(this.spot, this.other.premultiply(this.turn), this.size.set(s * 1.15, s * 1.15, s * 1.15));
        this.beeWings.setMatrixAt(n * 2 + side, this.matrix);
      }
      hum += 1 / (1 + b.at.distanceToSquared(w.focus) * 0.35);
      n += 1;
    }
    this.hum = Math.min(1, hum);
    this.beeMesh.count = n;
    this.beeWings.count = n * 2;
    this.beeMesh.instanceMatrix.needsUpdate = true;
    this.beeWings.instanceMatrix.needsUpdate = true;
  }

  private updateButterflies(w: VisitorWorld): void {
    const { dt, time } = w;
    const homes = w.plants.grown;
    let n = 0;
    for (let i = 0; i < BUTTERFLIES; i += 1) {
      const b = this.butterflies[i];
      const home = i < homes.length ? homes[i] : null;
      const about = home !== null && w.rain < 0.12 && w.day < 0.86;
      if (home && about && b.here <= 0) b.at.copy(home.at).add(this.spot.set(4, 5, 4));
      b.here = clamp(b.here + (about ? dt * 0.8 : -dt * 0.5), 0, 1);
      if (b.here <= 0 || !home) continue;
      // It wanders round its plant, and settles on it now and then.
      const rest = smooth(0.25, 0.6, Math.sin(time * 0.33 + b.seed));
      const wide = (1 - rest) * (1.3 + 0.5 * Math.sin(time * 0.21 + b.seed));
      const a = time * 0.7 + b.seed;
      this.spot.copy(home.at);
      this.spot.x += Math.cos(a) * wide;
      this.spot.y += (home.kind === 'strawberry' ? 0.85 : 1.85) + (1 - rest) * (0.35 + 0.45 * noise2(time * 1.7, b.seed, 5)) + (1 - b.here) * 4;
      this.spot.z += Math.sin(a) * wide * 0.7 + 0.12;
      const dx = this.spot.x - b.at.x;
      const dz = this.spot.z - b.at.z;
      b.at.lerp(this.spot, ease(2.2, dt));
      if (Math.hypot(dx, dz) > 0.05) {
        let turn = Math.atan2(dx, dz) - b.heading;
        while (turn > Math.PI) turn -= Math.PI * 2;
        while (turn < -Math.PI) turn += Math.PI * 2;
        b.heading += turn * ease(3, dt);
      }
      const flap = rest > 0.8 ? 0.75 + 0.55 * Math.sin(time * 1.6 + b.seed) : 0.35 + 0.95 * Math.sin(time * 15 + b.seed);
      this.turn.setFromAxisAngle(this.up, b.heading);
      const s = 0.23 * Math.min(1, b.here * 3);
      for (const side of [1, -1]) {
        this.other.setFromAxisAngle(this.forward, side * flap);
        this.matrix.compose(b.at, this.other.premultiply(this.turn), this.size.set(s * side, s, s));
        this.wings.setMatrixAt(n, this.matrix);
        n += 1;
      }
    }
    this.wings.count = n;
    this.wings.instanceMatrix.needsUpdate = true;
  }

  private updateFlock(w: VisitorWorld): void {
    const { time, day } = w;
    const swallows = smooth(0.5, 0.56, day) * (1 - smooth(0.87, 0.9, day)) * (1 - w.rain * 0.8);
    const bats = smooth(0.905, 0.94, day);
    const many = bats > 0 ? Math.round(4 * bats) : Math.round(FLOCK * swallows);
    this.beating.uTime.value = time;
    this.beating.uRate.value = bats > 0 ? 17 : 9;
    for (let i = 0; i < many; i += 1) {
      const low = bats > 0;
      const s = i * 2.7;
      const pace = low ? 0.62 : 0.34;
      const place = (t: number, out: THREE.Vector3) => out.set(
        w.focus.x + Math.cos(t * pace + s) * (9 + (i % 3) * 4) + Math.sin(t * 0.9 + s * 3) * (low ? 2.4 : 1.2),
        w.focus.y + (low ? 4 : 7) + (i % 4) * 1.4 + Math.sin(t * 0.8 + s * 2) * (low ? 1.5 : 2.2),
        -11 - (i % 3) * 3 + Math.sin(t * pace + s) * 6,
      );
      place(time, this.spot);
      place(time + 0.06, this.size);
      this.size.sub(this.spot).normalize();
      this.turn.setFromUnitVectors(this.forward, this.size);
      this.other.setFromAxisAngle(this.forward, 0.5 * Math.sin(time * pace + s));
      const big = low ? 0.5 : 0.85;
      this.matrix.compose(this.spot, this.turn.multiply(this.other), this.size.set(big, big, big));
      this.flock.setMatrixAt(i, this.matrix);
    }
    this.flock.count = many;
    this.flock.instanceMatrix.needsUpdate = true;
  }

  private updateWren(w: VisitorWorld): void {
    const { dt, time, day } = w;
    const at = this.wrenAt;
    // It keeps the early hours, and leaves politely when the moss comes close or the rain does.
    const leave = Math.hypot(at.u - w.u, at.v - w.v) < 1.7 || w.rain > 0.12 || day > 0.17;
    if (at.gone > 0 || leave) at.gone = Math.min(1, at.gone + dt * 0.55);
    this.wren.visible = at.gone < 1;
    if (!this.wren.visible) return;
    at.wait -= dt;
    if (at.wait <= 0 && at.gone === 0) {
      at.hop = 1;
      at.wait = 1.2 + Math.random() * 2.8;
      at.heading = Math.random() * Math.PI * 1.1 + Math.PI;
      if (Math.random() < 0.55) this.onWren();
    }
    at.hop = Math.max(0, at.hop - dt * 3.4);
    if (at.hop > 0) at.u = clamp(at.u + Math.cos(at.heading) * dt * 0.7, -2.6, -0.6);
    seat(this.wren, this.wall, at.u, at.v, at.heading, 0.02 + Math.sin(at.hop * Math.PI) * 0.22);
    const sing = Math.max(0, Math.sin(time * 9)) * smooth(0.7, 0.2, Math.abs(at.wait - 0.6));
    this.wrenHead.rotation.set(-0.15 - sing * 0.3, Math.sin(time * 0.9) * 0.5 + Math.sin(time * 2.3) * 0.2, 0);
    this.wrenTail.rotation.x = 0.95 + 0.14 * Math.sin(time * 6) * smooth(0.2, 0.9, Math.sin(time * 0.7) + 0.4);
    if (at.gone > 0) {
      const t = at.gone;
      this.wren.position.add(this.spot.set(-t * 5, t * 9 * t + t * 2, -t * t * 13));
      this.wren.rotation.z = Math.sin(time * 40) * 0.16;
    }
  }
}
