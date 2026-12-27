// Fireflies. They come out over the wall once the evening showers have gone, more
// of them where more has been planted and more has flowered. One that the moss
// creeps up to settles in its cups; carried to the snail's hollow, they hang over
// the door.
import * as THREE from 'three';
import type { Air } from './air';
import { ease } from './noise';
import { HOME, type Wall, type WallPoint } from './wall';

type Where = 'wild' | 'riding' | 'door';
interface Fly { u: number; v: number; at: THREE.Vector3; seed: number; where: Where; age: number; place: number }
export interface Perch { u: number; v: number }

const REACH_OUT = 1.35;
const DOOR_REACH = 1.7;

export interface EveningWorld {
  dt: number;
  time: number;
  /** How many may be out tonight. 0 keeps them all away. */
  most: number;
  u: number;
  v: number;
  /** Where the moss is standing, and the way the wall faces there. */
  stand: THREE.Vector3;
  normal: THREE.Vector3;
  perches: () => Perch[];
  playing: boolean;
}

export class Fireflies {
  readonly group = new THREE.Group();
  readonly all: Fly[] = [];
  private wait = 0;
  private readonly carried = new THREE.PointLight(0xdbe86a, 0, 7, 1.6);
  private readonly porch = new THREE.PointLight(0xffd27a, 0, 8, 1.5);
  private readonly goal = new THREE.Vector3();
  private readonly point: WallPoint = { position: new THREE.Vector3(), normal: new THREE.Vector3() };
  onCaught: (at: THREE.Vector3, riding: number) => void = () => {};
  onDoor: (at: THREE.Vector3, count: number) => void = () => {};

  constructor(private readonly wall: Wall, private readonly air: Air) {
    this.wall.at(HOME.u, HOME.v, this.point);
    this.porch.position.copy(this.point.position).addScaledVector(this.point.normal, 1.5);
    this.group.add(this.carried, this.porch);
  }

  clear(): void {
    this.all.length = 0;
    this.wait = 0;
    this.carried.intensity = 0;
    this.porch.intensity = 0;
  }

  count(where: Where): number { let n = 0; for (const f of this.all) if (f.where === where) n += 1; return n; }

  nearest(u: number, v: number): { fly: Fly; distance: number } | null {
    let best: { fly: Fly; distance: number } | null = null;
    for (const fly of this.all) {
      if (fly.where !== 'wild') continue;
      const distance = Math.hypot(fly.u - u, fly.v - v);
      if (!best || distance < best.distance) best = { fly, distance };
    }
    return best;
  }

  /** One more comes out, over the nearest flowering place that has none yet. */
  private wake(w: EveningWorld): void {
    const free = w.perches()
      .filter((p) => Math.hypot(p.u - w.u, p.v - w.v) > 3.2 && Math.hypot(p.u - HOME.u, p.v - HOME.v) > 2.4 && this.all.every((f) => Math.hypot(f.u - p.u, f.v - p.v) > 1.9))
      .sort((a, b) => Math.hypot(a.u - w.u, a.v - w.v) - Math.hypot(b.u - w.u, b.v - w.v));
    if (free.length === 0) return;
    const { u, v } = free[0];
    this.wall.at(u, v, this.point);
    this.all.push({ u, v, at: this.point.position.clone().addScaledVector(this.point.normal, 0.4), seed: Math.random() * 40, where: 'wild', age: 0, place: 0 });
  }

  update(w: EveningWorld): void {
    const { dt, time } = w;
    this.wait -= dt;
    if (this.wait <= 0 && this.all.length < w.most) { this.wait = 3.2; this.wake(w); }
    const nearDoor = Math.hypot(w.u - HOME.u, w.v - HOME.v) < DOOR_REACH;
    let riding = 0;
    for (const f of this.all) {
      f.age += dt;
      const s = f.seed;
      if (f.where === 'wild') {
        this.wall.at(f.u + Math.sin(time * 0.5 + s) * 0.5, f.v + Math.sin(time * 0.37 + s * 2) * 0.35, this.point);
        this.goal.copy(this.point.position).addScaledVector(this.point.normal, 0.75 + 0.2 * Math.sin(time * 0.8 + s));
        this.goal.y += 0.25;
        f.at.lerp(this.goal, ease(1.6, dt));
        if (w.playing && f.age > 0.8 && Math.hypot(f.u - w.u, f.v - w.v) < REACH_OUT) {
          f.where = 'riding';
          f.age = 0;
          this.onCaught(f.at, this.count('riding'));
        }
      } else if (f.where === 'riding') {
        const a = time * 1.1 + riding * 2.4 + s;
        this.goal.copy(w.stand).addScaledVector(w.normal, 0.95 + 0.14 * Math.sin(time * 1.7 + s));
        this.goal.x += Math.cos(a) * 0.46;
        this.goal.y += 0.3 + Math.sin(a * 1.3) * 0.16;
        this.goal.z += Math.sin(a) * 0.3;
        f.at.lerp(this.goal, ease(5, dt));
        riding += 1;
        if (w.playing && nearDoor && f.age > 0.6 + riding * 0.35) {
          f.where = 'door';
          f.age = 0;
          f.place = this.count('door') - 1;
          this.onDoor(f.at, f.place + 1);
        }
      } else {
        // In an arch over the hollow, middle first.
        const step = Math.ceil(f.place / 2) * (f.place % 2 === 0 ? 1 : -1);
        const a = step * 0.42;
        this.wall.at(HOME.u + Math.sin(a) * 1.15, HOME.v + Math.cos(a) * 0.95, this.point);
        this.goal.copy(this.point.position).addScaledVector(this.point.normal, 0.42 + 0.06 * Math.sin(time * 1.2 + s));
        this.goal.y += 0.05 * Math.sin(time * 0.9 + s);
        f.at.lerp(this.goal, ease(2.4, dt));
      }
      const breath = f.where === 'wild' ? 0.55 + 0.45 * Math.max(0, Math.sin(time * 2.1 + s)) : 0.82 + 0.18 * Math.sin(time * 2.1 + s);
      const born = Math.min(1, f.age * 1.5 + (f.where === 'wild' ? 0 : 1));
      const warm = f.where === 'door' ? 1 : 0;
      this.air.lamp(f.at.x, f.at.y, f.at.z, 0.62, 1.5 + warm * 0.5, 1.7 - warm * 0.2, 0.42, 0.55 * breath * born);
      this.air.lamp(f.at.x, f.at.y, f.at.z, 0.16, 3.2, 3.2, 1.6, breath * born);
    }
    this.carried.position.copy(w.stand).addScaledVector(w.normal, 1.1);
    this.carried.intensity += (Math.min(5, riding) * 1.5 - this.carried.intensity) * ease(3, dt);
    this.porch.intensity += (Math.min(6, this.count('door')) * 1.0 - this.porch.intensity) * ease(2, dt);
  }
}
