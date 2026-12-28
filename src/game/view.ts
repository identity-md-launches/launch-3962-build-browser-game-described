// The camera, and the last touches to the picture: a soft glow and darker corners.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import type { Kit } from '../platform/kit/types';
import { clamp, ease, mix, smooth } from './noise';
import type { Wall, WallPoint } from './wall';

const UP = new THREE.Vector3(0, 1, 0);

/** Follows the moss from in front of the wall. The player can look around within a wide cone, never through the stone. */
export class Follow {
  yaw = 0;
  pitch = 0;
  private bearing = 0;
  private lie = 0;
  private quiet = 0;
  readonly focus = new THREE.Vector3();
  private readonly point: WallPoint = { position: new THREE.Vector3(), normal: new THREE.Vector3() };
  private readonly goal = new THREE.Vector3();
  /** Screen right and screen up-and-in, for steering by. */
  readonly right = new THREE.Vector3(1, 0, 0);
  readonly ahead = new THREE.Vector3(0, 1, 0);

  constructor(readonly camera: THREE.PerspectiveCamera, private readonly wall: Wall) {}

  reset(): void {
    this.yaw = 0;
    this.pitch = 0;
    this.quiet = 0;
  }

  look(x: number, y: number, moving: boolean, dt: number): void {
    this.yaw = clamp(this.yaw - x, -1.2, 1.2);
    this.pitch = clamp(this.pitch - y, -0.75, 0.95);
    this.quiet = Math.abs(x) + Math.abs(y) > 0.0004 ? 0 : this.quiet + dt;
    // Left alone while the moss travels, the view drifts back square to the wall.
    if (moving && this.quiet > 4) {
      this.yaw *= 1 - ease(0.35, dt);
      this.pitch *= 1 - ease(0.35, dt);
    }
  }

  /** `back` stretches the distance; `aside` slides the subject across the picture. */
  place(u: number, v: number, dt: number, snap: boolean, back: number, aside: number, raise: number): void {
    this.wall.at(u, v, this.point);
    this.goal.copy(this.point.position).addScaledVector(this.point.normal, 0.35);
    const lie = smooth(0.1, 0.95, this.point.normal.y);
    if (snap) {
      this.focus.copy(this.goal);
      this.bearing = this.wall.facing(u);
      this.lie = lie;
    } else {
      this.focus.lerp(this.goal, ease(4.5, dt));
      this.bearing += (this.wall.facing(u) - this.bearing) * ease(1.6, dt);
      this.lie += (lie - this.lie) * ease(1.5, dt);
    }
    const tall = clamp(1.25 / this.camera.aspect, 1, 1.75);
    const distance = 5.9 * mix(1, tall, 0.55) * back;
    const pitch = clamp(mix(0.17, 0.42, this.lie) + this.pitch + raise, -0.3, 1.3);
    const yaw = this.bearing + this.yaw;
    const flat = Math.cos(pitch) * distance;
    this.camera.position.set(this.focus.x + Math.sin(yaw) * flat, Math.max(0.7, this.focus.y + Math.sin(pitch) * distance), this.focus.z + Math.cos(yaw) * flat);
    this.right.set(Math.cos(yaw), 0, -Math.sin(yaw));
    this.camera.lookAt(this.focus.x - this.right.x * aside, this.focus.y + mix(0.35, 1.2, this.lie) + (back - 1) * 0.6, this.focus.z - this.right.z * aside);
    this.camera.updateMatrixWorld();
    this.camera.getWorldDirection(this.ahead);
    this.ahead.addScaledVector(UP, 0.9).normalize();
  }
}

export interface Picture {
  /** Make every shader now, the ones for rain and dusk too, so nothing stutters when it first appears. */
  warm(renderer: THREE.WebGLRenderer): void;
  render(renderer: THREE.WebGLRenderer): void;
  /** 0 to 1: the warmth of low sun. */
  glow: { value: number };
  /** 0 to 1: how much the edges behind the read-outs are quietened. */
  quiet: { value: number };
}

// Darker along the top and bottom in play, so pale read-outs hold over bright moss.
const QUIET = `
  uniform float uQuiet;
  float quiet(vec2 at) {
    float sides = 0.55 + 0.45 * smoothstep(0.12, 0.42, abs(at.x - 0.5));
    return uQuiet * (0.62 * smoothstep(0.24, 0.03, at.y) * sides + 0.5 * smoothstep(0.86, 0.98, at.y));
  }`;

export function buildPicture(kit: Kit, scene: THREE.Scene, camera: THREE.PerspectiveCamera): Picture {
  const size = new THREE.Vector2();
  const old = new THREE.Vector2();
  kit.renderer.getDrawingBufferSize(old);
  const target = new THREE.WebGLRenderTarget(Math.max(1, old.x), Math.max(1, old.y), { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(kit.renderer, target);
  composer.setPixelRatio(1);
  composer.setSize(Math.max(1, old.x), Math.max(1, old.y));
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(old.x / 2, old.y / 2), 0.22, 0.7, 0.9));
  composer.addPass(new OutputPass());
  const picture: { value: THREE.Texture | null } = { value: null };
  const glow = { value: 0 };
  const quiet = { value: 0 };
  composer.addPass(new ShaderPass(new THREE.ShaderMaterial({
    uniforms: { tDiffuse: picture, uGlow: glow, uQuiet: quiet },
    vertexShader: 'varying vec2 vUv;\nvoid main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform float uGlow;
      ${QUIET}
      varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() {
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        vec2 d = vUv - 0.5;
        float corner = smoothstep(0.3, 0.86, length(d * vec2(1.05, 1.0)));
        float light = dot(c, vec3(0.3, 0.59, 0.11));
        c = mix(vec3(light), c, 1.08);
        c = mix(c, c * vec3(1.06, 1.0, 0.9), uGlow);
        c *= 1.0 - corner * 0.42;
        c *= 1.0 - quiet(vUv);
        c += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
        gl_FragColor = vec4(c, 1.0);
      }`,
  })));
  // At Low the passes above are skipped, so the same shade is laid over the view as one plain sheet.
  const veil = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: { uQuiet: quiet }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv;\nvoid main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `varying vec2 vUv;\n${QUIET}\nvoid main() { gl_FragColor = vec4(0.0, 0.0, 0.0, quiet(vUv)); }`,
  }));
  veil.frustumCulled = false;
  veil.renderOrder = 1000;
  scene.add(veil);
  return {
    glow,
    quiet,
    warm(renderer) {
      if (kit.quality !== 'low') renderer.setRenderTarget(target);
      renderer.compile(scene, camera);
      renderer.setRenderTarget(null);
    },
    render(renderer) {
      veil.visible = kit.quality === 'low';
      if (kit.quality === 'low') { renderer.render(scene, camera); return; }
      renderer.getDrawingBufferSize(size);
      if (!size.equals(old)) { old.copy(size); composer.setSize(size.x, size.y); }
      composer.render();
    },
  };
}
