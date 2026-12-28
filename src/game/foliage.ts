// What everything that grows is covered in. Leaves, petals and wings are painted
// once each, take the light with a roughness of their own, and are lit alike from
// both sides, the way thin things are.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { bladeSurface, downSurface, petalSurface } from './textures';

export type Skin = 'blade' | 'petal' | 'down';

/** Light a thin leaf by the way the whole plant faces, whichever side is seen. */
const SOFT_NORMAL = 'float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\nvec3 normal = normalize( vNormal );\nvec3 nonPerturbedNormal = normal;';

/** Sun from behind shows through a leaf, brightest looking toward it. */
const THROUGH = `
#if NUM_DIR_LIGHTS > 0
  vec3 sunward = directionalLights[ 0 ].direction;
  float through = pow(max(dot(normalize(vViewPosition), -sunward), 0.0), 2.5) * 0.55 + max(-dot(normal, sunward), 0.0) * 0.12;
  outgoingLight += diffuseColor.rgb * directionalLights[ 0 ].color * through * 0.3;
#endif
#include <opaque_fragment>`;

/** Everything thin is lit this way: both sides alike, with some of the light coming through. */
export function thin(fragmentShader: string): string {
  return fragmentShader.replace('#include <normal_fragment_begin>', SOFT_NORMAL).replace('#include <opaque_fragment>', THROUGH);
}

const PAINT = { blade: bladeSurface, petal: petalSurface, down: downSurface };

export interface LeafLook {
  roughness: number;
  /** Height of the veins. Left out where a leaf is only a few pixels wide. */
  relief?: number;
  emissive?: number;
  emissiveIntensity?: number;
}

/** At Low the same leaf in a cheaper light. */
export function leafMaterial(kit: Kit, skin: Skin, look: LeafLook): THREE.MeshStandardMaterial | THREE.MeshLambertMaterial {
  const { map, bump } = PAINT[skin](kit);
  const emissive = look.emissive ?? 0x000000;
  const emissiveIntensity = look.emissiveIntensity ?? 0;
  if (kit.quality === 'low') return new THREE.MeshLambertMaterial({ map, vertexColors: true, side: THREE.DoubleSide, emissive, emissiveIntensity });
  const material = new THREE.MeshStandardMaterial({ map, vertexColors: true, side: THREE.DoubleSide, roughness: look.roughness, emissive, emissiveIntensity });
  if (look.relief) {
    material.bumpMap = bump;
    material.bumpScale = look.relief;
  }
  return material;
}

/** Where a leaf made of (root, side, side) and (side, side, tip) reads its picture. */
export const LEAF_UV = [0.5, 0, 1, 0.6, 0, 0.6, 0, 0.6, 1, 0.6, 0.5, 1];

/** Read the picture straight through the geometry, for shapes with no lie of their own. */
export function flatUv(g: THREE.BufferGeometry, scale: number): THREE.BufferGeometry {
  const at = g.getAttribute('position');
  const uv = new Float32Array(at.count * 2);
  for (let i = 0; i < at.count; i += 1) {
    uv[i * 2] = at.getX(i) * scale;
    uv[i * 2 + 1] = (at.getZ(i) + at.getY(i) * 0.7) * scale;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}
