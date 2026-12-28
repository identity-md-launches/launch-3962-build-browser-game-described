// Tiny flowers. Set in dry weather they stand as closed buds and wait. When it
// rains they open, one after another, outward from the moss that made them.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { flatUv, leafMaterial, thin } from './foliage';
import { makeRng } from './noise';
import type { Shared } from './mossy';
import type { Wall, WallPoint } from './wall';

export const MOST_FLOWERS = 560;
const HUES = [0xffffff, 0xffd9ea, 0xfff0a8, 0xd9d2ff, 0xffb9c9, 0xcfeaff];

export interface Flower {
  u: number; v: number; grown: number; open: number; wait: number; opening: boolean;
  /** The middle of the open flower. */
  at: THREE.Vector3;
  /** A bee has been. */
  visited: boolean;
}

function geometry(): THREE.BufferGeometry {
  const p: number[] = [];
  const c: number[] = [];
  const f: number[] = [];
  const n: number[] = [];
  const tri = (pts: number[][], shade: number[], fold: number[], white: number) => {
    for (let k = 0; k < 3; k += 1) {
      p.push(...pts[k]);
      n.push(pts[k][0] * 2, 0.9, pts[k][2] * 2);
      c.push(...(white > 0 ? [shade[k], shade[k], shade[k]] : [0.36, 0.5, 0.16]));
      f.push(fold[k], white);
    }
  };
  for (const a of [0, 2.1, 4.2]) {
    const x = Math.cos(a) * 0.03;
    const z = Math.sin(a) * 0.03;
    tri([[x, 0, z], [-x, 0, -z], [0, 1, 0]], [1, 1, 1], [0, 0, 0], 0);
  }
  for (const a of [0.4, 3.4]) tri([[0, 0.3, 0], [Math.cos(a) * 0.2, 0.5, Math.sin(a) * 0.2], [Math.cos(a + 0.5) * 0.12, 0.44, Math.sin(a + 0.5) * 0.12]], [1, 1, 1], [0, 0, 0], 0);
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2;
    const at = (turn: number, r: number, y: number) => [Math.cos(a + turn) * r, 1 + y, Math.sin(a + turn) * r];
    const root = at(0, 0.03, 0);
    // Narrow at the heart, broad at the shoulder, and round at the end.
    const waistL = at(-0.36, 0.17, 0.03);
    const waistR = at(0.36, 0.17, 0.03);
    const wideL = at(-0.43, 0.36, 0.06);
    const wideR = at(0.43, 0.36, 0.06);
    const endL = at(-0.2, 0.49, 0.03);
    const endR = at(0.2, 0.49, 0.03);
    const tip = at(0, 0.52, 0.015);
    tri([root, waistR, waistL], [0.7, 0.86, 0.86], [0, 0.17, 0.17], 1);
    tri([waistL, waistR, wideR], [0.86, 0.86, 0.97], [0.17, 0.17, 0.36], 1);
    tri([waistL, wideR, wideL], [0.86, 0.97, 0.97], [0.17, 0.36, 0.36], 1);
    tri([wideL, wideR, endR], [0.97, 0.97, 1.04], [0.36, 0.36, 0.49], 1);
    tri([wideL, endR, endL], [0.97, 1.04, 1.04], [0.36, 0.49, 0.49], 1);
    tri([endL, endR, tip], [1.04, 1.04, 1.06], [0.49, 0.49, 0.5], 1);
  }
  const g = new THREE.BufferGeometry();
  const heart = new THREE.IcosahedronGeometry(0.085, 1).scale(1, 0.7, 1).translate(0, 1.03, 0);
  const hp = heart.getAttribute('position');
  for (let i = 0; i < hp.count; i += 1) { p.push(hp.getX(i), hp.getY(i), hp.getZ(i)); n.push(0, 1, 0); c.push(1, 0.72, 0.16); f.push(0, 0); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  g.setAttribute('aFold', new THREE.Float32BufferAttribute(f, 2));
  return flatUv(g, 1.6);
}

export class Flowers {
  readonly mesh: THREE.InstancedMesh;
  readonly all: Flower[] = [];
  private readonly state: THREE.InstancedBufferAttribute;
  private readonly hue: THREE.InstancedBufferAttribute;
  private readonly rand = makeRng(17);
  private readonly point: WallPoint = { position: new THREE.Vector3(), normal: new THREE.Vector3() };
  /** Told each time a flower opens: how far along the scale it sits, and where. */
  onOpen: (order: number, at: THREE.Vector3) => void = () => {};

  constructor(kit: Kit, private readonly wall: Wall, shared: Shared) {
    const g = geometry();
    this.state = new THREE.InstancedBufferAttribute(new Float32Array(MOST_FLOWERS * 2), 2);
    this.state.setUsage(THREE.DynamicDrawUsage);
    this.hue = new THREE.InstancedBufferAttribute(new Float32Array(MOST_FLOWERS * 3), 3);
    g.setAttribute('aState', this.state);
    g.setAttribute('aHue', this.hue);
    const material = leafMaterial(kit, 'petal', { roughness: 0.55 });
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = shared.time;
      shader.uniforms.uWind = shared.wind;
      shader.vertexShader = `attribute vec2 aFold;\nattribute vec2 aState;\nattribute vec3 aHue;\nuniform float uTime;\nuniform float uWind;\nvarying vec3 vHue;\n${shader.vertexShader}`.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        float open = aState.y;
        vHue = mix(vec3(1.0), mix(aHue * vec3(0.62, 0.78, 0.5), aHue, open), aFold.y);
        transformed.xz *= mix(1.0, mix(0.2, 1.0, open), step(0.01, aFold.x));
        transformed.y += (1.0 - open) * aFold.x * 0.85 - open * open * aFold.x * 0.1;
        transformed *= aState.x;
        transformed.x += sin(uTime * 1.9 + instanceMatrix[3].x * 5.0 + instanceMatrix[3].y * 3.0) * (0.04 + uWind * 0.14) * position.y * aState.x;`);
      shader.fragmentShader = `varying vec3 vHue;\n${thin(shader.fragmentShader)}`
        .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= vHue;');
    };
    this.mesh = new THREE.InstancedMesh(g, material, MOST_FLOWERS);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
  }

  clear(): void {
    this.all.length = 0;
    this.mesh.count = 0;
  }

  get opened(): number {
    let n = 0;
    for (const f of this.all) if (f.opening) n += 1;
    return n;
  }

  /** Room for another here? */
  clearOf(u: number, v: number, gap: number): boolean {
    for (const f of this.all) if (Math.abs(f.u - u) < gap && Math.hypot(f.u - u, f.v - v) < gap) return false;
    return this.all.length < MOST_FLOWERS;
  }

  plant(u: number, v: number, palette: number): boolean {
    if (!this.clearOf(u, v, 0.2)) return false;
    const i = this.all.length;
    this.wall.at(u, v, this.point);
    const way = this.point.normal.clone();
    way.y += 0.55;
    way.x += (this.rand() - 0.5) * 0.5;
    way.z += (this.rand() - 0.5) * 0.3;
    way.normalize();
    const turn = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), way).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.rand() * 6.3));
    const s = 0.24 + this.rand() * 0.12;
    this.mesh.setMatrixAt(i, new THREE.Matrix4().compose(this.point.position.clone().addScaledVector(this.point.normal, 0.16), turn, new THREE.Vector3(s, s, s)));
    this.mesh.instanceMatrix.needsUpdate = true;
    const hue = new THREE.Color(HUES[(palette + Math.floor(this.rand() * 2.6)) % HUES.length]);
    this.hue.setXYZ(i, hue.r, hue.g, hue.b);
    this.hue.needsUpdate = true;
    const at = this.point.position.clone().addScaledVector(this.point.normal, 0.16).addScaledVector(way, s);
    this.all.push({ u, v, grown: 0, open: 0, wait: 0, opening: false, at, visited: false });
    this.mesh.count = this.all.length;
    return true;
  }

  update(dt: number, rain: number, u: number, v: number): void {
    const wet = rain > 0.25;
    for (let i = 0; i < this.all.length; i += 1) {
      const f = this.all[i];
      f.grown += (1 - f.grown) * ease3(dt);
      if (!f.opening && wet) {
        if (f.wait <= 0) f.wait = 0.25 + Math.min(9, Math.hypot(f.u - u, f.v - v) * 0.45) + this.rand() * 0.7;
        f.wait -= dt;
        if (f.wait <= 0 && f.grown > 0.5) {
          f.opening = true;
          this.wall.at(f.u, f.v, this.point);
          this.onOpen(i, this.point.position);
        }
      }
      if (f.opening) f.open = Math.min(1, f.open + dt * 0.9);
      const o = f.open;
      const spring = o * o * (3 - 2 * o) + Math.sin(o * Math.PI) * 0.22;
      this.state.setXY(i, f.grown, spring);
    }
    if (this.all.length) this.state.needsUpdate = true;
  }
}

const ease3 = (dt: number): number => 1 - Math.exp(-3 * dt);
