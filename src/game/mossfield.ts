// Where the moss is. A grid laid over the wall: how much moss, how deep it is,
// how damp the stone is, and how fresh the growth. The same numbers are the
// texture the wall and the tufts are drawn from, so what grows is what is seen.
import * as THREE from 'three';
import { clamp, fbm2, smooth } from './noise';
import { SPAN, U0, V1, landmarks, REACH } from './wall';

const PER = 8;
export const FIELD_W = SPAN * PER;
export const FIELD_H = V1 * PER;

export class MossField {
  readonly cover = new Float32Array(FIELD_W * FIELD_H);
  readonly depth = new Float32Array(FIELD_W * FIELD_H);
  readonly damp = new Float32Array(FIELD_W * FIELD_H);
  /** How damp each place is on its way to being. New water darkens the stone slowly. */
  private readonly soak = new Float32Array(FIELD_W * FIELD_H);
  private readonly fresh = new Float32Array(FIELD_W * FIELD_H);
  private readonly open = new Uint8Array(FIELD_W * FIELD_H);
  private readonly bytes = new Uint8Array(FIELD_W * FIELD_H * 4);
  readonly texture: THREE.DataTexture;
  private room = 0;
  private covered = 0;
  private line = 0;
  private due = 0;

  constructor() {
    this.texture = new THREE.DataTexture(this.bytes, FIELD_W, FIELD_H, THREE.RGBAFormat, THREE.UnsignedByteType);
    this.texture.magFilter = THREE.LinearFilter;
    this.texture.minFilter = THREE.LinearFilter;
    for (let y = 0; y < FIELD_H; y += 1) {
      for (let x = 0; x < FIELD_W; x += 1) {
        const u = U0 + (x + 0.5) / PER;
        const v = (y + 0.5) / PER;
        const inside = Math.abs(u) < REACH + 0.6 && v > 0.45 && v < landmarks.farEdge(u);
        this.open[y * FIELD_W + x] = inside ? 1 : 0;
        if (inside) this.room += 1;
      }
    }
  }

  clear(): void {
    this.cover.fill(0);
    this.depth.fill(0);
    this.fresh.fill(0);
    this.damp.fill(0);
    this.covered = 0;
    for (let y = 0; y < FIELD_H; y += 1) {
      for (let x = 0; x < FIELD_W; x += 1) {
        const v = (y + 0.5) / PER;
        // Damp rises a little from the ground.
        this.soak[y * FIELD_W + x] = 0.5 * (1 - smooth(0.2, 1.7, v + fbm2(x * 0.12, 0, 2, 3) - 0.5));
      }
    }
  }

  /** Let the stone reach the dampness it is heading for at once, for the start of a day. */
  soakNow(): void { this.damp.set(this.soak); }

  /** A run of seeping water, from (u, v) down the wall. */
  seep(u: number, v: number, length: number, width: number): void {
    const r = Math.ceil((width + 0.8) * PER);
    const cx = (u - U0) * PER;
    for (let y = Math.max(0, Math.floor((v - length) * PER)); y < Math.min(FIELD_H, (v + 0.7) * PER); y += 1) {
      const vv = (y + 0.5) / PER;
      const fall = (v - vv) / length;
      const drift = (fbm2(vv * 0.8, u, 2, 41) - 0.5) * 1.3 * clamp(fall * 3, 0, 1);
      for (let x = Math.max(0, Math.floor(cx - r - 8)); x < Math.min(FIELD_W, cx + r + 8); x += 1) {
        const uu = U0 + (x + 0.5) / PER;
        const across = Math.abs(uu - u - drift) / (width * (0.55 + 0.7 * clamp(fall, 0, 1)));
        const ends = smooth(-0.7 / length, 0.02, fall) * (1 - smooth(0.65, 1, fall));
        const wet = (1 - smooth(0.45, 1.25, across + (fbm2(uu * 3, vv * 3, 2, 8) - 0.5) * 0.5)) * ends;
        const k = y * FIELD_W + x;
        this.soak[k] = Math.max(this.soak[k], wet);
      }
    }
  }

  /** Keep the stone round a point damp from now on. Moss spreads there by itself. */
  dampen(u: number, v: number, radius: number, amount: number): void {
    const x0 = Math.max(0, Math.floor((u - radius - U0) * PER));
    const x1 = Math.min(FIELD_W - 1, Math.ceil((u + radius - U0) * PER));
    const y0 = Math.max(0, Math.floor((v - radius) * PER));
    const y1 = Math.min(FIELD_H - 1, Math.ceil((v + radius) * PER));
    for (let y = y0; y <= y1; y += 1) {
      for (let x = x0; x <= x1; x += 1) {
        const k = y * FIELD_W + x;
        const wet = amount * (1 - smooth(0.45, 1, Math.hypot(U0 + (x + 0.5) / PER - u, (y + 0.5) / PER - v) / radius));
        if (this.open[k] && wet > this.soak[k]) this.soak[k] = wet;
      }
    }
  }

  private index(u: number, v: number): number {
    const x = clamp(Math.floor((u - U0) * PER), 0, FIELD_W - 1);
    const y = clamp(Math.floor(v * PER), 0, FIELD_H - 1);
    return y * FIELD_W + x;
  }

  coverAt(u: number, v: number): number { return this.cover[this.index(u, v)]; }
  /** How far the moss stands off the stone here. */
  heightAt(u: number, v: number): number {
    const k = this.index(u, v);
    return smooth(0.3, 0.9, this.cover[k]) * (0.1 + 0.17 * this.depth[k]);
  }
  /** Is there any moss in this stretch? */
  any(u0: number, u1: number, v0: number, v1: number): boolean {
    for (let v = v0 - 0.1; v <= v1 + 0.1; v += 0.12) for (let u = u0 - 0.1; u <= u1 + 0.1; u += 0.12) if (this.cover[this.index(u, v)] > 0.2) return true;
    return false;
  }
  dampAt(u: number, v: number): number { return this.damp[this.index(u, v)]; }

  private raise(k: number, cover: number, depth: number, fresh: number): void {
    const before = this.cover[k];
    if (cover > before) {
      this.cover[k] = cover;
      this.fresh[k] = Math.min(1, this.fresh[k] + (cover - before) * 1.6 * fresh);
      if (before < 0.5 && cover >= 0.5) this.covered += 1;
    }
    if (depth > this.depth[k]) this.depth[k] = depth;
  }

  /** Moss creeps in around a point. `amount` is how much is added at the middle. */
  grow(u: number, v: number, radius: number, amount: number, deepen: number): void {
    const x0 = Math.max(0, Math.floor((u - radius - U0) * PER));
    const x1 = Math.min(FIELD_W - 1, Math.ceil((u + radius - U0) * PER));
    const y0 = Math.max(0, Math.floor((v - radius) * PER));
    const y1 = Math.min(FIELD_H - 1, Math.ceil((v + radius) * PER));
    for (let y = y0; y <= y1; y += 1) {
      for (let x = x0; x <= x1; x += 1) {
        const k = y * FIELD_W + x;
        if (!this.open[k]) continue;
        const uu = U0 + (x + 0.5) / PER;
        const vv = (y + 0.5) / PER;
        const ragged = (fbm2(uu * 1.7, vv * 1.7, 3, 61) - 0.5) * 0.7;
        const d = Math.hypot(uu - u, vv - v) / radius + ragged;
        if (d >= 1) continue;
        const near = 1 - smooth(0.35, 1, d);
        this.raise(k, Math.min(1, this.cover[k] + amount * near), Math.min(1, this.depth[k] + deepen * near), 1);
      }
    }
  }

  /** The moss spreads by itself, slowly, and faster where it is damp or raining. */
  update(dt: number, rain: number): void {
    this.due += dt * 40;
    while (this.due >= 1) {
      this.due -= 1;
      this.line = (this.line + 1) % FIELD_H;
      const y = this.line;
      const step = FIELD_H / 40;
      for (let x = 1; x < FIELD_W - 1; x += 1) {
        const k = y * FIELD_W + x;
        const c = this.cover[k];
        this.fresh[k] = Math.max(0, this.fresh[k] - step * 0.13);
        this.damp[k] += (this.soak[k] - this.damp[k]) * Math.min(1, step * 0.22);
        if (!this.open[k] || c >= 1) {
          if (c >= 1 && this.depth[k] < 1) this.depth[k] = Math.min(1, this.depth[k] + step * (0.002 + 0.02 * this.damp[k] + rain * 0.006));
          continue;
        }
        const beside = Math.max(this.cover[k - 1], this.cover[k + 1], y > 0 ? this.cover[k - FIELD_W] : 0, y < FIELD_H - 1 ? this.cover[k + FIELD_W] : 0);
        if (beside < 0.62) continue;
        const wet = clamp(this.damp[k] + rain * 0.45, 0, 1);
        this.raise(k, Math.min(1, c + step * (0.003 + wet * 0.075)), this.depth[k], 0.5);
      }
    }
    for (let k = 0; k < this.cover.length; k += 1) {
      const b = k * 4;
      this.bytes[b] = this.cover[k] * 255;
      this.bytes[b + 1] = this.depth[k] * 255;
      this.bytes[b + 2] = this.damp[k] * 255;
      this.bytes[b + 3] = this.fresh[k] * 255;
    }
    this.texture.needsUpdate = true;
  }

  /** How much of the wall is green, 0 to 1. */
  get share(): number { return this.covered / this.room; }
}
