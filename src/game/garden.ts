// What stands around the wall: turf, tall grass, ferns at its foot, the big
// trees its ends run into, a meadow behind, and hills going pale in the air.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { fbm2, makeRng, noise2, smooth } from './noise';
import { leafMaterial, thin } from './foliage';
import type { Shared } from './mossy';
import { barkSurface, leafSurface, turfSurface } from './textures';
import type { Wall, WallPoint } from './wall';

const upright = new THREE.Vector3(0, 1, 0);

function groundHeight(x: number, z: number): number {
  const away = Math.max(0, Math.abs(z) - 6);
  return (fbm2(x * 0.12, z * 0.12, 3, 51) - 0.5) * (0.5 + Math.min(5, away * 0.08)) + Math.min(9, away * away * 0.0016);
}

/** A plant part that sways with the wind, lit softly from both sides. */
function swaying(material: THREE.Material, shared: Shared, reach: number): void {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shared.time;
    shader.uniforms.uWind = shared.wind;
    shader.vertexShader = `uniform float uTime;\nuniform float uWind;\n${shader.vertexShader}`.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vec3 root = instanceMatrix[3].xyz;
      float gust = sin(uTime * 1.1 + root.x * 0.35 + root.z * 0.2) + 0.4 * sin(uTime * 2.7 + root.x * 1.3);
      transformed.x += gust * (0.25 + uWind) * ${reach.toFixed(3)} * position.y * position.y;
      transformed.z += gust * 0.5 * uWind * ${reach.toFixed(3)} * position.y * position.y;`);
    shader.fragmentShader = thin(shader.fragmentShader);
  };
}

function plants(geometry: THREE.BufferGeometry, material: THREE.Material, count: number, place: (i: number, matrix: THREE.Matrix4, tint: THREE.Color) => boolean): THREE.InstancedMesh {
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  const matrix = new THREE.Matrix4();
  const tint = new THREE.Color();
  let made = 0;
  for (let i = 0; i < count; i += 1) {
    tint.set(1, 1, 1);
    if (!place(i, matrix, tint)) continue;
    mesh.setMatrixAt(made, matrix);
    mesh.setColorAt(made, tint);
    made += 1;
  }
  mesh.count = made;
  mesh.computeBoundingSphere();
  return mesh;
}

/** A tussock of bent blades. */
function grassGeometry(): THREE.BufferGeometry {
  const rand = makeRng(77);
  const p: number[] = [];
  const n: number[] = [];
  const c: number[] = [];
  const uv: number[] = [];
  for (let b = 0; b < 6; b += 1) {
    const a = rand() * Math.PI * 2;
    const bend = 0.1 + rand() * 0.42;
    const tall = 0.65 + rand() * 0.5;
    const ox = (rand() - 0.5) * 0.4;
    const oz = (rand() - 0.5) * 0.4;
    const w = 0.035;
    const px = -Math.sin(a) * w;
    const pz = Math.cos(a) * w;
    const at = (t: number, side: number) => {
      const k = side * (1 - t * 0.9);
      p.push(ox + Math.cos(a) * bend * t * t + px * k, tall * t, oz + Math.sin(a) * bend * t * t + pz * k);
      n.push(Math.cos(a) * 0.3, 0.9, Math.sin(a) * 0.3);
      c.push(0.22 + t * 0.75, 0.3 + t * 0.75, 0.16 + t * 0.4);
      uv.push(0.5 + side * 0.5, t);
    };
    for (const [t0, t1] of [[0, 0.5], [0.5, 1]]) {
      at(t0, -1); at(t0, 1); at(t1, -1);
      at(t1, -1); at(t0, 1); at(t1, 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return g;
}

/** One fern frond arching out along +z, a unit long. */
export function frondGeometry(): THREE.BufferGeometry {
  const p: number[] = [];
  const n: number[] = [];
  const c: number[] = [];
  const uv: number[] = [];
  const spine = (t: number): [number, number] => [Math.sin(t * 1.75) * 0.62, t * 0.86];
  const tri = (a: number[], b: number[], d: number[], shade: number) => {
    p.push(...a, ...b, ...d);
    uv.push(0.5, 0, 0.5, 1, 1, 0.25);
    for (let k = 0; k < 3; k += 1) { n.push(0, 0.94, 0.34); c.push(0.5 * shade, 0.72 * shade, 0.28 * shade); }
  };
  const pairs = 15;
  for (let i = 0; i < pairs; i += 1) {
    const t = 0.1 + (i / pairs) * 0.9;
    const [y, z] = spine(t);
    const [y2, z2] = spine(Math.min(1, t + 0.055));
    const long = 0.27 * Math.sin(Math.min(1, (1.06 - t) * 1.25) * Math.PI * 0.5) * (0.55 + 0.45 * smooth(0, 0.3, t));
    for (const side of [-1, 1]) tri([0, y, z], [side * long, y - long * 0.22, z + long * 0.42], [0, y2, z2], 0.75 + t * 0.6);
  }
  for (let i = 0; i < 6; i += 1) {
    const [y, z] = spine(i / 6);
    const [y2, z2] = spine((i + 1) / 6);
    tri([-0.012, y, z], [0.012, y, z], [0, y2, z2], 0.5);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return g;
}

export function fernMaterial(kit: Kit, shared: Shared): THREE.Material {
  const material = leafMaterial(kit, 'blade', { roughness: 0.62, relief: 0.8 });
  swaying(material, shared, 0.07);
  return material;
}

/** A lumpy mass of leaves. */
function crownGeometry(seed: number, detail: number, leaves: number): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, detail);
  const at = g.getAttribute('position');
  const uv = g.getAttribute('uv');
  const v = new THREE.Vector3();
  for (let i = 0; i < at.count; i += 1) {
    v.fromBufferAttribute(at, i).normalize();
    const r = 0.74 + 0.5 * noise2(v.x * 2.4 + 9, v.y * 2.4 + v.z * 2.1, seed) + 0.2 * noise2(v.x * 7, v.y * 7 + v.z * 6, seed + 3);
    at.setXYZ(i, v.x * r, v.y * r * 0.82, v.z * r);
    uv.setXY(i, uv.getX(i) * 4 * leaves, uv.getY(i) * 2.4 * leaves);
  }
  g.computeVertexNormals();
  return g;
}

export function buildGarden(kit: Kit, wall: Wall, shared: Shared): THREE.Group {
  const group = new THREE.Group();
  const much = kit.quality === 'low' ? 0.35 : kit.quality === 'medium' ? 0.65 : 1;
  const rand = makeRng(3003);

  // Ground.
  const turf = turfSurface(kit);
  turf.map.repeat.set(46, 46);
  turf.bump.repeat.set(46, 46);
  const plane = new THREE.PlaneGeometry(260, 260, 90, 90).rotateX(-Math.PI / 2);
  const at = plane.getAttribute('position');
  for (let i = 0; i < at.count; i += 1) at.setY(i, groundHeight(at.getX(i), at.getZ(i)));
  plane.computeVertexNormals();
  const ground = new THREE.Mesh(plane, new THREE.MeshStandardMaterial({ map: turf.map, bumpMap: turf.bump, bumpScale: 4, roughness: 1 }));
  ground.receiveShadow = true;
  group.add(ground);

  // Grass: short before the wall, where the view is from, and tall behind it.
  const grass = grassGeometry();
  const blades = leafMaterial(kit, 'blade', { roughness: 0.7 });
  swaying(blades, shared, 0.09);
  const spin = new THREE.Quaternion();
  const size = new THREE.Vector3();
  const where = new THREE.Vector3();
  const foot: WallPoint = { position: new THREE.Vector3(), normal: new THREE.Vector3() };
  const field = (count: number, z0: number, z1: number, tall: number, spread: number) => plants(grass, blades, Math.floor(count * much), (_i, matrix, tint) => {
    const x = (rand() - 0.5) * spread;
    wall.at(Math.max(-21, Math.min(21, x)), 0.45, foot);
    const z = foot.position.z + z0 + (z1 - z0) * Math.pow(rand(), 1.35);
    if (fbm2(x * 0.3, z * 0.3, 2, 66) < 0.36) return false;
    const s = tall * (0.6 + rand() * 0.8);
    where.set(x, groundHeight(x, z) - 0.05, z);
    spin.setFromAxisAngle(upright, rand() * Math.PI * 2);
    matrix.compose(where, spin, size.set(s * 1.1, s, s * 1.1));
    const warm = noise2(x * 0.2, z * 0.2, 4);
    tint.setHSL(0.17 + warm * 0.08, 0.42 + rand() * 0.12, 0.27 + rand() * 0.1);
    return true;
  });
  const near = field(3800, 0.1, 5.6, 0.42, 50);
  near.receiveShadow = true;
  group.add(near, field(2600, 7.5, 24, 1.0, 90), field(5200, -4.6, -34, 2.7, 110));

  // Meadow flowers behind the wall, seen from the coping.
  const stem = new THREE.CylinderGeometry(0.008, 0.014, 1, 4, 1, true).translate(0, 0.5, 0).toNonIndexed();
  const heart = new THREE.IcosahedronGeometry(0.03, 0).scale(1, 0.7, 1).translate(0, 1.02, 0);
  const ring = Array.from({ length: 9 }, (_, i) => {
    const petal = new THREE.CircleGeometry(0.055, 6).scale(0.55, 1, 1).translate(0, 0.075, 0).rotateX(-Math.PI / 2 + 0.35);
    return petal.rotateY((i / 9) * Math.PI * 2).translate(0, 1.0, 0).toNonIndexed();
  });
  const bloom = mergeGeometries([stem, heart, ...ring]);
  const bloomColour = new Float32Array(bloom.getAttribute('position').count * 3);
  for (let i = 0; i < bloomColour.length / 3; i += 1) {
    const petal = i >= stem.getAttribute('position').count + heart.getAttribute('position').count;
    const core = !petal && i >= stem.getAttribute('position').count;
    bloomColour[i * 3] = petal ? 1 : core ? 0.95 : 0.2;
    bloomColour[i * 3 + 1] = petal ? 1 : core ? 0.6 : 0.32;
    bloomColour[i * 3 + 2] = petal ? 1 : core ? 0.12 : 0.1;
  }
  bloom.setAttribute('color', new THREE.BufferAttribute(bloomColour, 3));
  const petals = leafMaterial(kit, 'petal', { roughness: 0.66 });
  swaying(petals, shared, 0.09);
  const hues = [0xf4efe2, 0xe9c84a, 0xc77bb0, 0xe0705a, 0x8f8fd6];
  group.add(plants(bloom, petals, Math.floor(1100 * much), (_i, matrix, tint) => {
    const x = (rand() - 0.5) * 90;
    const z = -6 - rand() * 32;
    const patch = noise2(x * 0.09, z * 0.12, 90);
    where.set(x, groundHeight(x, z), z);
    const s = 1.9 + rand() * 1.6;
    spin.setFromAxisAngle(upright, rand() * 6);
    matrix.compose(where, spin, size.set(s, s, s));
    tint.setHex(hues[Math.floor(patch * hues.length * 0.999)]);
    return true;
  }));

  // Ferns at the foot of the wall.
  const fronds = plants(frondGeometry(), fernMaterial(kit, shared), 22 * 9, (i, matrix, tint) => {
    const clump = Math.floor(i / 9);
    const r = makeRng(700 + clump);
    const side = clump % 3 === 0 ? 1 : -1;
    const x = -20 + r() * 40;
    if (side > 0 && Math.abs(x) < 13) return false;
    const z = side > 0 ? 3.4 + r() * 2 : -4.6 - r() * 4;
    const s = (side > 0 ? 2.1 : 3.2) * (0.8 + r() * 0.5);
    where.set(x, groundHeight(x, z), z);
    spin.setFromAxisAngle(upright, (i % 9) * 0.698 + r());
    matrix.compose(where, spin, size.set(s, s * (0.8 + 0.3 * noise2(i, 1, 2)), s));
    tint.setHSL(0.24, 0.5, 0.42);
    return true;
  });
  fronds.castShadow = true;
  group.add(fronds);

  // Trees: two great ones at the ends of the wall, others standing back in the haze.
  const bark = barkSurface(kit);
  bark.map.repeat.set(3, 7);
  bark.bump.repeat.set(3, 7);
  const barkMaterial = new THREE.MeshStandardMaterial({ map: bark.map, bumpMap: bark.bump, bumpScale: 6, roughness: 0.95 });
  const leaf = leafSurface(kit);
  const leafMass = new THREE.MeshStandardMaterial({ map: leaf.map, bumpMap: leaf.bump, bumpScale: 5, roughness: 0.8 });
  const trunk = new THREE.CylinderGeometry(0.62, 1, 1, 18, 14, true).translate(0, 0.5, 0);
  const tp = trunk.getAttribute('position');
  for (let i = 0; i < tp.count; i += 1) {
    const y = tp.getY(i);
    const a = Math.atan2(tp.getZ(i), tp.getX(i));
    const flare = 1 + 0.9 * Math.exp(-y * 13) * (0.6 + 0.4 * Math.sin(a * 5)) + 0.05 * Math.sin(a * 7 + y * 5);
    tp.setXYZ(i, tp.getX(i) * flare + 0.25 * Math.sin(y * 2.4), y, tp.getZ(i) * flare);
  }
  trunk.computeVertexNormals();
  const crown = crownGeometry(12, 5, 1);
  const trees: Array<[number, number, number, number]> = [[-24.6, -1.6, 2.5, 34], [24.4, -2.6, 2.1, 30]];
  for (let i = 0; i < 12; i += 1) {
    const a = Math.PI * (1.02 + (i / 11) * 0.96);
    const r = 48 + rand() * 34;
    trees.push([Math.cos(a) * r * 1.25, Math.sin(a) * r, 1 + rand() * 1.1, 17 + rand() * 13]);
  }
  for (let i = 0; i < 9; i += 1) trees.push([-60 + i * 15 + rand() * 6, 52 + rand() * 24, 1.2 + rand(), 18 + rand() * 12]);
  // Only the two that stand over the wall reach it with their shade, and the rest can be plainer.
  const beside = 2;
  const stems = plants(trunk, barkMaterial, trees.length, (i, matrix) => {
    const [x, z, r, tall] = trees[i];
    where.set(x, groundHeight(x, z) - 0.6, z);
    spin.setFromAxisAngle(upright, i * 1.7);
    matrix.compose(where, spin, size.set(r, tall, r));
    return true;
  });
  stems.castShadow = true;
  stems.receiveShadow = true;
  const crowns = (geometry: THREE.BufferGeometry, first: number, last: number) => plants(geometry, leafMass, (last - first) * 7, (n, matrix, tint) => {
    const i = first * 7 + n;
    const [x, z, r, tall] = trees[Math.floor(i / 7)];
    const k = i % 7;
    const a = k * 2.4 + i;
    const great = first < beside;
    const wide = k === 0 ? 0 : tall * (great ? 0.25 : 0.17);
    // The two great ones are all trunk from here; the others wear their leaves low, and stand as trees.
    const high = great ? 0.82 + (k % 3) * 0.12 : 0.54 + (k % 4) * 0.11;
    where.set(x + Math.cos(a) * wide, groundHeight(x, z) + tall * high, z + Math.sin(a) * wide);
    // The near trees keep their leaves out of the way of the view.
    if (Math.abs(x) < 26 && Math.abs(z) < 4) where.y += 3;
    const s = great ? tall * (0.2 + 0.09 * rand()) + r : tall * (0.14 + 0.05 * rand());
    spin.setFromAxisAngle(upright, rand() * 6);
    matrix.compose(where, spin, size.set(s, s * 0.85, s));
    tint.setHSL(0.12 + rand() * 0.07, 0.24, 0.5 + rand() * 0.2);
    return true;
  });
  const shading = crowns(crown, 0, beside);
  shading.castShadow = true;
  group.add(stems, shading, crowns(crownGeometry(12, 4, 4), beside, trees.length));

  // Ivy and brambles heaped where the wall runs into the trees, and bushes in the meadow.
  const heaps: Array<[number, number, number, number]> = [
    [-20.6, 1.2, 1.4, 2.2], [-21.8, 3.7, 0.2, 2.8], [-20.9, 6.2, -1.6, 2.2], [-22.6, 1.4, 3.0, 2.6], [-22, 7.6, -2.8, 2.4],
    [20.9, 1.1, 1.6, 2.3], [21.9, 3.9, 0, 2.7], [21.2, 6.4, -1.9, 2.2], [22.8, 1.3, 3.2, 2.7], [22, 7.8, -3, 2.5],
  ];
  for (let i = 0; i < 26; i += 1) {
    const x = -52 + rand() * 104;
    const z = -20 - rand() * 26;
    heaps.push([x, groundHeight(x, z) + 0.5, z, 1.7 + rand() * 2.2]);
  }
  const ivy = plants(crown, leafMass, heaps.length, (i, matrix, tint) => {
    const [x, y, z, s] = heaps[i];
    wall.at(Math.max(-21, Math.min(21, x)), 0.45, foot);
    where.set(x, y, i < 10 ? z + foot.position.z - 0.6 : z);
    spin.setFromAxisAngle(upright, i * 1.3);
    matrix.compose(where, spin, size.set(s, s, s));
    tint.setHSL(0.13, 0.2, 0.38 + rand() * 0.16);
    return true;
  });
  ivy.castShadow = true;
  ivy.receiveShadow = true;
  group.add(ivy);

  // Hills, one behind another.
  const hillMaterial = new THREE.MeshStandardMaterial({ map: turf.map, color: 0xa9bd92, roughness: 1 });
  for (let i = 0; i < 9; i += 1) {
    const hill = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), hillMaterial);
    const r = 105 + (i % 3) * 26;
    const a = Math.PI * (1.05 + (i / 8) * 0.9);
    hill.position.set(Math.cos(a) * r * 1.2, -3, Math.sin(a) * r);
    hill.scale.set(46 + (i % 4) * 10, 15 + ((i * 7) % 5) * 5, 30);
    hill.rotation.y = i;
    group.add(hill);
  }
  return group;
}
