// Seeds. A bee leaves one ripe on each flower it has been to: a small gold tuft
// standing over the petals. The moss takes it up by creeping near, carries it in
// its cups, and lets it go again over a pocket of earth.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Air } from './air';
import type { Flower } from './flowers';
import { flatUv, leafMaterial } from './foliage';
import { ease, smooth } from './noise';

const MOST = 24;
/** Ripe seeds waiting on the wall at any one time. */
export const RIPE = 5;

interface Ripe { flower: Flower; age: number }
interface Flight { from: THREE.Vector3; to: THREE.Vector3; age: number; land: () => void }

function tuft(): THREE.BufferGeometry {
  const p: number[] = [];
  const n: number[] = [];
  const c: number[] = [];
  const tri = (a: number[], b: number[], d: number[], shade: number[]) => {
    p.push(...a, ...b, ...d);
    for (let k = 0; k < 3; k += 1) { n.push(0, 0.9, 0.4); c.push(...shade); }
  };
  for (let i = 0; i < 15; i += 1) {
    const a = i * 2.4;
    const lean = 0.25 + 0.95 * (i / 15);
    const x = Math.cos(a) * Math.sin(lean);
    const z = Math.sin(a) * Math.sin(lean);
    const y = Math.cos(lean);
    const w = 0.035;
    tri([-Math.sin(a) * w, 0.1, Math.cos(a) * w], [Math.sin(a) * w, 0.1, -Math.cos(a) * w], [x * 0.75, 0.1 + y * 0.75, z * 0.75], [1, 0.82, 0.42]);
    tri([x * 0.62 - Math.sin(a) * 0.09, 0.1 + y * 0.72, z * 0.62 + Math.cos(a) * 0.09], [x * 0.62 + Math.sin(a) * 0.09, 0.1 + y * 0.72, z * 0.62 - Math.cos(a) * 0.09], [x * 0.86, 0.1 + y * 0.86, z * 0.86], [1, 0.95, 0.75]);
  }
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * 6.283;
    const b = ((i + 1) / 6) * 6.283;
    tri([Math.cos(a) * 0.1, 0.02, Math.sin(a) * 0.1], [Math.cos(b) * 0.1, 0.02, Math.sin(b) * 0.1], [0, 0.18, 0], [0.7, 0.42, 0.14]);
    tri([Math.cos(b) * 0.1, 0.02, Math.sin(b) * 0.1], [Math.cos(a) * 0.1, 0.02, Math.sin(a) * 0.1], [0, -0.3, 0], [0.5, 0.28, 0.1]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  return flatUv(g, 2);
}

export class Seeds {
  readonly mesh: THREE.InstancedMesh;
  readonly ripe: Ripe[] = [];
  private readonly flights: Flight[] = [];
  private readonly matrix = new THREE.Matrix4();
  private readonly spot = new THREE.Vector3();
  private readonly size = new THREE.Vector3();
  private readonly turn = new THREE.Quaternion();
  private readonly up = new THREE.Vector3(0, 1, 0);

  constructor(kit: Kit) {
    this.mesh = new THREE.InstancedMesh(tuft(), leafMaterial(kit, 'down', { roughness: 0.9, emissive: 0xc88a28, emissiveIntensity: 0.6 }), MOST);
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
  }

  clear(): void { this.ripe.length = 0; this.flights.length = 0; }

  ripen(flower: Flower): boolean {
    if (this.ripe.length >= RIPE || flower.visited) return false;
    flower.visited = true;
    this.ripe.push({ flower, age: 0 });
    return true;
  }

  nearest(u: number, v: number): { flower: Flower; distance: number } | null {
    let best: { flower: Flower; distance: number } | null = null;
    for (const { flower } of this.ripe) {
      const distance = Math.hypot(flower.u - u, flower.v - v);
      if (!best || distance < best.distance) best = { flower, distance };
    }
    return best;
  }

  /** Lift one ripe seed within reach and send it to `to`. */
  gather(u: number, v: number, reach: number, to: THREE.Vector3, land: () => void): boolean {
    const i = this.ripe.findIndex((r) => r.age > 0.3 && Math.hypot(r.flower.u - u, r.flower.v - v) < reach);
    if (i < 0) return false;
    this.fly(this.ripe[i].flower.at, to, land);
    this.ripe.splice(i, 1);
    return true;
  }

  /** `to` is followed as it moves. */
  fly(from: THREE.Vector3, to: THREE.Vector3, land: () => void): void { this.flights.push({ from: from.clone(), to, age: 0, land }); }

  update(dt: number, time: number, air: Air): void {
    let n = 0;
    const draw = (s: number, spin: number) => {
      if (n >= MOST) return;
      this.turn.setFromAxisAngle(this.up, spin);
      this.matrix.compose(this.spot, this.turn, this.size.set(s, s, s));
      this.mesh.setMatrixAt(n, this.matrix);
      n += 1;
    };
    for (const r of this.ripe) {
      r.age += dt;
      this.spot.copy(r.flower.at);
      this.spot.y += 0.17 + 0.035 * Math.sin(time * 1.8 + r.flower.u * 7);
      const pop = 1 - Math.exp(-r.age * 3);
      draw(0.2 * pop * (1 + 0.5 * Math.exp(-r.age * 3) * Math.sin(r.age * 12)), time * 0.5 + r.flower.u);
      air.lamp(this.spot.x, this.spot.y + 0.05, this.spot.z, 0.34 * pop, 1.1, 0.72, 0.25, 0.4 + 0.12 * Math.sin(time * 2.4 + r.flower.v * 5));
    }
    for (let i = this.flights.length - 1; i >= 0; i -= 1) {
      const f = this.flights[i];
      f.age += dt / 0.62;
      const t = smooth(0, 1, f.age);
      this.spot.lerpVectors(f.from, f.to, t);
      this.spot.y += Math.sin(t * Math.PI) * 0.75;
      this.spot.z += Math.sin(t * Math.PI) * 0.35;
      draw(0.22 * (1 - 0.4 * ease(3, t)), time * 6);
      air.lamp(this.spot.x, this.spot.y, this.spot.z, 0.5, 1.3, 0.85, 0.3, 0.7);
      if (Math.random() < dt * 40) air.mote({ x: this.spot.x, y: this.spot.y, z: this.spot.z, vy: -0.1, span: 0.7, size: 0.035, r: 1.6, g: 1.1, b: 0.4 });
      if (f.age >= 1) { this.flights.splice(i, 1); f.land(); }
    }
    this.mesh.count = n;
    if (n > 0) this.mesh.instanceMatrix.needsUpdate = true;
  }
}
