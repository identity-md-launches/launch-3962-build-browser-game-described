// What is in the air: rain, the small rings it makes on the stone, pollen in
// the sun, fireflies at dusk, and bright specks thrown up by growth.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { landmarks, REACH, type Wall, type WallPoint } from './wall';
import { glowTexture } from './textures';

const RAIN_BOX = new THREE.Vector3(26, 16, 22);

const rainVertex = `
  attribute vec4 aDrop;
  uniform vec3 uCentre;
  uniform vec3 uBox;
  uniform float uTime;
  uniform float uRain;
  varying float vAlpha;
  void main() {
    vec3 fall = vec3(aDrop.x * uBox.x + uTime * 0.9, aDrop.y * uBox.y - uTime * (12.0 + aDrop.w * 5.0), aDrop.z * uBox.z);
    vec3 at = uCentre + mod(fall - uCentre, uBox) - uBox * 0.5;
    at += vec3(-0.03, 0.42 + aDrop.w * 0.25, 0.0) * position.y;
    vAlpha = step(aDrop.w * 0.98, uRain) * (0.2 + 0.42 * position.y);
    vec4 view = viewMatrix * vec4(at, 1.0);
    vAlpha *= smoothstep(1.5, 5.0, -view.z);
    view.x += position.x * 0.0062;
    gl_Position = projectionMatrix * view;
  }`;
const rainFragment = `
  uniform vec3 uTint;
  varying float vAlpha;
  void main() {
    if (vAlpha < 0.01) discard;
    gl_FragColor = vec4(uTint, vAlpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

const moteVertex = `
  attribute vec4 aLook;
  attribute float aSize;
  uniform float uScale;
  varying vec4 vLook;
  void main() {
    vLook = aLook;
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = min(aSize * uScale / max(0.1, -view.z), uScale * 0.075);
    vLook.a *= smoothstep(0.8, 2.6, -view.z);
    gl_Position = projectionMatrix * view;
  }`;
const moteFragment = `
  uniform sampler2D uMap;
  varying vec4 vLook;
  void main() {
    float soft = texture2D(uMap, gl_PointCoord).a;
    float a = soft * soft * vLook.a;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vLook.rgb, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

interface Mote { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; span: number; size: number; r: number; g: number; b: number; lift: number }

export class Air {
  readonly group = new THREE.Group();
  private readonly rain = { uCentre: { value: new THREE.Vector3() }, uBox: { value: RAIN_BOX }, uTime: { value: 0 }, uRain: { value: 0 }, uTint: { value: new THREE.Color(0.75, 0.82, 0.88) } };
  private readonly rainMesh: THREE.Mesh;
  private readonly motes: Mote[] = [];
  private readonly places: Float32Array;
  private readonly looks: Float32Array;
  private readonly sizes: Float32Array;
  private readonly points: THREE.Points;
  private readonly scale = { value: 600 };
  /** Steady lights to draw this frame: x, y, z, size, r, g, b, strength. */
  private readonly lamps: number[] = [];
  private readonly rings: THREE.InstancedMesh;
  private readonly ringAge: number[] = [];
  private readonly ringAt: THREE.Matrix4[] = [];
  private nextRing = 0;
  private readonly point: WallPoint = { position: new THREE.Vector3(), normal: new THREE.Vector3() };
  private readonly most: number;
  private readonly size = new THREE.Vector2();

  constructor(private readonly kit: Kit, private readonly wall: Wall) {
    const drops = kit.quality === 'low' ? 700 : kit.quality === 'medium' ? 2600 : 5200;
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    const seeds = new Float32Array(drops * 4);
    for (let i = 0; i < seeds.length; i += 1) seeds[i] = Math.random();
    g.setAttribute('aDrop', new THREE.InstancedBufferAttribute(seeds, 4));
    g.instanceCount = drops;
    this.rainMesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.rain, vertexShader: rainVertex, fragmentShader: rainFragment, transparent: true, depthWrite: false }));
    this.rainMesh.frustumCulled = false;
    this.rainMesh.visible = false;

    this.most = kit.quality === 'low' ? 240 : 620;
    const room = this.most + 60;
    this.places = new Float32Array(room * 3);
    this.looks = new Float32Array(room * 4);
    this.sizes = new Float32Array(room);
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(this.places, 3));
    pg.setAttribute('aLook', new THREE.BufferAttribute(this.looks, 4));
    pg.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1));
    this.points = new THREE.Points(pg, new THREE.ShaderMaterial({ uniforms: { uMap: { value: glowTexture(kit) }, uScale: this.scale }, vertexShader: moteVertex, fragmentShader: moteFragment, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.points.frustumCulled = false;

    this.rings = new THREE.InstancedMesh(new THREE.RingGeometry(0.78, 1, 18).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xcfe0e6, transparent: true, opacity: 0.34, depthWrite: false }), 90);
    this.rings.frustumCulled = false;
    const none = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < 90; i += 1) { this.ringAge.push(9); this.ringAt.push(new THREE.Matrix4()); this.rings.setMatrixAt(i, none); }
    this.group.add(this.rainMesh, this.points, this.rings);
  }

  mote(m: Partial<Mote> & { x: number; y: number; z: number }): void {
    if (this.motes.length >= this.most) return;
    const span = m.span ?? 1;
    this.motes.push({ x: m.x, y: m.y, z: m.z, vx: m.vx ?? 0, vy: m.vy ?? 0, vz: m.vz ?? 0, life: span, span, size: m.size ?? 0.08, r: m.r ?? 1, g: m.g ?? 1, b: m.b ?? 1, lift: m.lift ?? 0 });
  }

  /** A soft glow at a point, for this frame only. */
  lamp(x: number, y: number, z: number, size: number, r: number, g: number, b: number, strength: number): void {
    if (this.lamps.length < 60 * 8) this.lamps.push(x, y, z, size, r, g, b, strength);
  }

  /** A soft puff of specks, off the wall. */
  puff(at: THREE.Vector3, way: THREE.Vector3, count: number, speed: number, colour: THREE.Color): void {
    for (let i = 0; i < count; i += 1) {
      this.mote({
        x: at.x + (Math.random() - 0.5) * 0.7, y: at.y + (Math.random() - 0.5) * 0.7, z: at.z + (Math.random() - 0.5) * 0.7,
        vx: way.x * speed + (Math.random() - 0.5) * speed, vy: way.y * speed + (Math.random() - 0.3) * speed, vz: way.z * speed + (Math.random() - 0.5) * speed,
        span: 0.9 + Math.random() * 1.3, size: 0.05 + Math.random() * 0.07, r: colour.r * 1.5, g: colour.g * 1.5, b: colour.b * 1.5, lift: 0.12,
      });
    }
  }

  update(dt: number, centre: THREE.Vector3, u: number, rain: number, sun: number, dusk: number): void {
    this.rain.uTime.value = (this.rain.uTime.value + dt) % 600;
    this.rain.uRain.value = rain;
    this.rain.uCentre.value.copy(centre);
    this.rainMesh.visible = rain > 0.01;

    // Rings where drops land on stone that faces up.
    if (rain > 0.05 && Math.random() < rain * dt * 70) {
      const uu = Math.max(-REACH, Math.min(REACH, u + (Math.random() - 0.5) * 12));
      const ledge = Math.random() < 0.45;
      const a = ledge ? landmarks.lowerTop(uu) : landmarks.crest(uu);
      const b = ledge ? landmarks.ledgeBack(uu) : landmarks.farEdge(uu);
      this.wall.at(uu, a + 0.15 + Math.random() * (b - a - 0.3), this.point);
      const i = this.nextRing;
      this.nextRing = (i + 1) % this.ringAge.length;
      this.ringAge[i] = 0;
      this.ringAt[i].makeTranslation(this.point.position.x, this.point.position.y + 0.09, this.point.position.z);
    }
    const m = new THREE.Matrix4();
    for (let i = 0; i < this.ringAge.length; i += 1) {
      this.ringAge[i] += dt;
      const t = this.ringAge[i] / 0.45;
      const s = t < 1 ? 0.03 + t * 0.14 : 0;
      m.copy(this.ringAt[i]).scale(new THREE.Vector3(s, s, s));
      this.rings.setMatrixAt(i, m);
    }
    this.rings.instanceMatrix.needsUpdate = true;

    // Pollen in the sun, fireflies when it goes.
    if (Math.random() < dt * 9 * sun * (1 - rain)) {
      this.mote({ x: centre.x + (Math.random() - 0.5) * 11, y: centre.y + (Math.random() - 0.4) * 6, z: centre.z + Math.random() * 4, vx: 0.12 + Math.random() * 0.2, vy: 0.04, vz: (Math.random() - 0.5) * 0.15, span: 4 + Math.random() * 3, size: 0.02, r: 1.3, g: 1.1, b: 0.7 });
    }
    if (Math.random() < dt * 7 * dusk * (1 - rain)) {
      // Far ones, over the meadow. The ones that can be gathered are in fireflies.ts.
      this.mote({ x: centre.x + (Math.random() - 0.5) * 30, y: Math.max(0.6, centre.y + (Math.random() - 0.5) * 8), z: centre.z - 7 - Math.random() * 10, vx: (Math.random() - 0.5) * 0.5, vy: 0.12 + Math.random() * 0.2, vz: (Math.random() - 0.5) * 0.5, span: 3.5 + Math.random() * 3, size: 0.085, r: 2.4, g: 2.6, b: 0.7 });
    }

    this.kit.renderer.getDrawingBufferSize(this.size);
    this.scale.value = this.size.y * 1.15;
    let n = 0;
    for (let i = this.motes.length - 1; i >= 0; i -= 1) {
      const p = this.motes[i];
      p.life -= dt;
      if (p.life <= 0) { this.motes[i] = this.motes[this.motes.length - 1]; this.motes.pop(); }
    }
    for (const p of this.motes) {
      const slow = 1 - Math.min(1, dt * 0.8);
      p.vy += p.lift * dt;
      if (p.span < 3) { p.vx *= slow; p.vy *= slow; p.vz *= slow; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      const t = p.life / p.span;
      this.places.set([p.x, p.y, p.z], n * 3);
      this.looks.set([p.r, p.g, p.b, Math.min(1, (1 - t) * 6) * Math.min(1, t * 2.5) * 0.75], n * 4);
      this.sizes[n] = p.size * 2;
      n += 1;
    }
    for (let i = 0; i < this.lamps.length; i += 8) {
      this.places.set([this.lamps[i], this.lamps[i + 1], this.lamps[i + 2]], n * 3);
      this.looks.set([this.lamps[i + 4], this.lamps[i + 5], this.lamps[i + 6], this.lamps[i + 7]], n * 4);
      this.sizes[n] = this.lamps[i + 3] * 2;
      n += 1;
    }
    this.lamps.length = 0;
    const pg = this.points.geometry;
    pg.setDrawRange(0, n);
    pg.getAttribute('position').needsUpdate = true;
    pg.getAttribute('aLook').needsUpdate = true;
    pg.getAttribute('aSize').needsUpdate = true;
  }

  clear(): void { this.motes.length = 0; this.lamps.length = 0; }
}
