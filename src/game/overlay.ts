// What is drawn over the view: the day as a low arc with the sun on it and the
// showers marked, and small signs for water, seeds, earth, fireflies, the snail
// and its bed.
// Everything is placed in the room the kit says it leaves free.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';
import { clamp } from './noise';
import type { Shower } from './sky';

export type SignKind = 'water' | 'snail' | 'home' | 'seed' | 'soil' | 'light';
export interface Sign { kind: SignKind; at: THREE.Vector3; distance: number; urgent: boolean }

const view = new THREE.Vector3();
const INK = 'rgba(247, 243, 230, 0.96)';
const SHADE = 'rgba(17, 22, 14, 0.62)';
const WATER = 'rgba(190, 228, 250, 0.98)';

/** Something from play is still on the overlay. */
let marked = false;

/**
 * Leave nothing on the overlay outside play. The canvas is given its size again,
 * which empties it for certain: after a clear with no drawing behind it a
 * browser may go on showing the last picture.
 */
export function clearOverlay(canvas: HTMLCanvasElement): void {
  if (!marked) return;
  marked = false;
  const { width } = canvas;
  canvas.width = width;
}

function drop(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.beginPath();
  ctx.moveTo(x, y - r * 1.5);
  ctx.bezierCurveTo(x + r * 0.4, y - r * 0.7, x + r, y - r * 0.2, x + r, y + r * 0.35);
  ctx.arc(x, y + r * 0.35, r, 0, Math.PI);
  ctx.bezierCurveTo(x - r, y - r * 0.2, x - r * 0.4, y - r * 0.7, x, y - r * 1.5);
}

function pill(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number): void {
  const r = h / 2;
  ctx.beginPath();
  ctx.arc(x + r, y + r, r, Math.PI / 2, Math.PI * 1.5);
  ctx.arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2);
  ctx.closePath();
}

/** Draws the day and returns its lower edge when it stands in the free room, or 0 when it sits in the top row. */
function drawDay(ctx: CanvasRenderingContext2D, layout: HudLayout, day: number, showers: Shower[]): number {
  const { free, inset, width, height } = layout;
  const phone = layout.shape !== 'wide';
  const w = phone ? 128 : 172;
  const h = phone ? 36 : 44;
  // In the top row beside the objective if it fits there, or just under the row.
  let rowEnd = width - inset.right;
  for (const piece of [layout.pause, layout.counters]) if (piece && piece.top + piece.bottom < height) rowEnd = Math.min(rowEnd, piece.left);
  const rowStart = layout.objective ? layout.objective.right : inset.left;
  const inRow = rowEnd - rowStart >= w + 28;
  const x = inRow ? clamp(width / 2 - w / 2, rowStart + 14, rowEnd - 14 - w) : (free.left + free.right) / 2 - w / 2;
  const y = inRow ? inset.top + 12 : free.top + 8;
  ctx.fillStyle = SHADE;
  pill(ctx, x, y, w, h);
  ctx.fill();
  const x0 = x + h * 0.5;
  const x1 = x + w - h * 0.5;
  const base = y + h - 11;
  const rise = h - 24;
  const at = (t: number): [number, number] => [x0 + (x1 - x0) * t, base - Math.sin(t * Math.PI) * rise];
  const trace = (from: number, to: number) => {
    ctx.beginPath();
    for (let i = 0; i <= 24; i += 1) {
      const [px, py] = at(from + ((to - from) * i) / 24);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
  };
  ctx.lineCap = 'round';
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(247, 243, 230, 0.34)';
  trace(0, 1);
  ctx.strokeStyle = 'rgba(247, 222, 150, 0.95)';
  trace(0, Math.max(0.004, day));
  for (const s of showers) {
    const [px, py] = at((s.from + s.to) / 2);
    ctx.fillStyle = day > s.to ? 'rgba(190, 222, 240, 0.4)' : WATER;
    drop(ctx, px, py + 8, 3);
    ctx.fill();
  }
  const [sx, sy] = at(day);
  ctx.fillStyle = 'rgba(17, 22, 14, 0.6)';
  ctx.beginPath();
  ctx.arc(sx, sy, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd873';
  ctx.beginPath();
  ctx.arc(sx, sy, 5.5, 0, Math.PI * 2);
  ctx.fill();
  return y + h;
}

function drawSign(ctx: CanvasRenderingContext2D, kind: SignKind, x: number, y: number, size: number, arrow: number | null): void {
  ctx.fillStyle = SHADE;
  ctx.beginPath();
  ctx.arc(x, y, size, 0, Math.PI * 2);
  ctx.fill();
  if (arrow !== null) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(arrow);
    ctx.beginPath();
    ctx.moveTo(size + 7, 0);
    ctx.lineTo(size + 0.5, -5);
    ctx.lineTo(size + 0.5, 5);
    ctx.closePath();
    ctx.fillStyle = INK;
    ctx.fill();
    ctx.restore();
  }
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  if (kind === 'water') {
    ctx.fillStyle = WATER;
    drop(ctx, x, y + size * 0.08, size * 0.4);
    ctx.fill();
  } else if (kind === 'snail') {
    ctx.strokeStyle = 'rgba(255, 205, 140, 0.98)';
    ctx.beginPath();
    for (let i = 0; i <= 40; i += 1) {
      const t = i / 40;
      const a = t * Math.PI * 4.2 + 1.2;
      const r = size * 0.62 * t;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
    ctx.stroke();
  } else if (kind === 'seed') {
    // A tuft on the wind.
    ctx.strokeStyle = 'rgba(255, 221, 138, 0.98)';
    ctx.beginPath();
    for (const a of [-0.95, -0.48, 0, 0.48, 0.95]) {
      ctx.moveTo(x, y + size * 0.28);
      ctx.lineTo(x + Math.sin(a) * size * 0.68, y + size * 0.28 - Math.cos(a) * size * 0.8);
    }
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 221, 138, 0.98)';
    ctx.beginPath();
    ctx.ellipse(x, y + size * 0.42, size * 0.13, size * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'soil') {
    // Two leaves over a line of earth.
    ctx.strokeStyle = 'rgba(222, 178, 138, 0.98)';
    ctx.beginPath();
    ctx.moveTo(x - size * 0.55, y + size * 0.48);
    ctx.lineTo(x + size * 0.55, y + size * 0.48);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(206, 228, 140, 0.98)';
    ctx.fillStyle = 'rgba(206, 228, 140, 0.98)';
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.44);
    ctx.lineTo(x, y - size * 0.05);
    ctx.stroke();
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + s * size * 0.12, y - size * 0.55, x + s * size * 0.62, y - size * 0.5);
      ctx.quadraticCurveTo(x + s * size * 0.5, y, x, y);
      ctx.fill();
    }
  } else if (kind === 'light') {
    ctx.fillStyle = 'rgba(232, 246, 130, 0.98)';
    ctx.strokeStyle = 'rgba(232, 246, 130, 0.98)';
    ctx.beginPath();
    ctx.arc(x, y, size * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2;
      ctx.moveTo(x + Math.cos(a) * size * 0.44, y + Math.sin(a) * size * 0.44);
      ctx.lineTo(x + Math.cos(a) * size * 0.66, y + Math.sin(a) * size * 0.66);
    }
    ctx.stroke();
  } else {
    ctx.strokeStyle = 'rgba(206, 228, 140, 0.98)';
    ctx.beginPath();
    ctx.arc(x, y + size * 0.3, size * 0.52, Math.PI, 0);
    ctx.lineTo(x - size * 0.52, y + size * 0.3);
    ctx.stroke();
  }
}

export interface OverlayState {
  camera: THREE.PerspectiveCamera;
  day: number;
  showers: Shower[];
  signs: Sign[];
  time: number;
  still: boolean;
  /** 1 in play, falling to 0 as the day closes. */
  shown: number;
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, state: OverlayState): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (state.shown < 0.02) return;
  marked = true;
  ctx.globalAlpha = state.shown;
  const dayEnd = drawDay(ctx, layout, state.day, state.showers);

  const { camera } = state;
  const { free, width, height } = layout;
  const size = 13;
  const margin = size + 12;
  const left = free.left + margin;
  const right = free.right - margin;
  const high = Math.max(free.top, dayEnd) + margin;
  const low = free.bottom - margin;
  if (right - left < 60 || low - high < 24) { ctx.globalAlpha = 1; return; }
  const tan = Math.tan((camera.fov * Math.PI) / 360);
  const taken: Array<[number, number]> = [];
  for (const sign of state.signs) {
    view.copy(sign.at).applyMatrix4(camera.matrixWorldInverse);
    const depth = -view.z;
    let x = depth > 0.1 ? width / 2 + (view.x / (depth * tan * camera.aspect)) * (width / 2) : view.x >= 0 ? width * 2 : -width;
    let y = depth > 0.1 ? height / 2 - (view.y / (depth * tan)) * (height / 2) - 30 : height * 0.5;
    let arrow: number | null = null;
    if (x < left || x > right || y < high || y > low) {
      const cx = clamp(width / 2, left, right);
      const cy = clamp(height / 2, high, low);
      const dx = x - cx;
      const dy = y - cy;
      const kx = dx > 0 ? (right - cx) / dx : dx < 0 ? (left - cx) / dx : 1;
      const ky = dy > 0 ? (low - cy) / dy : dy < 0 ? (high - cy) / dy : 1;
      const k = Math.min(kx, ky, 1);
      x = cx + dx * k;
      y = cy + dy * k;
      arrow = Math.atan2(dy, dx);
    }
    // Two signs never sit on one another: the later one steps along the edge.
    const gap = size * 2 + 11;
    for (let tries = 0; tries < 6; tries += 1) {
      const clash = taken.find(([tx, ty]) => Math.hypot(tx - x, ty - y) < gap - 1);
      if (!clash) break;
      y = clash[1] + (y >= clash[1] && clash[1] + gap < low ? gap : -gap);
    }
    if (y < high || y > low) continue;
    taken.push([x, y]);
    const pulse = !sign.urgent ? 1 : state.still ? 1.1 : 1 + 0.12 * Math.sin(state.time * 4);
    ctx.globalAlpha = state.shown * (sign.urgent ? 1 : clamp(1.15 - sign.distance / 42, 0.5, 0.95));
    drawSign(ctx, sign.kind, x, y, size * pulse, arrow);
  }
  ctx.globalAlpha = 1;
}
