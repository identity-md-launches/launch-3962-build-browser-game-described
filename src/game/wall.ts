// The shape of the old wall, and where everything on it is.
//
// The wall is one long sheet folded over itself: `u` runs along it and `v` runs
// up it, from the ground, up the lower face, in over the ledge, up the upper
// face, over the coping stones and a little way down the far side. Both are
// lengths, so the moss, the player and the snail all live in (u, v) and a step
// is the same size wherever it is taken. The dry-laid stones are pushed out of
// that sheet, stone by stone, with real gaps between them.
//
// One unit is about the width of a hand.
import * as THREE from 'three';
import { clamp, fbm2, makeRng, mix, noise2, smooth } from './noise';

export const U0 = -21;
export const U1 = 21;
export const V1 = 12;
export const SPAN = U1 - U0;
/** How far along the wall the moss can go. The ends run into the trees. */
export const REACH = 16.8;
const NU = 608;
const NV = 174;
const NS = 480;

export interface WallPoint {
  position: THREE.Vector3;
  /** The way the wall faces here, without the bumps of single stones. */
  normal: THREE.Vector3;
}

const bump = (x: number, centre: number, width: number): number => Math.exp(-(((x - centre) / width) ** 2));
/** A buttress leans out of the lower face here, which makes the ledge above it broad. */
const buttress = (u: number): number => 1.35 * smooth(-12.6, -11.5, u) * (1 - smooth(-7.6, -6.4, u)) + 0.6 * bump(u, 12.5, 2.2);

const lowerTop = (u: number): number => 3.05 + 0.28 * Math.sin(u * 0.31 + 1);
const ledgeBack = (u: number): number => lowerTop(u) + 0.8 + 0.35 * noise2(u * 0.4, 3, 5) + buttress(u);
/** Where the coping has slumped, the upper face is low and easy to climb. */
const crest = (u: number): number => ledgeBack(u) + 3.0 + 0.45 * Math.sin(u * 0.22 + 0.6) - 1.55 * bump(u, 5.6, 2.8);
const farEdge = (u: number): number => crest(u) + 2.55;

/** The line the foot of the wall follows. */
const plan = (u: number): number => 1.5 * Math.sin(u * 0.17) + 0.8 * Math.sin(u * 0.071 + 2);

export const landmarks = { lowerTop, ledgeBack, crest, farEdge };

/** Stones that fell out long ago and left a hollow. Row and rough place along the wall. */
const HOLLOWS: Array<[number, number]> = [[5, -3.4], [1, 9.6], [5, 14.5], [1, -15.6]];
/** The driest, deepest hollow: the snail's. */
export const HOME = { u: -3.4, v: 0 };

interface Row { joints: number[]; push: number[]; tiltU: number[]; tiltV: number[]; tone: THREE.Color[]; hollow: boolean[] }

const STONES = [0xb4ad9c, 0xbfb49d, 0xa5a39b, 0xc9bb9f, 0xacafab, 0xb9a688, 0x9b9a92, 0xcfc4ab];

function layRows(): Row[] {
  const rand = makeRng(4107);
  const rows: Row[] = [];
  for (let r = 0; r < 12; r += 1) {
    const flat = r === 3 || r >= 7;
    const row: Row = { joints: [], push: [], tiltU: [], tiltV: [], tone: [], hollow: [] };
    let u = U0 - rand() * 1.5;
    while (u < U1 + 0.1) {
      row.joints.push(u);
      const length = flat ? 1.5 + rand() * 1.6 : 0.85 + rand() * rand() * 2.4 + rand() * 0.4;
      const middle = u + length / 2;
      row.hollow.push(HOLLOWS.some(([at, where]) => at === r && where >= u && where < u + length));
      row.push.push((rand() - 0.42) * (flat ? 0.16 : 0.3));
      row.tiltU.push((rand() - 0.5) * 0.18);
      row.tiltV.push((rand() - 0.5) * 0.2);
      row.tone.push(new THREE.Color(STONES[Math.floor(rand() * STONES.length)]).multiplyScalar(0.82 + rand() * 0.32 + 0.04 * Math.sin(middle)));
      u += length;
    }
    row.joints.push(u);
    rows.push(row);
  }
  return rows;
}

export interface Wall {
  /** The point of the wall at (u, v), stones and all. */
  at(u: number, v: number, out: WallPoint): void;
  /** Which way up the wall (`v`) runs here. */
  up(u: number, v: number, out: THREE.Vector3): void;
  /** Which way along the wall (`u`) runs here. */
  along(u: number, out: THREE.Vector3): void;
  /** Which way the wall faces, level with the ground. An angle around y. */
  facing(u: number): number;
  /** The wall in lengths, for drawing. */
  geometry: THREE.BufferGeometry[];
}

export function buildWall(): Wall {
  const rows = layRows();
  const columns = NU + 1;
  const lines = NV + 1;
  const position = new Float32Array(columns * lines * 3);
  const base = new Float32Array(columns * lines * 3);
  const colour = new Float32Array(columns * lines * 3);
  const slope = new Float32Array(columns * lines);

  const hollow = rows[5].joints.findIndex((j, i) => j <= HOME.u && rows[5].joints[i + 1] > HOME.u);
  HOME.u = (rows[5].joints[hollow] + rows[5].joints[hollow + 1]) / 2;
  HOME.v = mix(ledgeBack(HOME.u), crest(HOME.u), 0.5);

  const tone = new THREE.Color();
  const profileY = new Float32Array(NS + 1);
  const profileZ = new Float32Array(NS + 1);
  const profileA = new Float32Array(NS + 1);
  for (let i = 0; i < columns; i += 1) {
    const u = U0 + (SPAN * i) / NU;
    const a1 = lowerTop(u);
    const a2 = ledgeBack(u);
    const a3 = crest(u);
    const a4 = farEdge(u);
    const turn = (plan(u + 0.05) - plan(u - 0.05)) / 0.1;
    const long = Math.hypot(1, turn);
    const nx = -turn / long;
    const nz = 1 / long;

    // Walk up the outline of the wall at this place.
    let y = -0.45;
    let z = buttress(u);
    const step = V1 / NS;
    for (let s = 0; s <= NS; s += 1) {
      const v = s * step;
      const r = 0.2;
      const onLedge = smooth(a1 - r, a1 + r, v) * (1 - smooth(a2 - r, a2 + r, v));
      const over = smooth(a3 - r * 1.6, a3 + r * 1.6, v);
      const down = smooth(a4 - 0.35, a4 + 0.35, v);
      let angle = mix(1.44, 0.08, onLedge);
      angle = mix(angle, 0.05, over);
      angle = mix(angle, -1.45, down);
      profileY[s] = y;
      profileZ[s] = z;
      profileA[s] = angle;
      y += Math.sin(angle) * step;
      z -= Math.cos(angle) * step;
    }

    for (let j = 0; j < lines; j += 1) {
      const v = (V1 * j) / NV;
      const s = (v / V1) * NS;
      const s0 = Math.min(NS - 1, Math.floor(s));
      const f = s - s0;
      const angle = mix(profileA[s0], profileA[s0 + 1], f);
      const py = mix(profileY[s0], profileY[s0 + 1], f);
      const pz = mix(profileZ[s0], profileZ[s0 + 1], f);
      const k = j * columns + i;

      // Which stone is this, and how far inside it?
      let q: number;
      let height: number;
      if (v < a1) { q = (v / a1) * 3; height = a1 / 3; } else if (v < a2) { q = 3 + (v - a1) / (a2 - a1); height = a2 - a1; } else if (v < a3) { q = 4 + ((v - a2) / (a3 - a2)) * 3; height = (a3 - a2) / 3; } else if (v < a4) { q = 7 + ((v - a3) / (a4 - a3)) * 2; height = (a4 - a3) / 2; } else { q = 9 + (v - a4) / 0.9; height = 0.9; }
      const inFace = (q < 3 ? Math.sin((q / 3) * Math.PI) : q > 4 && q < 7 ? Math.sin(((q - 4) / 3) * Math.PI) : 0);
      q += (noise2(u * 0.55, 1.5, 31) - 0.5) * 0.75 * inFace;
      const r = clamp(Math.floor(q), 0, rows.length - 1);
      const across = q - r;
      const row = rows[r];
      const lean = u + (noise2(v * 1.7, r * 3.1, 77) - 0.5) * 0.3;
      let n = 0;
      while (n < row.push.length - 1 && row.joints[n + 1] <= lean) n += 1;
      const left = lean - row.joints[n];
      const right = row.joints[n + 1] - lean;
      const long2 = left + right;
      const du = Math.min(left, right);
      const dv = Math.min(across, 1 - across) * height;
      const corner = 0.24;
      const wobble = (fbm2(u * 2.6, v * 2.6, 2, 9) - 0.5) * 0.12;
      const inside = corner - Math.hypot(Math.max(corner - du, 0), Math.max(corner - dv, 0)) + wobble;
      const t = clamp(inside / 0.19, 0, 1);
      const body = 1 - (1 - t) * (1 - t);
      const rough = fbm2(u * 1.3 + r * 7, v * 1.3, 4, 21) - 0.5;
      let out = row.push[n] + row.tiltU[n] * (left / long2 - 0.5) + row.tiltV[n] * (across - 0.5) + rough * 0.24;
      if (row.hollow[n]) out = -0.85 + rough * 0.2;
      const offset = mix(row.hollow[n] ? -0.3 : -0.24, out, body);

      const ny = Math.cos(angle);
      const flat = Math.sin(angle);
      const zc = plan(u);
      const bx = u + nx * pz;
      const bz = zc + nz * pz;
      base[k * 3] = nx * flat;
      base[k * 3 + 1] = ny;
      base[k * 3 + 2] = nz * flat;
      slope[k] = angle;
      position[k * 3] = bx + base[k * 3] * offset;
      position[k * 3 + 1] = py + ny * offset;
      position[k * 3 + 2] = bz + base[k * 3 + 2] * offset;

      const shade = mix(0.34, 1, body) * (row.hollow[n] ? 0.42 : 1) * (0.86 + rough * 0.5);
      tone.copy(row.tone[n]).multiplyScalar(shade * mix(0.7, 1, smooth(0, 1.3, v)));
      colour[k * 3] = tone.r;
      colour[k * 3 + 1] = tone.g;
      colour[k * 3 + 2] = tone.b;
    }
  }

  // Normals of the finished surface, so the light finds every stone.
  const normal = new Float32Array(columns * lines * 3);
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  for (let j = 0; j < lines; j += 1) {
    for (let i = 0; i < columns; i += 1) {
      const l = j * columns + Math.max(0, i - 1);
      const r = j * columns + Math.min(columns - 1, i + 1);
      const d = Math.max(0, j - 1) * columns + i;
      const t = Math.min(lines - 1, j + 1) * columns + i;
      a.set(position[r * 3] - position[l * 3], position[r * 3 + 1] - position[l * 3 + 1], position[r * 3 + 2] - position[l * 3 + 2]);
      b.set(position[t * 3] - position[d * 3], position[t * 3 + 1] - position[d * 3 + 1], position[t * 3 + 2] - position[d * 3 + 2]);
      a.cross(b).normalize();
      const k = j * columns + i;
      normal[k * 3] = a.x;
      normal[k * 3 + 1] = a.y;
      normal[k * 3 + 2] = a.z;
    }
  }

  // Cut into lengths, so what is out of sight is not drawn.
  const geometry: THREE.BufferGeometry[] = [];
  const cuts = 8;
  const perCut = NU / cuts;
  for (let c = 0; c < cuts; c += 1) {
    const w = perCut + 1;
    const p = new Float32Array(w * lines * 3);
    const nn = new Float32Array(w * lines * 3);
    const cc = new Float32Array(w * lines * 3);
    const uv = new Float32Array(w * lines * 2);
    for (let j = 0; j < lines; j += 1) {
      const from = j * columns + c * perCut;
      p.set(position.subarray(from * 3, (from + w) * 3), j * w * 3);
      nn.set(normal.subarray(from * 3, (from + w) * 3), j * w * 3);
      cc.set(colour.subarray(from * 3, (from + w) * 3), j * w * 3);
      for (let i = 0; i < w; i += 1) {
        uv[(j * w + i) * 2] = (c * perCut + i) / NU;
        uv[(j * w + i) * 2 + 1] = j / NV;
      }
    }
    const index: number[] = [];
    for (let j = 0; j < NV; j += 1) {
      for (let i = 0; i < perCut; i += 1) {
        const k = j * w + i;
        index.push(k, k + 1, k + w, k + 1, k + w + 1, k + w);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nn, 3));
    g.setAttribute('color', new THREE.BufferAttribute(cc, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setIndex(index);
    geometry.push(g);
  }

  const read = (from: Float32Array, u: number, v: number, out: THREE.Vector3): void => {
    const x = clamp((u - U0) / SPAN, 0, 1) * NU;
    const y = clamp(v / V1, 0, 1) * NV;
    const i = Math.min(NU - 1, Math.floor(x));
    const j = Math.min(NV - 1, Math.floor(y));
    const fx = x - i;
    const fy = y - j;
    const k = (j * columns + i) * 3;
    const m = k + columns * 3;
    out.set(
      mix(mix(from[k], from[k + 3], fx), mix(from[m], from[m + 3], fx), fy),
      mix(mix(from[k + 1], from[k + 4], fx), mix(from[m + 1], from[m + 4], fx), fy),
      mix(mix(from[k + 2], from[k + 5], fx), mix(from[m + 2], from[m + 5], fx), fy),
    );
  };
  const facing = (u: number): number => Math.atan2(-(plan(u + 0.05) - plan(u - 0.05)) / 0.1, 1);

  return {
    at(u, v, out) {
      read(position, u, v, out.position);
      read(base, u, v, out.normal);
      out.normal.normalize();
    },
    up(u, v, out) {
      const i = Math.round(clamp((u - U0) / SPAN, 0, 1) * NU);
      const j = Math.round(clamp(v / V1, 0, 1) * NV);
      const angle = slope[j * columns + i];
      const f = facing(u);
      out.set(-Math.sin(f) * Math.cos(angle), Math.sin(angle), -Math.cos(f) * Math.cos(angle));
    },
    along(u, out) {
      const f = facing(u);
      out.set(Math.cos(f), 0, -Math.sin(f));
    },
    facing,
    geometry,
  };
}
