// Pockets of earth between the stones, and what grows in them. A seed set in one
// comes up over most of a minute, faster in rain: stems first, then leaves, then
// flowers. It keeps the stone about it damp, so moss closes in by itself, and
// once it is grown the snail can shelter under it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { MossField } from './mossfield';
import { flatUv, leafMaterial, thin } from './foliage';
import type { Shared } from './mossy';
import { clamp, makeRng, mix, noise2, smooth } from './noise';
import { turfSurface } from './textures';
import { landmarks, type Wall, type WallPoint } from './wall';

export type PlantKind = 'wallflower' | 'harebell' | 'strawberry';
type Level = 'lower' | 'ledge' | 'coping';
type V3 = [number, number, number];

const POCKETS: Array<[u: number, level: Level]> = [
  [-14.9, 'ledge'], [-12.1, 'coping'], [-10.3, 'ledge'], [-7.4, 'lower'], [-5.3, 'ledge'],
  [-5.0, 'coping'], [1.9, 'ledge'], [3.3, 'lower'], [5.9, 'coping'], [8.5, 'ledge'], [11.9, 'coping'],
];
const KINDS: PlantKind[] = ['wallflower', 'harebell', 'strawberry'];
/** Seconds from seed to flower in dry weather. Rain more than halves it. */
const SEASON = 48;

export interface Pocket {
  id: number; u: number; v: number; kind: PlantKind;
  planted: boolean;
  /** Set today, not grown again from yesterday. */
  today: boolean;
  /** 0 a seed, 1 in full flower. */
  grow: number;
  grown: boolean;
  at: THREE.Vector3;
}

/** Collects small leaves and petals. Each piece knows when it is born and the point it opens from. */
class Cutting {
  private readonly position: number[] = [];
  private readonly normal: number[] = [];
  private readonly colour: number[] = [];
  private readonly anchor: number[] = [];
  private readonly born: number[] = [];

  tri(a: V3, b: V3, c: V3, ca: V3, cb: V3, cc: V3, from: V3, born: number, face: V3 = [0, 0.9, 0.42]): void {
    this.position.push(...a, ...b, ...c);
    this.colour.push(...ca, ...cb, ...cc);
    for (let k = 0; k < 3; k += 1) { this.normal.push(...face); this.anchor.push(...from); this.born.push(born); }
  }

  /** A stem that lengthens from its foot: every joint opens from the one below. */
  stem(at: (t: number) => V3, joints: number, wide: number, colour: V3, from: number, to: number): void {
    for (let i = 0; i < joints; i += 1) {
      const p = at(i / joints);
      const q = at((i + 1) / joints);
      const w = wide * (1 - 0.55 * (i / joints));
      const born = mix(from, to, i / joints);
      for (const [x, z] of [[w, 0], [0, w]]) {
        const l: V3 = [p[0] - x, p[1], p[2] - z];
        const r: V3 = [p[0] + x, p[1], p[2] + z];
        const l2: V3 = [q[0] - x * 0.9, q[1], q[2] - z * 0.9];
        const r2: V3 = [q[0] + x * 0.9, q[1], q[2] + z * 0.9];
        this.tri(l, r, r2, colour, colour, colour, p, born);
        this.tri(l, r2, l2, colour, colour, colour, p, born);
      }
    }
  }

  /** A leaf folded along its rib. */
  leaf(root: V3, turn: number, long: number, wide: number, rise: number, colour: V3, born: number, from: V3 = root): void {
    const c = Math.cos(turn);
    const s = Math.sin(turn);
    const middle: V3 = [root[0] + c * long * 0.5, root[1] + rise, root[2] + s * long * 0.5];
    const left: V3 = [middle[0] - s * wide, middle[1] + wide * 0.45, middle[2] + c * wide];
    const right: V3 = [middle[0] + s * wide, middle[1] + wide * 0.45, middle[2] - c * wide];
    const tip: V3 = [root[0] + c * long, root[1] + rise * 0.55, root[2] + s * long];
    const deep: V3 = [colour[0] * 0.6, colour[1] * 0.66, colour[2] * 0.6];
    const lit: V3 = [colour[0] * 1.2, colour[1] * 1.15, colour[2]];
    this.tri(root, right, middle, deep, colour, deep, from, born);
    this.tri(root, middle, left, deep, deep, lit, from, born);
    this.tri(middle, right, tip, deep, colour, lit, from, born);
    this.tri(middle, tip, left, deep, lit, lit, from, born);
  }

  /** An open flower facing `way`. */
  flower(at: V3, way: THREE.Vector3, size: number, petals: number, colour: V3, heart: V3, born: number): void {
    const side = new THREE.Vector3(1, 0, 0.3).cross(way).normalize();
    const over = way.clone().cross(side);
    const put = (a: number, r: number, h: number): V3 => {
      const x = Math.cos(a) * r * size;
      const y = Math.sin(a) * r * size;
      return [at[0] + side.x * x + over.x * y + way.x * h * size, at[1] + side.y * x + over.y * y + way.y * h * size, at[2] + side.z * x + over.z * y + way.z * h * size];
    };
    const face: V3 = [way.x * 0.7, 0.5 + way.y * 0.5, way.z * 0.7 + 0.2];
    const base: V3 = [colour[0] * 0.72, colour[1] * 0.62, colour[2] * 0.6];
    const spread = (Math.PI / petals) * 1.08;
    for (let i = 0; i < petals; i += 1) {
      const a = (i / petals) * Math.PI * 2;
      const root = put(a, 0.08, 0);
      const rim: V3[] = [[-0.86, 0.58, 0.17], [-0.66, 0.88, 0.2], [-0.2, 1.0, 0.15], [0.2, 1.0, 0.15], [0.66, 0.88, 0.2], [0.86, 0.58, 0.17]].map(([turn, out, high]) => put(a + spread * turn, out, high));
      for (let k = 0; k < rim.length - 1; k += 1) this.tri(root, rim[k], rim[k + 1], base, colour, colour, at, born, face);
    }
    for (let i = 0; i < 5; i += 1) this.tri(put((i / 5) * 6.283, 0.2, 0.1), put(((i + 1) / 5) * 6.283, 0.2, 0.1), put(0, 0, 0.26), heart, heart, heart, at, born, face);
  }

  /** A round of rings hung from a point: a bell, or a berry when it closes again. */
  hung(at: V3, rings: Array<[r: number, down: number]>, sides: number, shade: (ring: number, side: number) => V3, born: number, teeth = 0): void {
    const put = (n: number, k: number): V3 => {
      const [r, down] = rings[n];
      const a = (k / sides) * Math.PI * 2;
      return [at[0] + Math.cos(a) * r, at[1] - down - (n === rings.length - 1 ? (k % 2) * teeth : 0), at[2] + Math.sin(a) * r];
    };
    for (let n = 0; n < rings.length - 1; n += 1) {
      for (let k = 0; k < sides; k += 1) {
        const a = ((k + 0.5) / sides) * Math.PI * 2;
        const face: V3 = [Math.cos(a) * 0.8, 0.45, Math.sin(a) * 0.8];
        this.tri(put(n, k), put(n + 1, k), put(n, k + 1), shade(n, k), shade(n + 1, k), shade(n, k + 1), at, born, face);
        this.tri(put(n, k + 1), put(n + 1, k), put(n + 1, k + 1), shade(n, k + 1), shade(n + 1, k), shade(n + 1, k + 1), at, born, face);
      }
    }
  }

  finish(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.position, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.normal, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.colour, 3));
    g.setAttribute('aAnchor', new THREE.Float32BufferAttribute(this.anchor, 3));
    g.setAttribute('aBorn', new THREE.Float32BufferAttribute(this.born, 1));
    return flatUv(g, 3.4);
  }
}

function wallflower(): THREE.BufferGeometry {
  const cut = new Cutting();
  const rand = makeRng(61);
  const green: V3 = [0.2, 0.36, 0.12];
  for (let s = 0; s < 7; s += 1) {
    const a = s * 2.4;
    const out = s === 0 ? 0.1 : 0.42 + rand() * 0.36;
    const high = s === 0 ? 1.95 : 1.2 + rand() * 0.6;
    const at = (t: number): V3 => [Math.cos(a) * out * t ** 1.4, high * t, Math.sin(a) * out * t ** 1.4];
    cut.stem(at, 7, 0.026, [0.3, 0.34, 0.14], 0.02 + s * 0.025, 0.5);
    for (let k = 0; k < 11; k += 1) {
      const t = 0.1 + k * 0.075;
      cut.leaf(at(t), k * 2.2 + s, 0.46 * (1.15 - t * 0.6), 0.055, 0.17, green, 0.14 + t * 0.42);
    }
    const [x, y, z] = at(1);
    for (let k = 0; k < 9; k += 1) {
      const b = k * 2.4;
      const r = k === 0 ? 0 : 0.1 + 0.1 * Math.sqrt(k / 9);
      const way = new THREE.Vector3(Math.cos(b) * r * 4.6, 0.75 - k * 0.05, Math.sin(b) * r * 4.6 + 0.12).normalize();
      const warm = rand();
      cut.flower([x + Math.cos(b) * r, y + 0.1 - k * 0.018, z + Math.sin(b) * r], way, 0.125, 4, [1.05, mix(0.4, 0.72, warm), mix(0.04, 0.12, warm)], [0.5, 0.24, 0.04], 0.6 + k * 0.022 + s * 0.008);
    }
  }
  return cut.finish();
}

function harebell(): THREE.BufferGeometry {
  const cut = new Cutting();
  const rand = makeRng(62);
  const green: V3 = [0.24, 0.42, 0.16];
  for (let k = 0; k < 16; k += 1) cut.leaf([0, 0.02, 0], k * 2.4, 0.3 + rand() * 0.25, 0.075, 0.14, green, 0.04 + k * 0.012);
  for (let s = 0; s < 9; s += 1) {
    const a = s * 2.4 + 0.5;
    const out = 0.28 + rand() * 0.42;
    const high = 1.15 + rand() * 0.75;
    const at = (t: number): V3 => [Math.cos(a) * out * t * t * 1.3, high * (t - 0.12 * t ** 4), Math.sin(a) * out * t * t * 1.3];
    cut.stem(at, 9, 0.014, [0.28, 0.4, 0.2], 0.05 + s * 0.02, 0.54);
    for (let k = 0; k < 5; k += 1) cut.leaf(at(0.2 + k * 0.13), k * 2.6 + s, 0.34, 0.022, 0.12, green, 0.26 + k * 0.06);
    for (let k = 0; k < 3; k += 1) {
      const [x, y, z] = at(1 - k * 0.13);
      const b = a + (k - 1) * 1.5;
      const hang: V3 = [x + Math.cos(b) * 0.15 * (k > 0 ? 1 : 0.5), y - 0.03, z + Math.sin(b) * 0.15 * (k > 0 ? 1 : 0.5)];
      cut.stem((t) => [mix(x, hang[0], t), y + 0.05 * Math.sin(t * 3.1) - 0.03 * t, mix(z, hang[2], t)], 3, 0.009, [0.3, 0.38, 0.26], 0.55, 0.64);
      const tone = 0.86 + rand() * 0.3;
      cut.hung(hang, [[0.012, 0], [0.085, 0.03], [0.105, 0.13], [0.17, 0.235]], 10, (ring) => [mix(0.2, 0.52, ring / 3) * tone, mix(0.2, 0.5, ring / 3) * tone, mix(0.62, 1.08, ring / 3) * tone], 0.64 + k * 0.05 + s * 0.01, 0.045);
    }
  }
  return cut.finish();
}

function strawberry(): THREE.BufferGeometry {
  const cut = new Cutting();
  const rand = makeRng(63);
  const green: V3 = [0.2, 0.42, 0.11];
  for (let s = 0; s < 14; s += 1) {
    const a = s * 2.4;
    const out = 0.22 + 0.62 * Math.sqrt(s / 14);
    const high = 0.75 - 0.4 * (s / 14) + rand() * 0.15;
    const at = (t: number): V3 => [Math.cos(a) * out * t, high * Math.sin(t * 1.6), Math.sin(a) * out * t];
    cut.stem(at, 5, 0.015, [0.4, 0.34, 0.16], 0.02 + s * 0.02, 0.26 + s * 0.02);
    const tip = at(1);
    for (const turn of [-1.15, 0, 1.15]) cut.leaf(tip, a + turn, 0.36, 0.145, 0.07, green, 0.28 + s * 0.02);
  }
  for (let s = 0; s < 6; s += 1) {
    const a = s * 1.05 + 0.3;
    const at = (t: number): V3 => [Math.cos(a) * 0.55 * t, 0.85 * Math.sin(t * 1.9), Math.sin(a) * 0.55 * t];
    cut.stem(at, 6, 0.012, [0.36, 0.4, 0.18], 0.4, 0.56);
    cut.flower(at(1), new THREE.Vector3(Math.cos(a) * 0.5, 0.8, Math.sin(a) * 0.5 + 0.35).normalize(), 0.12, 5, [1, 1, 0.96], [0.95, 0.7, 0.12], 0.56 + s * 0.015);
  }
  for (let s = 0; s < 8; s += 1) {
    const a = s * 0.79 + 0.1;
    const out = 0.62 + rand() * 0.24;
    const at = (t: number): V3 => [Math.cos(a) * out * t, 0.62 * Math.sin(t * 2.45), Math.sin(a) * out * t];
    cut.stem(at, 7, 0.01, [0.42, 0.36, 0.16], 0.46, 0.64);
    cut.hung(at(1), [[0.01, -0.01], [0.085, 0.025], [0.09, 0.08], [0.055, 0.15], [0.004, 0.19]], 9, (ring, k) => (ring === 0 ? [0.3, 0.45, 0.12] : (ring + k) % 3 === 0 ? [1, 0.3, 0.12] : [0.86, 0.05, 0.05]), 0.7 + s * 0.015);
  }
  return cut.finish();
}

const OPENING = `
  float awake = smoothstep(aBorn, aBorn + 0.15, aGrow);
  transformed = aAnchor + (transformed - aAnchor) * awake * (1.0 + 0.18 * sin(awake * 3.1416));
  float breeze = sin(uTime * 1.5 + instanceMatrix[3].x * 2.0) + 0.5 * sin(uTime * 3.1 + instanceMatrix[3].x + transformed.y * 2.0);
  transformed.xz += vec2(breeze, breeze * 0.4) * (0.012 + uWind * 0.035) * transformed.y * transformed.y;`;

export class Plants {
  readonly group = new THREE.Group();
  readonly all: Pocket[] = [];
  private readonly meshes: Array<{ kind: PlantKind; mesh: THREE.InstancedMesh; grow: THREE.InstancedBufferAttribute; ids: number[] }> = [];
  private frame = 0;
  /** A plant has just come into flower. */
  onGrown: (pocket: Pocket) => void = () => {};

  constructor(kit: Kit, wall: Wall, private readonly shared: Shared) {
    const point: WallPoint = { position: new THREE.Vector3(), normal: new THREE.Vector3() };
    const up = new THREE.Vector3(0, 1, 0);
    const way = new THREE.Vector3();
    const turn = new THREE.Quaternion();
    const spin = new THREE.Quaternion();
    const matrix = new THREE.Matrix4();
    const one = new THREE.Vector3(1, 1, 1);

    // The earth: a dark crumbling heap in a gap between stones.
    const soil = new THREE.IcosahedronGeometry(1, 4);
    const at = soil.getAttribute('position');
    for (let i = 0; i < at.count; i += 1) {
      const x = at.getX(i);
      const z = at.getZ(i);
      const lump = 0.8 + 0.36 * noise2(x * 2.6 + 5, z * 2.6 + 5, 8) + 0.16 * noise2(x * 9 + 5, z * 9 + at.getY(i) * 7, 9);
      at.setXYZ(i, x * 0.44 * lump, at.getY(i) * 0.1 * lump + 0.01, z * 0.34 * lump);
    }
    const uv = soil.getAttribute('uv');
    for (let i = 0; i < at.count; i += 1) uv.setXY(i, at.getX(i) * 1.1, at.getZ(i) * 1.1);
    soil.computeVertexNormals();
    const turf = turfSurface(kit);
    const earth = new THREE.InstancedMesh(soil, new THREE.MeshStandardMaterial({ map: turf.map, bumpMap: turf.bump, bumpScale: 2, color: new THREE.Color(2.3, 1.2, 1.7), roughness: 1 }), POCKETS.length);
    earth.castShadow = true;
    earth.receiveShadow = true;
    const crumbs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.05, 0), earth.material, POCKETS.length * 9);
    crumbs.castShadow = true;
    const rand = makeRng(640);
    const spot = new THREE.Vector3();
    const size = new THREE.Vector3();

    const matrices = new Map<number, THREE.Matrix4>();
    POCKETS.forEach(([u, level], id) => {
      const v = level === 'lower' ? landmarks.lowerTop(u) * 0.52 : level === 'ledge' ? mix(landmarks.lowerTop(u), landmarks.ledgeBack(u), 0.62) : landmarks.crest(u) + 0.75;
      wall.at(u, v, point);
      turn.setFromUnitVectors(up, point.normal);
      earth.setMatrixAt(id, matrix.compose(spot.copy(point.position).addScaledVector(point.normal, 0.05), turn, size.set(1, 1, 1)));
      for (let k = 0; k < 9; k += 1) {
        const a = rand() * 6.3;
        wall.at(u + Math.cos(a) * (0.42 + rand() * 0.3), v + Math.sin(a) * (0.34 + rand() * 0.22), point);
        const s = 0.5 + rand() * 1.1;
        spin.setFromAxisAngle(way.set(rand() + 0.01, rand(), rand()).normalize(), rand() * 6);
        crumbs.setMatrixAt(id * 9 + k, matrix.compose(spot.copy(point.position).addScaledVector(point.normal, 0.05), spin, size.set(s, s * 0.8, s)));
      }
      wall.at(u, v, point);
      way.copy(point.normal).multiplyScalar(0.6);
      way.y += 0.8;
      turn.setFromUnitVectors(up, way.normalize());
      spin.setFromAxisAngle(up, id * 1.9);
      const stand = point.position.clone().addScaledVector(point.normal, 0.16);
      matrices.set(id, new THREE.Matrix4().compose(stand, turn.clone().multiply(spin), one));
      this.all.push({ id, u, v, kind: level === 'ledge' ? 'wallflower' : level === 'coping' ? 'harebell' : 'strawberry', planted: false, today: false, grow: 0, grown: false, at: stand });
    });
    this.group.add(earth, crumbs);

    for (const kind of KINDS) {
      const ids = this.all.filter((p) => p.kind === kind).map((p) => p.id);
      const g = kind === 'wallflower' ? wallflower() : kind === 'harebell' ? harebell() : strawberry();
      const grow = new THREE.InstancedBufferAttribute(new Float32Array(ids.length), 1);
      grow.setUsage(THREE.DynamicDrawUsage);
      g.setAttribute('aGrow', grow);
      const material = leafMaterial(kit, kind === 'strawberry' ? 'blade' : 'petal', { roughness: kind === 'strawberry' ? 0.5 : 0.6, relief: 0.7 });
      const shade = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
      const head = 'attribute vec3 aAnchor;\nattribute float aBorn;\nattribute float aGrow;\nuniform float uTime;\nuniform float uWind;\n';
      material.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = this.shared.time;
        shader.uniforms.uWind = this.shared.wind;
        shader.vertexShader = head + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n${OPENING}`);
        shader.fragmentShader = thin(shader.fragmentShader);
      };
      shade.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = this.shared.time;
        shader.uniforms.uWind = this.shared.wind;
        shader.vertexShader = head + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n${OPENING}`);
      };
      const mesh = new THREE.InstancedMesh(g, material, ids.length);
      mesh.customDepthMaterial = shade;
      ids.forEach((id, i) => { const m = matrices.get(id); if (m) mesh.setMatrixAt(i, m); });
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      mesh.visible = false;
      this.group.add(mesh);
      this.meshes.push({ kind, mesh, grow, ids });
    }
  }

  /** A new day. What was set yesterday comes up again by itself, part grown. */
  lay(again: number[]): void {
    for (const p of this.all) {
      p.planted = again.includes(p.id);
      p.today = false;
      p.grow = p.planted ? 0.3 : 0;
      p.grown = false;
    }
  }

  /** The nearest pocket with nothing in it. */
  empty(u: number, v: number): { pocket: Pocket; distance: number } | null { return this.nearest(u, v, (p) => !p.planted); }
  /** The nearest plant in flower. */
  shade(u: number, v: number): { pocket: Pocket; distance: number } | null { return this.nearest(u, v, (p) => p.grown); }

  private nearest(u: number, v: number, wanted: (p: Pocket) => boolean): { pocket: Pocket; distance: number } | null {
    let best: { pocket: Pocket; distance: number } | null = null;
    for (const p of this.all) {
      if (!wanted(p)) continue;
      const distance = Math.hypot(p.u - u, p.v - v);
      if (!best || distance < best.distance) best = { pocket: p, distance };
    }
    return best;
  }

  get grown(): Pocket[] { return this.all.filter((p) => p.grown); }
  get setToday(): number { return this.all.filter((p) => p.today).length; }

  update(dt: number, rain: number, field: MossField): void {
    this.frame += 1;
    for (const p of this.all) {
      if (!p.planted) continue;
      if (p.grow < 1) {
        p.grow = Math.min(1, p.grow + (dt / SEASON) * (1 + rain * 1.4));
        if (p.grow >= 0.94 && !p.grown) { p.grown = true; this.onGrown(p); }
      }
      // One plant in eight tends its ground each frame, for all eight.
      if (dt > 0 && (this.frame + p.id) % 8 === 0) {
        const reach = 0.4 + 1.7 * smooth(0, 1, p.grow);
        field.dampen(p.u, p.v - 0.1, reach * 0.8, 0.85);
        field.grow(p.u, p.v, reach, dt * 4, dt * 1.6);
      }
    }
    for (const m of this.meshes) {
      let any = false;
      m.ids.forEach((id, i) => { const p = this.all[id]; any = any || p.planted; m.grow.setX(i, clamp(p.grow, 0, 1)); });
      m.mesh.visible = any;
      m.grow.needsUpdate = true;
    }
  }
}
