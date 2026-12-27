// Small things people, birds and time have left on the wall.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Rng } from './noise';
import { seat } from './seat';
import { shellGeometry } from './snail';
import { leafSurface, stoneSurface } from './textures';
import { HOME, landmarks, type Wall } from './wall';

export interface Find { name: string; line: string; u: number; v: number; found: boolean; age: number; object: THREE.Group }

const lathe = (outline: Array<[number, number]>, parts = 28): THREE.BufferGeometry => new THREE.LatheGeometry(outline.map(([x, y]) => new THREE.Vector2(x, y)), parts);

export class Finds {
  readonly group = new THREE.Group();
  all: Find[] = [];
  private readonly stock: Find[] = [];

  constructor(kit: Kit, private readonly wall: Wall) {
    const stone = stoneSurface(kit);
    const leaf = leafSurface(kit);
    const make = (color: number, roughness: number, metalness = 0) => new THREE.MeshStandardMaterial({ map: stone.map, bumpMap: stone.bump, bumpScale: 1, color, roughness, metalness, side: THREE.DoubleSide });
    const mesh = (geometry: THREE.BufferGeometry, material: THREE.Material): THREE.Mesh => {
      const m = new THREE.Mesh(geometry, material);
      m.castShadow = true;
      m.receiveShadow = true;
      return m;
    };
    const add = (name: string, line: string, u: number, v: number, scale: number, ...parts: THREE.Object3D[]) => {
      const object = new THREE.Group();
      object.add(...parts);
      object.scale.setScalar(scale);
      object.visible = false;
      this.group.add(object);
      this.stock.push({ name, line, u, v, found: false, age: 0, object });
    };

    const fossil = mesh(shellGeometry(0).scale(0.45, 1, 1).rotateZ(Math.PI / 2), make(0xcab794, 0.8));
    add('Ammonite', 'An ammonite. This stone was sea floor once.', -11.8, landmarks.crest(-11.8) - 1.1, 1.25, fossil);

    const nut = mesh(lathe([[0, 0], [0.09, 0.03], [0.12, 0.12], [0.1, 0.24], [0.03, 0.31], [0, 0.34]]), make(0xc48a45, 0.4));
    const cap = mesh(lathe([[0.02, 0.0], [0.11, 0.02], [0.145, 0.08], [0.12, 0.13], [0.1, 0.13]]), new THREE.MeshStandardMaterial({ map: leaf.map, bumpMap: leaf.bump, bumpScale: 4, color: 0xd0a878, roughness: 0.9, side: THREE.DoubleSide }));
    cap.position.y = -0.03;
    const acorn = new THREE.Group();
    acorn.add(nut, cap);
    acorn.rotation.set(1.35, 0.3, 0.2);
    acorn.position.y = 0.13;
    add('Acorn', 'An acorn a jay hid and forgot.', -14.4, landmarks.crest(-14.4) + 1.5, 1.2, acorn);

    const vane = new THREE.PlaneGeometry(0.22, 1, 10, 24).rotateX(-Math.PI / 2);
    const vp = vane.getAttribute('position');
    for (let i = 0; i < vp.count; i += 1) {
      const t = vp.getZ(i) + 0.5;
      const x = vp.getX(i);
      const wide = Math.sin(Math.min(1, t * 1.15 + 0.06) * Math.PI) ** 0.6;
      vp.setXYZ(i, x * wide + 0.09 * t * t, 0.03 + 0.22 * (t - 0.45) ** 2 + Math.abs(x) * 0.5, vp.getZ(i) + Math.abs(x) * 0.5);
    }
    vane.computeVertexNormals();
    const feather = mesh(vane, make(0x7fa9e0, 0.55));
    const quill = mesh(new THREE.CylinderGeometry(0.006, 0.012, 1.15, 6).rotateX(Math.PI / 2).translate(0.02, 0.05, 0), make(0xf4ecd8, 0.5));
    add('Feather', 'A jay\'s feather, blue at the edge.', 0.9, landmarks.crest(0.9) + 1.3, 0.95, feather, quill);

    const egg = mesh(new THREE.SphereGeometry(0.2, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), make(0x9fdce0, 0.45));
    egg.rotation.x = 2.5;
    egg.scale.set(1, 1.2, 1);
    egg.position.y = 0.17;
    add('Eggshell', 'Half a thrush\'s egg. Whoever was in it has flown.', 6.1, landmarks.lowerTop(6.1) + 0.55, 1.15, egg);

    const button = mesh(lathe([[0, 0.03], [0.07, 0.03], [0.17, 0.035], [0.2, 0.07], [0.23, 0.06], [0.235, 0.02], [0.2, 0], [0, 0]]), make(0xf0be62, 0.32, 0.85));
    const eyes = [[-0.05, -0.05], [0.05, -0.05], [-0.05, 0.05], [0.05, 0.05]].map(([x, z]) => {
      const hole = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.012, 10), make(0x2a2014, 1));
      hole.position.set(x, 0.036, z);
      return hole;
    });
    add('Brass button', 'A brass button from somebody\'s good coat.', -8.7, landmarks.lowerTop(-8.7) + 0.9, 1.15, button, ...eyes);

    const thimble = mesh(lathe([[0.15, 0], [0.165, 0.02], [0.145, 0.04], [0.13, 0.2], [0.1, 0.29], [0.04, 0.32], [0, 0.325]]), make(0xdfe6ee, 0.28, 0.9));
    thimble.rotation.z = 0.5;
    thimble.position.y = 0.05;
    add('Thimble', 'A thimble. A wren has been using it as a bath.', 13.2, landmarks.lowerTop(13.2) + 0.7, 1.2, thimble);

    const glass = mesh(new THREE.SphereGeometry(0.17, 28, 20), new THREE.MeshPhysicalMaterial({ map: leaf.map, color: 0x9ff0d8, roughness: 0.04, clearcoat: 1, envMapIntensity: 3, emissive: 0x2f8f78, emissiveIntensity: 0.4 }));
    glass.position.y = 0.16;
    add('Marble', 'A green glass marble, warm from the sun.', 9.7, 1.55, 1.1, glass);

    const marks = [[0, 0.24, 0], [0, 0.24, Math.PI / 3], [0, 0.24, -Math.PI / 3]].map(([, long, turn]) => {
      const cut = mesh(new THREE.BoxGeometry(0.03, 0.02, long * 2), make(0x3a342b, 1));
      cut.rotation.y = turn;
      return cut;
    });
    const ring = mesh(new THREE.TorusGeometry(0.27, 0.014, 6, 40).rotateX(Math.PI / 2), make(0x3a342b, 1));
    add('Mason\'s mark', 'A mason\'s mark. Somebody was proud of this stone.', 14.6, landmarks.crest(14.6) - 1.0, 0.8, ...marks, ring);
  }

  /** Five of the eight are out on any one day, on the same spots, for sharp-eyed regulars. */
  lay(rand: Rng, count: number): void {
    const order = this.stock.map((find) => ({ find, key: rand() })).sort((a, b) => a.key - b.key);
    this.all = [];
    order.forEach(({ find }, i) => {
      find.found = false;
      find.age = 0;
      find.object.visible = i < count;
      if (i >= count) return;
      if (Math.hypot(find.u - HOME.u, find.v - HOME.v) < 1) find.u += 1.4;
      seat(find.object, this.wall, find.u, find.v, rand() * 1.2 + 0.4, 0.05);
      this.all.push(find);
    });
  }

  nearest(u: number, v: number): Find | null {
    let best: Find | null = null;
    let far = Infinity;
    for (const f of this.all) {
      const d = Math.hypot(f.u - u, f.v - v);
      if (!f.found && d < far) { far = d; best = f; }
    }
    return best;
  }

  update(dt: number): void {
    for (const f of this.all) {
      if (!f.found) continue;
      f.age += dt;
      // Lifted into view by the moss that grew under it.
      seat(f.object, this.wall, f.u, f.v, 0.8 + 0.5 * Math.exp(-f.age * 1.5) * Math.sin(f.age * 5), 0.05 + 0.27 * (1 - Math.exp(-f.age * 1.8)));
    }
  }
}
