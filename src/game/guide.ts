// What the objective says. The morning is the lesson: each line names the one
// thing worth trying next, and moves on as soon as it has been done.
import type { InputState } from '../platform/kit/types';
import type { Need } from './snail';

/** The words for a control on whatever the player is using. */
export function button(input: InputState, name: string, key: string, pad: string): string {
  return input.device === 'touch' ? name : input.device === 'gamepad' ? pad : key;
}

export interface GuideState {
  input: InputState;
  day: number;
  rain: number;
  need: Need;
  /** The snail is up and about. */
  awake: boolean;
  abed: boolean;
  /** It has had its shelter in this spell of weather. */
  spellDone: boolean;
  bedMade: boolean;
  drips: number;
  dripsRunning: number;
  dripsInAll: number;
  /** Grow has been used at least once today. */
  hasGrown: boolean;
  buds: number;
  opened: number;
  /** Seeds in the cups, and seeds ripe on the wall. */
  seeds: number;
  ripe: number;
  planted: number;
  room: boolean;
  wild: number;
  riding: number;
  finds: number;
}

export function objective(s: GuideState): string {
  if (s.day > 0.955) return 'The stars are coming out';
  if (s.riding >= 3 || (s.riding > 0 && s.day > 0.92)) return 'Carry the lights to the snail\'s hollow';
  if (s.riding > 0) return `Gather fireflies: ${s.riding} with you`;
  if (s.need === 'night' && !s.bedMade) return 'Line the snail\'s hollow with moss';
  if (s.wild > 0) return 'Creep up to a firefly';
  if (s.need === 'night') return s.abed ? 'The snail is in bed. Watch the light go' : 'The snail is going to bed';
  if (s.need === 'sun' && s.awake && !s.spellDone) return 'Shelter the snail from the sun';
  if (s.rain > 0.3) return s.need === 'rain' && s.awake && !s.spellDone && s.opened > 11 ? 'Shelter the snail from the rain' : 'It is raining: bloom';
  if (s.drips === 0) return 'Creep toward the dripping water';
  if (!s.hasGrown) return `Grow: ${button(s.input, 'tap Grow', 'press F or click', 'pull the right trigger')}`;
  if (!s.awake) return 'Wake the snail on the ledge';
  if (s.seeds > 0 && s.room) return 'Plant a seed in dark earth';
  if (s.opened === 0 && s.buds < 12) return `Set buds for the rain: ${button(s.input, 'hold Bloom', 'hold E', 'hold X')}`;
  if (s.ripe > 0 && s.room) return 'Gather a seed the bees have left';
  if (s.dripsRunning > s.drips) return `Follow the drips: ${s.drips} of ${s.dripsInAll}`;
  if (s.buds - s.opened < 24 && s.day < 0.7) return 'Set buds, ready for the rain';
  return s.finds > 0 ? 'Look for things left on the wall' : 'Green the last of the stone';
}

/** The name of the hour, for the day's own bar. */
export function hour(day: number): string {
  if (day < 0.09) return 'Dawn';
  if (day < 0.34) return 'Morning';
  if (day < 0.5) return 'Midday';
  if (day < 0.78) return 'Afternoon';
  if (day < 0.93) return 'Evening';
  return 'Dusk';
}
