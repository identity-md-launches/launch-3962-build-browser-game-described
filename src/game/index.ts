// Moss: one day as a patch of moss on an old stone wall.
//
// Creep over the stone, find where the water comes through, set buds and watch
// them open when it rains, and keep a snail company through sun, showers and
// the cool of the evening. The day passes whatever is done with it.
import type { GameDefinition } from '../platform/kit/types';
import { setup } from './game';

export const gameDefinition: GameDefinition = {
  title: 'Moss',
  tagline: 'One slow day on an old stone wall',
  briefing: 'You are a patch of moss. Creep toward the dripping water, set buds that open in the rain, and look after a snail until dusk.',
  theme: { accent: '#7f9c3a', ink: '#f4f1e4', surface: '#1c2414' },
  actions: { primary: 'Grow', use: 'Bloom', secondary: 'Shelter' },
  setup,
};
