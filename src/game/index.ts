// Moss: one day as a patch of moss on an old stone wall.
//
// Creep over the stone, find where the water comes through, set buds and watch
// them open when it rains, plant the seeds the bees leave, keep a snail company
// through sun and showers, and carry fireflies to its door at dusk. The day
// passes whatever is done with it.
import type { GameDefinition } from '../platform/kit/types';
import { setup } from './game';

export const gameDefinition: GameDefinition = {
  title: 'Moss',
  tagline: 'One slow day on an old stone wall',
  briefing: 'You are a patch of moss. Creep toward the dripping water, set buds that open in the rain, plant the seeds the bees leave, and look after a snail until dusk.',
  theme: { accent: '#b9d25f', ink: '#f4f1e4', surface: '#1c2414' },
  actions: { primary: 'Grow', use: 'Bloom', jump: 'Plant', secondary: 'Shelter' },
  setup,
};
