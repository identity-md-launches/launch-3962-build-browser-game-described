// Every surface in the game is painted here, in code, when the game starts.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, fbmField, makeRng } from './noise';

function finish(canvas: HTMLCanvasElement, repeat: boolean, colour: boolean): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function context(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  return canvas.getContext('2d') as CanvasRenderingContext2D;
}

export interface Surface { map: THREE.CanvasTexture; bump: THREE.CanvasTexture }

/** Paint a tiling surface from a rule that turns noise into a colour and a height, each 0 to 1. */
function surface(kit: Kit, size: number, rule: (i: number, x: number, y: number, out: number[]) => void): Surface {
  const colour = kit.canvas2d(size, size);
  const height = kit.canvas2d(size, size);
  const cc = context(colour);
  const hc = context(height);
  const ci = cc.createImageData(size, size);
  const hi = hc.createImageData(size, size);
  const out = [0, 0, 0, 0];
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = y * size + x;
      rule(i, x, y, out);
      ci.data[i * 4] = clamp(out[0], 0, 1) * 255;
      ci.data[i * 4 + 1] = clamp(out[1], 0, 1) * 255;
      ci.data[i * 4 + 2] = clamp(out[2], 0, 1) * 255;
      ci.data[i * 4 + 3] = 255;
      const h = clamp(out[3], 0, 1) * 255;
      hi.data[i * 4] = h;
      hi.data[i * 4 + 1] = h;
      hi.data[i * 4 + 2] = h;
      hi.data[i * 4 + 3] = 255;
    }
  }
  cc.putImageData(ci, 0, 0);
  hc.putImageData(hi, 0, 0);
  return { map: finish(colour, true, true), bump: finish(height, true, false) };
}

/** Old limestone: grain, pits, and pale rounds of lichen. Multiplies the colour of each stone. */
export function stoneSurface(kit: Kit): Surface {
  const size = 512;
  const body = fbmField(size, 5, 6, 12);
  const grain = fbmField(size, 64, 3, 29);
  const spots = fbmField(size, 9, 4, 44);
  const pits = fbmField(size, 40, 2, 71);
  return surface(kit, size, (i, _x, _y, out) => {
    const g = 0.62 + (body[i] - 0.5) * 0.9 + (grain[i] - 0.5) * 0.55;
    const pit = Math.max(0, pits[i] - 0.66) * 3;
    const lichen = clamp((spots[i] - 0.6) * 9, 0, 1) * (0.55 + grain[i] * 0.7);
    const gold = clamp((spots[i] - 0.68) * 14, 0, 1) * clamp((body[i] - 0.45) * 8, 0, 1);
    const shade = g - pit * 0.5;
    out[0] = shade + lichen * 0.24 + gold * 0.2;
    out[1] = shade * 0.985 + lichen * 0.27 + gold * 0.08;
    out[2] = shade * 0.94 + lichen * 0.18 - gold * 0.16;
    out[3] = 0.35 + (body[i] - 0.5) * 0.8 + (grain[i] - 0.5) * 0.5 - pit * 0.6 + lichen * 0.16;
  });
}

/** Turf seen from above, for the ground under the grass. */
export function turfSurface(kit: Kit): Surface {
  const size = 256;
  const body = fbmField(size, 5, 5, 91);
  const grain = fbmField(size, 48, 2, 93);
  return surface(kit, size, (i, _x, _y, out) => {
    const s = 0.5 + (body[i] - 0.5) * 0.9 + (grain[i] - 0.5) * 0.8;
    const soil = clamp((0.42 - body[i]) * 6, 0, 1);
    out[0] = 0.26 * s + soil * 0.1;
    out[1] = 0.36 * s + soil * 0.02;
    out[2] = 0.13 * s + soil * 0.02;
    out[3] = s;
  });
}

/** Ridged bark. */
export function barkSurface(kit: Kit): Surface {
  const size = 256;
  const body = fbmField(size, 6, 5, 131);
  const wide = fbmField(size, 3, 3, 137);
  return surface(kit, size, (i, x, _y, out) => {
    const ridge = Math.abs(Math.sin((x / size) * Math.PI * 14 + (wide[i] - 0.5) * 9));
    const s = 0.25 + ridge * 0.45 + (body[i] - 0.5) * 0.6;
    out[0] = 0.5 * s;
    out[1] = 0.42 * s;
    out[2] = 0.33 * s;
    out[3] = s;
  });
}

/** Leaves in a mass, for bushes and tree crowns. */
export function leafSurface(kit: Kit): Surface {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const heights = kit.canvas2d(size, size);
  const cc = context(canvas);
  const hc = context(heights);
  cc.fillStyle = '#1c2c14';
  cc.fillRect(0, 0, size, size);
  hc.fillStyle = '#000';
  hc.fillRect(0, 0, size, size);
  const rand = makeRng(5);
  for (let n = 0; n < 1500; n += 1) {
    const x = rand() * size;
    const y = rand() * size;
    const long = 6 + rand() * 9;
    const turn = rand() * Math.PI * 2;
    const lift = n / 1500;
    const light = 24 + lift * 26 + rand() * 9;
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        if (x + ox < -16 || x + ox > size + 16 || y + oy < -16 || y + oy > size + 16) continue;
        for (const [ctx, fill] of [[cc, `hsl(${82 + rand() * 26}, ${34 + rand() * 16}%, ${light}%)`], [hc, `rgb(${60 + lift * 190}, ${60 + lift * 190}, ${60 + lift * 190})`]] as Array<[CanvasRenderingContext2D, string]>) {
          ctx.fillStyle = fill;
          ctx.beginPath();
          ctx.ellipse(x + ox, y + oy, long, long * 0.42, turn, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }
  return { map: finish(canvas, true, true), bump: finish(heights, true, false) };
}

/** Bands and growth lines around a snail's shell. */
export function shellSurface(kit: Kit): Surface {
  const size = 256;
  const body = fbmField(size, 8, 4, 210);
  return surface(kit, size, (i, x, y, out) => {
    const across = y / size;
    const band = Math.exp(-(((across - 0.3) / 0.05) ** 2)) + 0.8 * Math.exp(-(((across - 0.62) / 0.035) ** 2));
    const lines = 0.5 + 0.5 * Math.sin((x / size) * Math.PI * 60 + body[i] * 5);
    const s = 0.82 + (body[i] - 0.5) * 0.4 + lines * 0.12;
    const dark = clamp(band, 0, 1) * 0.72;
    out[0] = 0.86 * s * (1 - dark * 0.72);
    out[1] = 0.62 * s * (1 - dark * 0.86);
    out[2] = 0.36 * s * (1 - dark * 0.9);
    out[3] = 0.35 + lines * 0.4 + body[i] * 0.2;
  });
}

/** A soft round spot, for glows, motes and the shade under small things. */
export function glowTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(128, 128);
  const ctx = context(canvas);
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255, 255, 255, 1)');
  g.addColorStop(0.35, 'rgba(255, 255, 255, 0.45)');
  g.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return finish(canvas, false, true);
}
