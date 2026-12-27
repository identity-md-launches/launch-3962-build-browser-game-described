// The snail. It sleeps in the cool of the morning, wakes when moss reaches it,
// keeps the moss company, and draws in when the drops fall hard or the sun is
// high. It is only ever uncomfortable for a while; nothing here can harm it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { MossField } from './mossfield';
import { clamp, ease, mix, noise2 } from './noise';
import { seat } from './seat';
import { shellSurface, stoneSurface } from './textures';
import { HOME, landmarks, REACH, type Wall } from './wall';

export type Mood = 'asleep' | 'roaming' | 'hiding' | 'shaded' | 'tucked' | 'abed';
export type Need = 'rain' | 'sun' | 'night' | null;

const SHELL_TURNS = 2.6;

/** A shell: a tube that widens as it winds. Used by the snail, and flattened for the fossil. */
export function shellGeometry(drop: number): THREE.BufferGeometry {
  const rings = 92;
  const around = 16;
  const p: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= rings; i += 1) {
    const t = i / rings;
    const a = t * SHELL_TURNS * Math.PI * 2;
    const grow = Math.exp((t - 1) * 2.15);
    const r = 0.2 * grow;
    const tube = 0.155 * grow;
    for (let k = 0; k <= around; k += 1) {
      const b = (k / around) * Math.PI * 2;
      const out = r + Math.cos(b) * tube;
      p.push(Math.sin(b) * tube * 1.12 + (1 - grow) * drop, Math.cos(a) * out, Math.sin(a) * out);
      uv.push(t * 6, k / around);
      if (i < rings && k < around) {
        const n = i * (around + 1) + k;
        index.push(n, n + 1, n + around + 1, n + 1, n + around + 2, n + around + 1);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

export interface SnailWorld {
  dt: number;
  time: number;
  playerU: number;
  playerV: number;
  /** The player is holding its fronds up. */
  sheltering: boolean;
  need: Need;
  field: MossField;
  /** A place it would like to show the moss, or null. */
  lead: { u: number; v: number } | null;
  /** A grown plant close by that would keep the sun and the rain off, or null. */
  shade: { u: number; v: number } | null;
  evening: boolean;
}

export class Snail {
  readonly group = new THREE.Group();
  u = 0;
  v = 0;
  mood: Mood = 'asleep';
  /** Seconds of shelter in this spell of weather. */
  shelter = 0;
  /** How far out of the shell it is, 0 to 1. */
  out = 0;
  private heading = 0;
  private speed = 0;
  private stretch = 0;
  /** How high the moss under it holds it. */
  private ride = 0;
  private readonly foot: THREE.Mesh;
  private readonly footRest: Float32Array;
  private readonly stalks: THREE.Group[] = [];
  private readonly shell: THREE.Group;
  private readonly head = new THREE.Group();

  constructor(kit: Kit, private readonly wall: Wall) {
    const skin = stoneSurface(kit);
    skin.map.repeat.set(2, 2);
    skin.bump.repeat.set(2, 2);
    const flesh = new THREE.MeshPhysicalMaterial({ map: skin.map, bumpMap: skin.bump, bumpScale: 0.5, color: 0xffe0b4, roughness: 0.38, clearcoat: 0.5, clearcoatRoughness: 0.35 });

    const g = new THREE.SphereGeometry(1, 28, 16);
    const at = g.getAttribute('position');
    for (let i = 0; i < at.count; i += 1) {
      const z = at.getZ(i);
      const y = at.getY(i);
      const taper = z < 0 ? 1 - 0.62 * z * z : 1 - 0.32 * z * z;
      const neck = Math.max(0, z - 0.35);
      at.setXYZ(i, at.getX(i) * 0.115 * taper * (y < -0.2 ? 1.25 : 1), Math.max(-0.02, y * 0.09 * taper + 0.05) + neck * neck * 0.22, z * 0.44);
    }
    g.computeVertexNormals();
    this.foot = new THREE.Mesh(g, flesh);
    this.foot.castShadow = true;
    this.footRest = new Float32Array(at.array);
    this.group.add(this.foot);

    const eye = new THREE.MeshStandardMaterial({ map: skin.map, color: 0x2a211b, roughness: 0.15 });
    for (const [x, long, thin, tilt] of [[-0.045, 0.2, 0.0085, -0.28], [0.045, 0.2, 0.0085, 0.28], [-0.035, 0.07, 0.006, -0.5], [0.035, 0.07, 0.006, 0.5]]) {
      const stalk = new THREE.Group();
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(thin * 0.75, thin * 1.7, long, 8).translate(0, long / 2, 0), flesh);
      stem.castShadow = true;
      stalk.add(stem);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(long > 0.1 ? 0.018 : 0.009, 10, 8), long > 0.1 ? eye : flesh);
      ball.position.y = long;
      stalk.add(ball);
      stalk.position.set(x, long > 0.1 ? 0.03 : -0.02, long > 0.1 ? 0 : 0.05);
      stalk.rotation.set(long > 0.1 ? 0.42 : 1.35, 0, -tilt);
      this.stalks.push(stalk);
      this.head.add(stalk);
    }
    this.group.add(this.head);

    const coat = shellSurface(kit);
    const shellMesh = new THREE.Mesh(shellGeometry(0.19), new THREE.MeshPhysicalMaterial({ map: coat.map, bumpMap: coat.bump, bumpScale: 1.4, roughness: 0.34, clearcoat: 0.7, clearcoatRoughness: 0.25, side: THREE.DoubleSide }));
    shellMesh.castShadow = true;
    shellMesh.receiveShadow = true;
    shellMesh.rotation.set(2.5, 0, 0.16);
    this.shell = new THREE.Group();
    this.shell.add(shellMesh);
    this.shell.position.set(-0.045, 0.31, -0.07);
    this.group.add(this.shell);
    this.group.scale.setScalar(1.35);
  }

  reset(u: number, v: number): void {
    this.u = u;
    this.v = v;
    this.mood = 'asleep';
    this.heading = 0.4;
    this.speed = 0;
    this.out = 0;
    this.shelter = 0;
    this.pose(0, 1);
  }

  settle(field: MossField, dt: number): void { this.ride += (field.heightAt(this.u, this.v) * 0.85 - this.ride) * ease(4, dt); }

  /** Out and moving: it is leaving a trail. */
  get gliding(): boolean { return this.speed > 0.15 && this.out > 0.4; }

  distance(u: number, v: number): number { return Math.hypot(this.u - u, this.v - v); }

  update(w: SnailWorld): void {
    const { dt } = w;
    const near = this.distance(w.playerU, w.playerV);
    const homeward = Math.hypot(HOME.u - this.u, HOME.v - this.v);
    let goalU = this.u;
    let goalV = this.v;
    let stop = 0.1;
    let pace = 0;
    let wantOut = 1;

    if (this.mood === 'asleep') {
      wantOut = 0;
    } else if (this.mood === 'abed') {
      wantOut = 0.08;
    } else if (w.sheltering && near < 2.4) {
      this.mood = 'tucked';
      goalU = w.playerU;
      goalV = w.playerV;
      stop = 0.62;
      pace = 1.3;
      wantOut = 0.62;
    } else if (w.need === 'night' || w.evening) {
      this.mood = 'roaming';
      goalU = HOME.u;
      goalV = HOME.v;
      stop = 0.12;
      pace = 1.15;
      if (homeward < 0.2) this.mood = 'abed';
    } else if (w.need !== null && w.shade) {
      // It knows what a leaf is for.
      goalU = w.shade.u + 0.35;
      goalV = w.shade.v - 0.15;
      stop = 0.3;
      pace = 1.25;
      const under = Math.hypot(goalU - this.u, goalV - this.v) < 0.45;
      this.mood = under ? 'shaded' : 'roaming';
      wantOut = under ? 0.4 : 0.8;
    } else if (w.need !== null) {
      this.mood = 'hiding';
      wantOut = 0.06;
    } else {
      this.mood = 'roaming';
      if (w.lead && near < 5) {
        goalU = w.lead.u;
        goalV = w.lead.v;
        stop = 0.7;
        pace = 0.8;
      } else if (near > 1.25) {
        goalU = w.playerU;
        goalV = w.playerV;
        stop = 1.2;
        pace = near < 9 ? 1 : 0.6;
      }
    }

    const du = goalU - this.u;
    const dv = goalV - this.v;
    const far = Math.hypot(du, dv);
    // It glides on moss and is slow on bare stone.
    const ground = mix(0.42, 1, clamp(w.field.coverAt(this.u, this.v) * 1.3, 0, 1));
    const wanted = far > stop && this.out > 0.5 ? pace * ground : 0;
    this.speed += (wanted - this.speed) * ease(2.2, dt);
    if (far > stop) {
      let turn = Math.atan2(dv, du) + (noise2(w.time * 0.4, 0, 3) - 0.5) * 0.7 - this.heading;
      while (turn > Math.PI) turn -= Math.PI * 2;
      while (turn < -Math.PI) turn += Math.PI * 2;
      this.heading += turn * ease(1.8, dt);
    }
    const drive = far > stop * 0.8 ? this.speed : this.speed * 0.2;
    this.u = clamp(this.u + Math.cos(this.heading) * drive * dt, -REACH, REACH);
    this.v = clamp(this.v + Math.sin(this.heading) * drive * dt, 0.7, landmarks.farEdge(this.u) - 0.3);
    this.out += (wantOut - this.out) * ease(wantOut > this.out ? 1.5 : 3, dt);
    this.settle(w.field, dt);
    this.stretch = (this.stretch + this.speed * dt * 5) % (Math.PI * 200);
    this.pose(w.time, ease(6, dt));
  }

  /** Alive on the title and end screens, going nowhere. */
  rest(dt: number, time: number): void {
    const wanted = this.mood === 'asleep' || this.mood === 'abed' ? 0.06 : 0.85;
    this.out += (wanted - this.out) * ease(1, dt);
    this.speed = 0;
    this.pose(time, 1);
  }

  private pose(time: number, settle: number): void {
    seat(this.group, this.wall, this.u, this.v, this.heading, 0.07 + this.ride, settle);
    const at = this.foot.geometry.getAttribute('position');
    const long = mix(0.42, 1, this.out);
    const wave = 0.03 * Math.min(1, this.speed * 2);
    for (let i = 0; i < at.count; i += 1) {
      const z = this.footRest[i * 3 + 2];
      const ripple = 1 + Math.sin(z * 26 - this.stretch) * wave;
      at.setXYZ(i, this.footRest[i * 3] * mix(0.8, 1, this.out), this.footRest[i * 3 + 1] * ripple * mix(0.7, 1, this.out), z * long * (1 + Math.sin(this.stretch * 0.5) * wave * 1.4));
    }
    at.needsUpdate = true;
    this.head.position.set(0, 0.125 * mix(0.6, 1, this.out), 0.4 * long);
    this.head.scale.setScalar(Math.max(0.001, clamp((this.out - 0.12) * 1.6, 0, 1)));
    for (let i = 0; i < this.stalks.length; i += 1) {
      const tall = i < 2;
      this.stalks[i].rotation.x = (tall ? 0.42 : 1.35) + Math.sin(time * 1.3 + i * 2) * 0.14;
      this.stalks[i].scale.y = 1 + Math.sin(time * 0.9 + i * 1.7) * 0.08;
    }
    this.shell.position.y = mix(0.24, 0.31, this.out) + Math.sin(this.stretch) * 0.006;
    this.shell.rotation.z = Math.sin(this.stretch * 0.5) * 0.05;
    this.shell.rotation.x = Math.sin(time * 0.8) * 0.02;
  }
}
