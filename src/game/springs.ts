// Where water comes through the wall. Each one beads, runs down the stone and
// falls, and can be heard before it is seen. When the moss reaches it, a fern
// uncurls beside it and the stone below turns green by itself.
import * as THREE from 'three';
import { fernMaterial, frondGeometry } from './garden';
import type { Kit } from '../platform/kit/types';
import type { MossField } from './mossfield';
import type { Shared } from './mossy';
import { clamp, smooth, type Rng } from './noise';
import { petalSurface } from './textures';
import { landmarks, type Wall, type WallPoint } from './wall';

export interface Spring { u: number; v: number; run: number; /** Water is coming through. Some only start after rain. */ running: boolean; joined: boolean; age: number; at: THREE.Vector3; ferns: number }

type Place = [u: number, level: 'lower' | 'upper' | 'coping', part: number];
const PLACES: Place[] = [
  [-15.4, 'upper', 0.8], [-13.2, 'lower', 0.72], [-9.2, 'coping', 0.35], [-6.4, 'upper', 0.62], [-0.6, 'lower', 0.8],
  [2.6, 'coping', 0.3], [5.4, 'upper', 0.7], [9.2, 'upper', 0.86], [12.6, 'lower', 0.7], [15.6, 'upper', 0.66],
];
const EACH = 6;
const FRONDS = 7;

export class Springs {
  readonly group = new THREE.Group();
  all: Spring[] = [];
  private readonly drops: THREE.InstancedMesh;
  private readonly ferns: THREE.InstancedMesh;
  private readonly falls: number[] = [];
  private readonly point: WallPoint = { position: new THREE.Vector3(), normal: new THREE.Vector3() };
  /** A drop has reached the end of its run. */
  onDrip: (spring: Spring) => void = () => {};

  constructor(kit: Kit, private readonly wall: Wall, shared: Shared) {
    const most = PLACES.length * EACH;
    const water = new THREE.MeshPhysicalMaterial({ bumpMap: petalSurface(kit).bump, bumpScale: 0.15, color: 0xb9d9e6, roughness: 0.04, transparent: true, opacity: 0.42, envMapIntensity: 6, clearcoat: 1, emissive: 0x86b6c8, emissiveIntensity: 0.1 });
    this.drops = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 9), water, most);
    this.drops.frustumCulled = false;
    this.ferns = new THREE.InstancedMesh(frondGeometry(), fernMaterial(kit, shared), PLACES.length * FRONDS);
    this.ferns.frustumCulled = false;
    this.ferns.castShadow = true;
    const tint = new THREE.Color();
    for (let i = 0; i < PLACES.length * FRONDS; i += 1) this.ferns.setColorAt(i, tint.setHSL(0.23 + (i % 3) * 0.012, 0.55, 0.5));
    for (let i = 0; i < most; i += 1) this.falls.push(0);
    this.group.add(this.drops, this.ferns);
  }

  /** Nine of the ten seeps run in a day, in a different order each day. The first is always near the start. */
  lay(rand: Rng, field: MossField, count: number, atDawn: number): void {
    const order = PLACES.map((place) => ({ place, key: rand() })).sort((a, b) => a.key - b.key).map((o) => o.place);
    const close = order.findIndex((place) => Math.abs(place[0]) < 6);
    order.unshift(...order.splice(close, 1));
    order.length = count;
    this.all = order.map(([u, level, part]) => {
      const lower = landmarks.lowerTop(u);
      const ledge = landmarks.ledgeBack(u);
      const crest = landmarks.crest(u);
      const v = level === 'lower' ? lower * part : level === 'upper' ? ledge + (crest - ledge) * part : crest + (landmarks.farEdge(u) - crest) * part;
      const run = level === 'lower' ? Math.min(v - 0.3, 2.1) : level === 'upper' ? v - lower + 0.5 : 2.8;
      this.wall.at(u, v, this.point);
      return { u, v, run, running: false, joined: false, age: 0, at: this.point.position.clone().addScaledVector(this.point.normal, 0.25), ferns: 0 };
    });
    for (let i = 0; i < this.falls.length; i += 1) this.falls[i] = -(i % EACH) * 0.9 - rand();
    this.release(field, atDawn);
    field.soakNow();
    this.update(0, 0);
  }

  /** More water finds its way through. Returns how many seeps have started. */
  release(field: MossField, count: number): number {
    let begun = 0;
    for (const s of this.all) {
      if (s.running || begun >= count) continue;
      s.running = true;
      begun += 1;
      field.seep(s.u, s.v, s.run + 1.1, 0.5);
    }
    return begun;
  }

  update(dt: number, time: number): void {
    const matrix = new THREE.Matrix4();
    const turn = new THREE.Quaternion();
    const lean = new THREE.Quaternion();
    const size = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const side = new THREE.Vector3(1, 0, 0);
    const spot = new THREE.Vector3();
    let n = 0;
    let f = 0;
    this.all.forEach((s, i) => {
      if (!s.running) return;
      if (s.joined) s.age += dt;
      for (let k = 0; k < EACH; k += 1) {
        const id = i * EACH + k;
        this.falls[id] += dt * (s.joined ? 0.62 : 0.45);
        const t = this.falls[id];
        if (t >= 1) { this.falls[id] = -0.4 - ((k * 37 + i * 11) % 10) * 0.13; if (k % 2 === 0) this.onDrip(s); }
        if (t <= 0) continue;
        // It swells, hangs, then runs.
        const slide = smooth(0.25, 1, t) ** 1.6;
        const v = s.v - slide * s.run;
        const u = s.u + Math.sin(v * 2.6 + s.u + k * 0.4) * 0.12 * clamp(slide * 4, 0, 1) + (k - 2.5) * 0.045;
        this.wall.at(u, v, this.point);
        spot.copy(this.point.position).addScaledVector(this.point.normal, 0.045 + 0.12 * 0.5);
        turn.setFromUnitVectors(up, this.point.normal);
        const swell = smooth(0, 0.22, t) * (1 - smooth(0.93, 1, t));
        const r = 0.04 * swell * (1 + 0.25 * Math.sin(k * 1.9));
        matrix.compose(spot, turn, size.set(r * 0.85, r * 0.62, r * (1.1 + slide * 1.6)));
        this.drops.setMatrixAt(n, matrix);
        n += 1;
      }
      s.ferns = smooth(0.2, 5.5, s.age);
      if (s.ferns > 0) {
        for (let k = 0; k < FRONDS; k += 1) {
          const own = clamp(s.ferns * 1.6 - k * 0.085, 0, 1);
          this.wall.at(s.u + 0.62 + 0.1 * Math.sin(k * 2.1), s.v + 0.12, this.point);
          const way = this.point.normal.clone().multiplyScalar(0.8);
          way.y += 0.75;
          turn.setFromUnitVectors(up, way.normalize());
          lean.setFromAxisAngle(up, k * 0.9 + s.u);
          turn.multiply(lean);
          lean.setFromAxisAngle(side, -0.9 * (1 - own) + Math.sin(time * 0.7 + k) * 0.02);
          turn.multiply(lean);
          const r = own * (1.05 + 0.35 * Math.sin(k * 1.7 + s.u));
          matrix.compose(this.point.position, turn, size.set(r, r, r));
          this.ferns.setMatrixAt(f, matrix);
          f += 1;
        }
      }
    });
    this.drops.count = n;
    this.drops.instanceMatrix.needsUpdate = true;
    this.ferns.count = f;
    this.ferns.instanceMatrix.needsUpdate = true;
  }
}
