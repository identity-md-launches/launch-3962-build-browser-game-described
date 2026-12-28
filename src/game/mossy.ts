// How the wall and the moss on it are drawn. The wall is lit stone that turns to
// a soft green cushion where the field says so. On top stand thousands of small
// sprigs, planted once, that rise out of the stone as the moss reaches them.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { leafMaterial, LEAF_UV, thin } from './foliage';
import { makeRng, mix, noise2, smooth } from './noise';
import type { MossField } from './mossfield';
import { stoneSurface } from './textures';
import { SPAN, U0, V1, landmarks, REACH, type Wall, type WallPoint } from './wall';

/** Reads a texture from the front, the side and above, and blends by the way the stone faces. */
const THREE_SIDES = `
  vec4 threeSides(sampler2D from, vec3 at) {
    vec3 share = pow(abs(normalize(vSide)), vec3(5.0));
    share /= share.x + share.y + share.z;
    return texture2D(from, at.xy) * share.z + texture2D(from, at.zy + 0.37) * share.x + texture2D(from, at.xz + 0.61) * share.y;
  }`;
/** Three's own bump mapping, reading the height the same way. */
const RELIEF = `
  uniform sampler2D bumpMap;
  uniform float bumpScale;
  float heightAt(vec3 at) { return threeSides(bumpMap, at).x + threeSides(bumpMap, at * 4.3).x * mix(0.3, 0.6, mossy); }
  vec2 dHdxy_fwd() {
    float here = heightAt(vSolid);
    float fade = 1.0 - mossy * 0.35;
    return bumpScale * fade * vec2(heightAt(vSolid + dFdx(vSolid)) - here, heightAt(vSolid + dFdy(vSolid)) - here);
  }
  vec3 perturbNormalArb(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection) {
    vec3 vSigmaX = normalize(dFdx(surf_pos.xyz));
    vec3 vSigmaY = normalize(dFdy(surf_pos.xyz));
    vec3 vN = surf_norm;
    vec3 R1 = cross(vSigmaY, vN);
    vec3 R2 = cross(vN, vSigmaX);
    float fDet = dot(vSigmaX, R1) * faceDirection;
    vec3 vGrad = sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
    return normalize(abs(fDet) * surf_norm - vGrad);
  }`;

/** Values shared by everything that grows or gets wet. */
export interface Shared {
  field: { value: THREE.Texture };
  time: { value: number };
  /** How wet the open air has made things, 0 to 1. */
  wet: { value: number };
  /** Wind, 0 to 1. */
  wind: { value: number };
  /** A ring of light running out through the moss: where it began (u from the left end, v), how far it has got, how bright. */
  pulse: { value: THREE.Vector4 };
  pulseTint: { value: THREE.Color };
}

const WAVE = `
uniform vec4 uPulse;
float wave(vec2 place) {
  vec2 from = place * vec2(${SPAN.toFixed(1)}, ${V1.toFixed(1)}) - uPulse.xy;
  float off = (length(from) - uPulse.z) / (0.28 + uPulse.z * 0.1);
  return exp(-off * off) * uPulse.w;
}`;

export function buildWallMesh(kit: Kit, wall: Wall, shared: Shared): THREE.Group {
  const stone = stoneSurface(kit);
  const material = new THREE.MeshStandardMaterial({ map: stone.map, bumpMap: stone.bump, bumpScale: 2.6, roughness: 0.94, metalness: 0, vertexColors: true });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uField = shared.field;
    shader.uniforms.uWet = shared.wet;
    shader.uniforms.uPulse = shared.pulse;
    shader.uniforms.uPulseTint = shared.pulseTint;
    shader.vertexShader = `uniform sampler2D uField;\nvarying vec2 vPlace;\nvarying vec3 vSolid;\nvarying vec3 vSide;\n${shader.vertexShader}`.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vPlace = uv;
      vSolid = position * 0.238;
      vSide = normal;
      vec4 growth = texture2D(uField, uv);
      transformed += objectNormal * smoothstep(0.25, 0.9, growth.r) * (0.03 + 0.1 * growth.g);`);
    shader.fragmentShader = `${WAVE}\nuniform vec3 uPulseTint;\nuniform sampler2D uField;\nuniform float uWet;\nvarying vec2 vPlace;\nvarying vec3 vSolid;\nvarying vec3 vSide;\nfloat mossy;\nfloat damp;\n${THREE_SIDES}\n${shader.fragmentShader}`
      .replace('#include <map_fragment>', 'diffuseColor.rgb *= threeSides(map, vSolid).rgb * 1.25;')
      .replace('#include <bumpmap_pars_fragment>', RELIEF)
      .replace('#include <color_fragment>', `
      float grain = diffuseColor.r;
      #include <color_fragment>
      vec4 growth = texture2D(uField, vPlace);
      mossy = smoothstep(0.42, 0.74, growth.r + (grain - 0.6) * 0.5);
      float fine = threeSides(map, vSolid * 3.1).g;
      damp = clamp(max(growth.b, uWet * 0.75), 0.0, 1.0);
      // Grain close to, so the stone holds up when the view comes near it.
      diffuseColor.rgb *= 0.62 + 0.62 * fine;
      diffuseColor.rgb *= mix(1.0, 0.5, damp);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.8, 1.0, 0.72), growth.b * 0.6);
      float pile = threeSides(map, vSolid * 9.7).g;
      vec3 cushion = mix(vec3(0.032, 0.058, 0.012), vec3(0.15, 0.25, 0.045), smoothstep(0.42, 0.95, pile) * (0.4 + fine));
      cushion = mix(cushion, vec3(0.2, 0.31, 0.045) * (0.25 + pile * pile * 1.3), growth.a * 0.5);
      diffuseColor.rgb = mix(diffuseColor.rgb, cushion, mossy);`)
      .replace('#include <roughnessmap_fragment>', `
      #include <roughnessmap_fragment>
      roughnessFactor = mix(mix(roughnessFactor, 0.2, damp), 0.95, mossy);`)
      .replace('#include <emissivemap_fragment>', `
      #include <emissivemap_fragment>
      totalEmissiveRadiance += uPulseTint * wave(vPlace) * (0.05 + 0.34 * mossy);`);
  };
  const group = new THREE.Group();
  for (const geometry of wall.geometry) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}

/** One sprig: a star of narrow leaves, dark at the heart and bright at the tips. */
export function sprigGeometry(leaves: number, tall: number): THREE.BufferGeometry {
  const position: number[] = [];
  const normal: number[] = [];
  const colour: number[] = [];
  const uv: number[] = [];
  const put = (x: number, y: number, z: number, nx: number, nz: number, r: number, g: number, b: number) => {
    position.push(x, y, z);
    const l = Math.hypot(nx * 0.55, 1, nz * 0.55);
    normal.push((nx * 0.55) / l, 1 / l, (nz * 0.55) / l);
    colour.push(r, g, b);
  };
  for (let n = 0; n < leaves; n += 1) {
    const inner = n % 2 === 0;
    const a = (n / leaves) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const out = inner ? 0.42 : 0.95;
    const high = inner ? tall : tall * 0.62;
    const w = 0.125;
    // A narrow leaf, bent once: two triangles for the blade and one for the tip.
    const mx = c * out * 0.5;
    const mz = s * out * 0.5;
    const root: [number, number, number] = [0, -0.1, 0];
    const left: [number, number, number] = [mx - s * w, high * 0.62, mz + c * w];
    const right: [number, number, number] = [mx + s * w, high * 0.62, mz - c * w];
    const tip: [number, number, number] = [c * out, high, s * out];
    put(...root, c, s, 0.1, 0.17, 0.05);
    put(...right, c, s, 0.42, 0.56, 0.17);
    put(...left, c, s, 0.42, 0.56, 0.17);
    put(...left, c, s, 0.42, 0.56, 0.17);
    put(...right, c, s, 0.42, 0.56, 0.17);
    put(...tip, c, s, 0.95, 1.05, 0.42);
    uv.push(...LEAF_UV);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colour, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return g;
}

const LENGTHS = 16;
/** Lower face, ledge, upper face, coping. Bare lengths are not drawn at all. */
const BANDS = [0.42, 2.9, 5.2, 7.6, V1 - 0.4];

export interface Sprigs {
  group: THREE.Group;
  /** Leave out the lengths of wall with no moss on them yet, and thin the ones far from u, where a sprig is a pixel or two. */
  sort(field: MossField, u: number): void;
}

export function buildSprigs(kit: Kit, wall: Wall, shared: Shared): Sprigs {
  const group = new THREE.Group();
  const lengths: Array<{ mesh: THREE.InstancedMesh; all: number; u0: number; u1: number; v0: number; v1: number }> = [];
  const per = kit.quality === 'low' ? 24 : kit.quality === 'medium' ? 48 : 76;
  const spacing = 1 / Math.sqrt(per);
  const rand = makeRng(808);
  const material = leafMaterial(kit, 'blade', { roughness: 0.78 });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uField = shared.field;
    shader.uniforms.uTime = shared.time;
    shader.uniforms.uWind = shared.wind;
    shader.uniforms.uWet = shared.wet;
    shader.uniforms.uPulse = shared.pulse;
    shader.uniforms.uPulseTint = shared.pulseTint;
    shader.vertexShader = `${WAVE}\nvarying float vWave;\nuniform sampler2D uField;\nuniform float uTime;\nuniform float uWind;\nattribute vec3 aPlace;\nvarying float vFresh;\n${shader.vertexShader}`.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vec4 growth = texture2D(uField, aPlace.xy);
      // The sprigs go first and the cushion closes in under them.
      float risen = smoothstep(0.1 + aPlace.z * 0.26, 0.34 + aPlace.z * 0.26, growth.r);
      vFresh = growth.a;
      vWave = wave(aPlace.xy);
      transformed *= risen * (0.85 + 0.62 * growth.g) * (1.0 + 0.45 * vWave);
      // Stand on the cushion, however deep it has grown under this sprig.
      transformed.y += smoothstep(0.25, 0.9, growth.r) * (0.035 + 0.13 * growth.g) / length(instanceMatrix[1].xyz);
      transformed.xz += vec2(sin(uTime * 1.7 + aPlace.x * 190.0), cos(uTime * 1.3 + aPlace.y * 60.0)) * uWind * 0.16 * position.y;`);
    shader.fragmentShader = `uniform vec3 uPulseTint;\nvarying float vWave;\nuniform float uWet;\nvarying float vFresh;\n${thin(shader.fragmentShader)}`
      .replace('#include <color_fragment>', `
      #include <color_fragment>
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.5, 1.35, 0.9), vFresh * 0.7);
      diffuseColor.rgb *= mix(1.0, 0.8, uWet);`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += uPulseTint * vWave * diffuseColor.rgb * 1.1;');
  };
  const base = sprigGeometry(kit.quality === 'low' ? 6 : 8, 1);
  const point: WallPoint = { position: new THREE.Vector3(), normal: new THREE.Vector3() };
  const around = new THREE.Vector3();
  const beside = new THREE.Vector3();
  const lean = new THREE.Vector3();
  const upright = new THREE.Vector3(0, 1, 0);
  const turn = new THREE.Quaternion();
  const spin = new THREE.Quaternion();
  const size = new THREE.Vector3();
  const matrix = new THREE.Matrix4();
  const tint = new THREE.Color();
  const wide = (REACH * 2 + 1.4) / LENGTHS;
  for (let part = 0; part < LENGTHS * (BANDS.length - 1); part += 1) {
    const from = -REACH - 0.7 + Math.floor(part / (BANDS.length - 1)) * wide;
    const low = BANDS[part % (BANDS.length - 1)];
    const high = BANDS[(part % (BANDS.length - 1)) + 1];
    const matrices: number[] = [];
    const places: number[] = [];
    const tints: number[] = [];
    for (let v = low; v < high; v += spacing) {
      for (let u = from; u < from + wide; u += spacing) {
        const uu = u + (rand() - 0.5) * spacing * 1.5;
        const vv = v + (rand() - 0.5) * spacing * 1.5;
        if (vv > landmarks.farEdge(uu) + 0.1) continue;
        wall.at(uu, vv, point);
        // Lean with the stone's own shape, read from its neighbours.
        wall.along(uu, around);
        wall.up(uu, vv, beside);
        lean.copy(point.normal);
        const here = point.position.clone();
        wall.at(uu + 0.12, vv, point);
        const rise = point.position.clone().sub(here).dot(lean);
        wall.at(uu, vv + 0.12, point);
        const climb = point.position.clone().sub(here).dot(lean);
        lean.addScaledVector(around, -rise * 5).addScaledVector(beside, -climb * 5);
        lean.y += 0.25;
        lean.normalize();
        turn.setFromUnitVectors(upright, lean);
        spin.setFromAxisAngle(upright, rand() * Math.PI * 2);
        const s = spacing * (0.78 + rand() * 0.5);
        size.set(s, s * (0.8 + rand() * 0.6), s);
        matrix.compose(here, turn.multiply(spin), size);
        for (const m of matrix.elements) matrices.push(m);
        places.push((uu - U0) / SPAN, vv / V1, rand());
        // Slow drifts of colour through the cushions: olive, emerald, a little gold.
        const drift = noise2(uu * 0.55, vv * 0.55, 15);
        const patch = noise2(uu * 1.9, vv * 1.9, 19);
        tint.setHSL(0.2 + drift * 0.085, 0.52 + patch * 0.14, 0.27 + patch * 0.1 + rand() * 0.06);
        tints.push(tint.r, tint.g, tint.b);
      }
    }
    // In no order, so that any first part of them is an even, thinner covering.
    const count = places.length / 3;
    const order = Array.from({ length: count }, (_, i) => i);
    for (let i = count - 1; i > 0; i -= 1) {
      const k = Math.floor(rand() * (i + 1));
      const held = order[i];
      order[i] = order[k];
      order[k] = held;
    }
    const mixed = (from: number[], each: number): Float32Array => {
      const out = new Float32Array(from.length);
      order.forEach((old, i) => { for (let k = 0; k < each; k += 1) out[i * each + k] = from[old * each + k]; });
      return out;
    };
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', base.getAttribute('position'));
    g.setAttribute('normal', base.getAttribute('normal'));
    g.setAttribute('color', base.getAttribute('color'));
    g.setAttribute('uv', base.getAttribute('uv'));
    g.setAttribute('aPlace', new THREE.InstancedBufferAttribute(mixed(places, 3), 3));
    const mesh = new THREE.InstancedMesh(g, material, count);
    mesh.instanceMatrix = new THREE.InstancedBufferAttribute(mixed(matrices, 16), 16);
    mesh.instanceColor = new THREE.InstancedBufferAttribute(mixed(tints, 3), 3);
    mesh.receiveShadow = true;
    mesh.computeBoundingSphere();
    group.add(mesh);
    lengths.push({ mesh, all: count, u0: from, u1: from + wide, v0: low, v1: high });
  }
  return {
    group,
    sort(field, u) {
      for (const l of lengths) {
        l.mesh.visible = field.any(l.u0, l.u1, l.v0, l.v1);
        l.mesh.count = Math.floor(l.all * mix(1, 0.34, smooth(4, 12, Math.max(l.u0 - u, u - l.u1))));
      }
    },
  };
}
