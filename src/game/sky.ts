// One day of light. The sun comes up over the right end of the wall, climbs in
// front of it, and goes down behind the left end. Showers drift through at
// known times, and the sky, the sun, the fog and the air all follow.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, mix, smooth } from './noise';

export interface Shower { from: number; to: number; strength: number }

interface Key { at: number; sun: number; sunPower: number; high: number; low: number; hemi: number; ground: number; fill: number; stars: number }

// Colours of the day, from before sunrise to the first stars.
const KEYS: Key[] = [
  { at: 0, sun: 0xffb07a, sunPower: 2.4, high: 0x5f84ad, low: 0xf6c09a, hemi: 0xb4c6dc, ground: 0x6b604c, fill: 1.25, stars: 0.12 },
  { at: 0.09, sun: 0xffc48a, sunPower: 3.1, high: 0x5f93c6, low: 0xf4d6ac, hemi: 0xb9d0e6, ground: 0x6b6148, fill: 1.12, stars: 0 },
  { at: 0.28, sun: 0xffe9c8, sunPower: 3.2, high: 0x4c8fd0, low: 0xb9daee, hemi: 0xc4dcf0, ground: 0x6f6a4c, fill: 1.05, stars: 0 },
  { at: 0.48, sun: 0xfff3dc, sunPower: 3.3, high: 0x3f86cf, low: 0xb2d5ec, hemi: 0xc9e0f2, ground: 0x77704f, fill: 1.05, stars: 0 },
  { at: 0.72, sun: 0xffdca6, sunPower: 3.3, high: 0x4d86bd, low: 0xecd9b0, hemi: 0xbfd2e2, ground: 0x776a48, fill: 1.0, stars: 0 },
  { at: 0.86, sun: 0xffa55e, sunPower: 3.5, high: 0x4c6b9b, low: 0xf6b478, hemi: 0xa9b4cf, ground: 0x7a6450, fill: 1.3, stars: 0 },
  { at: 0.94, sun: 0xff7a48, sunPower: 2.2, high: 0x33426f, low: 0xe2845e, hemi: 0x8492ba, ground: 0x5c5048, fill: 1.5, stars: 0.35 },
  { at: 1, sun: 0xa7b6e8, sunPower: 0.85, high: 0x1c2648, low: 0x7a6076, hemi: 0x6f80ae, ground: 0x40404a, fill: 1.55, stars: 1 },
];

export interface Sky {
  dome: THREE.Mesh;
  sun: THREE.DirectionalLight;
  hemisphere: THREE.HemisphereLight;
  fog: THREE.FogExp2;
  /** 0 to 1: how hard it is raining now. */
  rain: number;
  /** 0 to 1: how much of the sky is cloud. */
  cloud: number;
  /** 0 to 1: a rainbow after the rain. */
  rainbow: number;
  /** 0 by day, 1 when the stars are out. */
  night: number;
  update(dt: number, day: number, showers: Shower[], focus: THREE.Vector3): void;
}

const vertexShader = `
  varying vec3 vWay;
  void main() {
    vWay = normalize(position);
    vec4 at = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
    gl_Position = at.xyww;
  }`;

const fragmentShader = `
  varying vec3 vWay;
  uniform vec3 uHigh;
  uniform vec3 uLow;
  uniform vec3 uSunColor;
  uniform vec3 uSun;
  uniform float uCloud;
  uniform float uStars;
  uniform float uRainbow;
  uniform float uTime;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; }
    return s;
  }
  void main() {
    vec3 way = normalize(vWay);
    float h = max(way.y, 0.0);
    vec3 color = mix(uLow, uHigh, pow(smoothstep(0.0, 0.75, h), 0.62));
    float toSun = max(dot(way, uSun), 0.0);
    color += uSunColor * (pow(toSun, 7.0) * 0.28 + pow(toSun, 60.0) * 0.5) * (1.0 - uCloud * 0.75);
    color += uSunColor * smoothstep(0.9988, 0.9994, toSun) * 7.0 * (1.0 - uCloud);
    vec2 drift = way.xz / (h + 0.22) * 1.15 + vec2(uTime * 0.006, uTime * 0.002);
    float field = fbm(drift);
    float cover = smoothstep(mix(0.56, 0.12, uCloud), mix(0.82, 0.62, uCloud), field) * smoothstep(0.0, 0.12, h);
    vec3 lit = mix(uLow, uSunColor, 0.35) * 1.05 + 0.1;
    vec3 under = mix(uLow, uHigh, 0.55) * 0.72;
    vec3 cloud = mix(lit, under, smoothstep(0.35, 0.95, field + uCloud * 0.2));
    cloud = mix(cloud, vec3(dot(cloud, vec3(0.33))) * vec3(0.8, 0.86, 0.94), uCloud * 0.8);
    color = mix(color, cloud, cover * 0.88);
    vec2 cell = floor(way.xy * 240.0 / (abs(way.z) + 0.5));
    float star = step(0.9962, hash(cell)) * (0.6 + 0.4 * sin(uTime * 1.4 + hash(cell + 3.0) * 30.0));
    color += vec3(0.85, 0.9, 1.0) * star * uStars * smoothstep(0.08, 0.35, h) * (1.0 - cover);
    float arc = acos(clamp(dot(way, normalize(vec3(0.24, -0.2, -1.0))), -1.0, 1.0));
    float band = (arc - 0.40) / 0.05;
    if (band > 0.0 && band < 1.0) {
      vec3 hue = clamp(abs(fract(vec3(0.78 - band * 0.78) + vec3(0.0, 0.667, 0.333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
      color += hue * uRainbow * 0.42 * smoothstep(0.0, 0.25, band) * smoothstep(1.0, 0.75, band) * smoothstep(-0.02, 0.1, way.y);
    }
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

export function buildSky(kit: Kit, scene: THREE.Scene): Sky {
  const uniforms = {
    uHigh: { value: new THREE.Color() }, uLow: { value: new THREE.Color() }, uSunColor: { value: new THREE.Color() },
    uSun: { value: new THREE.Vector3(0, 1, 0) }, uCloud: { value: 0 }, uStars: { value: 0 }, uRainbow: { value: 0 }, uTime: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, side: THREE.BackSide, depthWrite: false, fog: false });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(60, 40, 24), material);
  dome.frustumCulled = false;
  dome.renderOrder = -1;
  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.castShadow = true;
  const size = kit.quality === 'high' ? 2048 : 1024;
  sun.shadow.mapSize.set(size, size);
  sun.shadow.camera.left = -11;
  sun.shadow.camera.right = 11;
  sun.shadow.camera.top = 11;
  sun.shadow.camera.bottom = -11;
  sun.shadow.camera.near = 4;
  sun.shadow.camera.far = 90;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.045;
  sun.shadow.radius = 3;
  const hemisphere = new THREE.HemisphereLight(0xffffff, 0x777777, 1);
  const fog = new THREE.FogExp2(0xffffff, 0.012);
  scene.fog = fog;
  scene.add(dome, sun, sun.target, hemisphere);

  const moonAt = new THREE.Vector3(-0.35, 0.75, 0.6);
  const grey = new THREE.Color();
  const a = new THREE.Color();
  const blend = (out: THREE.Color, from: number, to: number, t: number) => out.setHex(from).lerp(a.setHex(to), t);

  const sky: Sky = {
    dome, sun, hemisphere, fog, rain: 0, cloud: 0, rainbow: 0, night: 0,
    update(dt, day, showers, focus) {
      let n = 0;
      while (n < KEYS.length - 2 && day > KEYS[n + 1].at) n += 1;
      const from = KEYS[n];
      const to = KEYS[n + 1];
      const t = smooth(from.at, to.at, day);

      let rain = 0;
      let cloud = 0;
      let rainbow = 0;
      for (const s of showers) {
        rain = Math.max(rain, smooth(s.from, s.from + 0.025, day) * (1 - smooth(s.to - 0.03, s.to, day)) * s.strength);
        cloud = Math.max(cloud, smooth(s.from - 0.05, s.from + 0.01, day) * (1 - smooth(s.to - 0.03, s.to + 0.05, day)) * mix(0.5, 1, s.strength));
        rainbow = Math.max(rainbow, smooth(s.to - 0.035, s.to + 0.005, day) * (1 - smooth(s.to + 0.035, s.to + 0.075, day)));
      }
      sky.rain = rain;
      sky.cloud = cloud;
      sky.rainbow = rainbow * smooth(0.1, 0.3, day);
      sky.night = mix(from.stars, to.stars, t);

      blend(uniforms.uHigh.value, from.high, to.high, t);
      blend(uniforms.uLow.value, from.low, to.low, t);
      blend(uniforms.uSunColor.value, from.sun, to.sun, t);
      sun.color.copy(uniforms.uSunColor.value);
      sun.intensity = mix(from.sunPower, to.sunPower, t) * mix(1, 0.2, cloud);
      blend(hemisphere.color, from.hemi, to.hemi, t);
      blend(hemisphere.groundColor, from.ground, to.ground, t);
      hemisphere.intensity = mix(from.fill, to.fill, t) * mix(1, 1.25, cloud) * 1.25;
      grey.setRGB(0.5, 0.56, 0.6).multiplyScalar(mix(0.95, 0.35, sky.night));
      uniforms.uHigh.value.lerp(grey, cloud * 0.72);
      grey.multiplyScalar(1.25);
      uniforms.uLow.value.lerp(grey, cloud * 0.6);
      uniforms.uCloud.value = clamp(0.18 + cloud * 0.82, 0, 1);
      uniforms.uStars.value = sky.night;
      uniforms.uRainbow.value = sky.rainbow;
      uniforms.uTime.value += dt;
      fog.color.copy(uniforms.uLow.value).lerp(uniforms.uHigh.value, 0.22);
      fog.density = mix(0.0062, 0.0135, cloud) + 0.009 * (1 - smooth(0, 0.14, day));

      // The sun's path. At the very end it hands over to a high pale moon.
      const turn = mix(-0.32, 1.12, day) * Math.PI;
      const high = Math.max(0.1, Math.sin(clamp(0.05 + day, 0, 1) * Math.PI));
      const across = Math.cos(clamp(turn / 1.44 + 0.32, 0, Math.PI));
      const front = mix(0.62, 0.95, Math.sin(day * Math.PI)) - smooth(0.8, 0.985, day) * 1.15;
      uniforms.uSun.value.set(across * 1.15, high * 1.05, front).normalize();
      const moon = smooth(0.955, 0.985, day);
      sun.position.copy(uniforms.uSun.value);
      if (moon > 0) sun.position.lerp(moonAt, moon).normalize();
      // Step the shadow with its own pixels, or the edges crawl as the moss moves.
      const pixel = 22 / size;
      sun.target.position.set(Math.round(focus.x / pixel) * pixel, Math.round(focus.y / pixel) * pixel, Math.round(focus.z / pixel) * pixel);
      sun.position.multiplyScalar(42).add(sun.target.position);
    },
  };
  return sky;
}

/** A small sky made in code, for every lit surface to reflect. */
export function skyReflections(kit: Kit): THREE.Texture {
  const room = new THREE.Scene();
  const canvas = kit.canvas2d(16, 128);
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, '#7fa6cf');
  g.addColorStop(0.46, '#e6ecdf');
  g.addColorStop(0.52, '#7b8655');
  g.addColorStop(1, '#3b4128');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 16, 128);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const shell = new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), new THREE.MeshBasicMaterial({ map, side: THREE.BackSide }));
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(1.3, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 8, 6.4) }));
  lamp.position.set(4, 6, 5);
  room.add(shell, lamp);
  const maker = new THREE.PMREMGenerator(kit.renderer);
  const made = maker.fromScene(room, 0.03).texture;
  maker.dispose();
  return made;
}
