// The player: a living cushion of moss. A mound of sprigs, beads of dew that
// show how much water it is holding, and thin stalks with seed cups on top that
// lag and sway behind every move.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { fernMaterial, frondGeometry } from './garden';
import { leafMaterial, thin } from './foliage';
import { sprigGeometry, type Shared } from './mossy';
import { clamp, ease, makeRng, mix, noise2 } from './noise';
import { leafSurface, petalSurface } from './textures';

export interface Pose {
  /** Speed over the wall, in units a second, split into the patch's own sideways and forward. */
  side: number;
  front: number;
  dew: number;
  /** 0 to 1: how far the fronds are raised over the snail. */
  shelter: number;
  /** 1 at the moment of a surge of growth, falling to 0. */
  surge: number;
  time: number;
  /** Seeds in the cups. */
  seeds: number;
}

export interface Patch { group: THREE.Group; update(dt: number, pose: Pose): void }

const BEADS = 9;
const STALKS = 9;
const FRONDS = 11;

export function buildPatch(kit: Kit, shared: Shared): Patch {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const rand = makeRng(99);
  const leaf = leafSurface(kit);

  const mound = new THREE.SphereGeometry(1, 40, 18, 0, Math.PI * 2, 0, Math.PI * 0.56);
  const at = mound.getAttribute('position');
  for (let i = 0; i < at.count; i += 1) {
    const x = at.getX(i);
    const z = at.getZ(i);
    const lump = 0.86 + 0.34 * noise2(x * 1.9 + 4, z * 1.9 + 4, 6);
    at.setXYZ(i, x * 0.6 * lump, at.getY(i) * 0.33 * lump - 0.02, z * 0.6 * lump);
  }
  mound.computeVertexNormals();
  const cushion = new THREE.Mesh(mound, new THREE.MeshStandardMaterial({ map: leaf.map, bumpMap: leaf.bump, bumpScale: 3, color: 0x9ab552, roughness: 0.95 }));
  cushion.castShadow = true;
  cushion.receiveShadow = true;
  body.add(cushion);

  // Sprigs all over the mound, brighter than the moss it leaves behind.
  const count = kit.quality === 'low' ? 170 : 340;
  const sprigs = leafMaterial(kit, 'blade', { roughness: 0.66, emissive: 0x3c5a10, emissiveIntensity: 0.35 });
  sprigs.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shared.time;
    shader.vertexShader = `uniform float uTime;\n${shader.vertexShader}`.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      transformed.xz += vec2(sin(uTime * 2.1 + instanceMatrix[3].x * 9.0), cos(uTime * 1.7 + instanceMatrix[3].z * 9.0)) * 0.09 * position.y;`);
    shader.fragmentShader = thin(shader.fragmentShader);
  };
  const coat = new THREE.InstancedMesh(sprigGeometry(8, 1), sprigs, count);
  const matrix = new THREE.Matrix4();
  const turn = new THREE.Quaternion();
  const spin = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const way = new THREE.Vector3();
  const spot = new THREE.Vector3();
  const size = new THREE.Vector3();
  const tint = new THREE.Color();
  for (let i = 0; i < count; i += 1) {
    const high = 1 - (i + 0.5) / count * 0.98;
    const a = i * 2.39996;
    const flat = Math.sqrt(1 - high * high);
    const x = Math.cos(a) * flat;
    const z = Math.sin(a) * flat;
    const lump = 0.86 + 0.34 * noise2(x * 1.9 + 4, z * 1.9 + 4, 6);
    spot.set(x * 0.6 * lump, high * 0.33 * lump - 0.01, z * 0.6 * lump);
    way.set(x * 0.9, high * 1.1 + 0.15, z * 0.9).normalize();
    turn.setFromUnitVectors(up, way);
    spin.setFromAxisAngle(up, rand() * 6.3);
    const s = 0.078 + rand() * 0.035;
    matrix.compose(spot, turn.multiply(spin), size.set(s, s * 1.15, s));
    coat.setMatrixAt(i, matrix);
    tint.setHSL(0.205 + rand() * 0.045, 0.62, 0.43 + rand() * 0.12);
    coat.setColorAt(i, tint);
  }
  coat.receiveShadow = true;
  body.add(coat);

  // Seed cups on red stalks.
  const stalkCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.012, 0.3, 0.01), new THREE.Vector3(0.035, 0.56, 0.02), new THREE.Vector3(0.095, 0.66, 0.03)]);
  const stalkGeometry = new THREE.TubeGeometry(stalkCurve, 12, 0.0085, 5, false);
  const cupGeometry = new THREE.LatheGeometry([[0, 0], [0.026, 0.012], [0.036, 0.05], [0.031, 0.095], [0.035, 0.1], [0.014, 0.128], [0, 0.136]].map(([x, y]) => new THREE.Vector2(x, y)), 10);
  cupGeometry.rotateZ(-1.9).translate(0.095, 0.655, 0.03);
  const stalkMaterial = new THREE.MeshStandardMaterial({ map: leaf.map, color: 0xd8683a, roughness: 0.6 });
  const cupMaterial = new THREE.MeshStandardMaterial({ map: leaf.map, bumpMap: leaf.bump, color: 0xf0b050, roughness: 0.5, emissive: 0x7a4a10, emissiveIntensity: 0.35 });
  const fullMaterial = new THREE.MeshStandardMaterial({ map: leaf.map, bumpMap: leaf.bump, color: 0xffd98a, roughness: 0.4, emissive: 0xe09a28, emissiveIntensity: 1.1 });
  const stalks: Array<{ pivot: THREE.Group; cup: THREE.Mesh; full: number; x: number; z: number; vx: number; vz: number; loose: number; restX: number; restZ: number }> = [];
  for (let i = 0; i < STALKS; i += 1) {
    const pivot = new THREE.Group();
    const a = i * 2.39996 + 0.7;
    const r = 0.09 + 0.27 * Math.sqrt(i / STALKS);
    pivot.position.set(Math.cos(a) * r, 0.24 - r * 0.24, Math.sin(a) * r);
    const holder = new THREE.Group();
    holder.rotation.y = rand() * 6.3;
    holder.scale.setScalar(0.72 + rand() * 0.55);
    const stalk = new THREE.Mesh(stalkGeometry, stalkMaterial);
    const cup = new THREE.Mesh(cupGeometry, cupMaterial);
    stalk.castShadow = true;
    cup.castShadow = true;
    holder.add(stalk, cup);
    pivot.add(holder);
    body.add(pivot);
    stalks.push({ pivot, cup, full: 0, x: 0, z: 0, vx: 0, vz: 0, loose: 0.8 + rand() * 0.5, restX: Math.cos(a) * r * 0.9, restZ: Math.sin(a) * r * 0.9 });
  }

  // Dew.
  const beadMaterial = new THREE.MeshPhysicalMaterial({ bumpMap: petalSurface(kit).bump, bumpScale: 0.15, color: 0xbfdce4, roughness: 0.03, metalness: 0, transparent: true, opacity: 0.45, envMapIntensity: 4, clearcoat: 1, emissive: 0x7fb0bd, emissiveIntensity: 0.06 });
  const beadGeometry = new THREE.SphereGeometry(1, 16, 12);
  const beads: THREE.Mesh[] = [];
  for (let i = 0; i < BEADS; i += 1) {
    const bead = new THREE.Mesh(beadGeometry, beadMaterial);
    const a = i * 2.39996 + 2;
    const r = 0.14 + 0.36 * Math.sqrt((i + 0.4) / BEADS);
    bead.position.set(Math.cos(a) * r, 0.37 - r * r * 0.72, Math.sin(a) * r);
    beads.push(bead);
    body.add(bead);
  }

  // The fronds raised over the snail.
  const canopy = new THREE.InstancedMesh(frondGeometry(), fernMaterial(kit, shared), FRONDS);
  canopy.castShadow = true;
  canopy.frustumCulled = false;
  for (let i = 0; i < FRONDS; i += 1) canopy.setColorAt(i, tint.setHSL(0.22, 0.6, 0.62));
  body.add(canopy);
  let raised = 0;
  let stretch = 0;

  return {
    group,
    update(dt, pose) {
      const t = pose.time;
      raised += (pose.shelter - raised) * ease(5, dt);
      const speed = Math.hypot(pose.side, pose.front);
      stretch += (Math.min(1, speed / 3) - stretch) * ease(6, dt);
      const creep = Math.sin(t * 7) * 0.05 * stretch;
      const breath = Math.sin(t * 1.4) * 0.018;
      const swell = 1 + pose.surge * 0.28;
      const high = (1 + breath * 2 + raised * 0.25 - stretch * 0.14) * (1 + pose.surge * 0.5);
      cushion.scale.set((1 - stretch * 0.06 + breath) * swell, high, (1 + stretch * 0.16 + creep) * swell);
      coat.scale.copy(cushion.scale);
      stalks.forEach((s, i) => {
        // A cup with a seed in it glows and hangs heavier.
        const seeded = i < pose.seeds;
        s.full += ((seeded ? 1 : 0) - s.full) * ease(7, dt);
        s.cup.material = seeded ? fullMaterial : cupMaterial;
        const pull = 34 * s.loose;
        s.vx += (-(s.x - s.restX * (1 + raised)) * pull - s.vx * 3.6 - pose.side * 5.2 + Math.sin(t * 1.3 + s.loose * 9) * (0.6 + shared.wind.value * 3)) * dt;
        s.vz += (-(s.z - s.restZ * (1 + raised)) * pull - s.vz * 3.6 - pose.front * 5.2 + Math.cos(t * 1.1 + s.loose * 7) * (0.6 + shared.wind.value * 3)) * dt;
        s.x = clamp(s.x + s.vx * dt, -1, 1);
        s.z = clamp(s.z + s.vz * dt, -1, 1);
        s.pivot.rotation.set(s.z, 0, -s.x);
        s.pivot.scale.setScalar(1 + pose.surge * 0.25 + s.full * 0.22);
      });
      for (let i = 0; i < BEADS; i += 1) {
        const full = clamp(pose.dew * BEADS - i, 0, 1);
        const s = full * (0.05 + 0.022 * Math.sin(i * 2.3)) * (1 + 0.05 * Math.sin(t * 3 + i));
        beads[i].visible = s > 0.004;
        beads[i].scale.set(s, s * 0.82, s);
      }
      canopy.visible = raised > 0.02;
      if (canopy.visible) {
        for (let i = 0; i < FRONDS; i += 1) {
          const a = (i / FRONDS) * Math.PI * 2 + 0.2;
          spin.setFromAxisAngle(up, a);
          way.set(1, 0, 0);
          turn.setFromAxisAngle(way, mix(-1.1, 0.12, raised));
          spot.set(Math.sin(a) * 0.16, 0.12, Math.cos(a) * 0.16);
          const s = raised * (1.12 + 0.16 * Math.sin(i * 2.7));
          matrix.compose(spot, spin.multiply(turn), size.set(s, s, s));
          canopy.setMatrixAt(i, matrix);
        }
        canopy.instanceMatrix.needsUpdate = true;
      }
    },
  };
}
