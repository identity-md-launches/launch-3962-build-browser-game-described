// Setting a thing down on the wall: standing off the stone, turned the way it is going.
import * as THREE from 'three';
import type { Wall, WallPoint } from './wall';

const point: WallPoint = { position: new THREE.Vector3(), normal: new THREE.Vector3() };
const along = new THREE.Vector3();
const up = new THREE.Vector3();
const forward = new THREE.Vector3();
const side = new THREE.Vector3();
const basis = new THREE.Matrix4();
const wanted = new THREE.Quaternion();

/**
 * Put `object` at (u, v). `heading` is the way it faces, as an angle in the
 * sheet: 0 runs along the wall, a quarter turn runs up it. Its own up is the
 * way the wall faces there, and its own front is +z.
 */
export function seat(object: THREE.Object3D, wall: Wall, u: number, v: number, heading: number, lift: number, settle = 1): void {
  wall.at(u, v, point);
  wall.along(u, along);
  wall.up(u, v, up);
  forward.copy(along).multiplyScalar(Math.cos(heading)).addScaledVector(up, Math.sin(heading));
  side.crossVectors(point.normal, forward).normalize();
  forward.crossVectors(side, point.normal).normalize();
  basis.makeBasis(side, point.normal, forward);
  wanted.setFromRotationMatrix(basis);
  object.position.copy(point.position).addScaledVector(point.normal, lift);
  if (settle >= 1) object.quaternion.copy(wanted); else object.quaternion.slerp(wanted, settle);
}
