// Five small aims for the day, one for each thing there is to do. They are shown
// as counters from dawn, and nothing is lost by leaving any of them.

export type AimId = 'drips' | 'flowers' | 'planted' | 'snail' | 'lights';
export interface Aim { readonly id: AimId; readonly label: string; readonly need: number; readonly line: string; count: number; met: boolean }

export class Aims {
  readonly all: Aim[] = [
    { id: 'drips', label: 'Drips', need: 5, line: 'Aim met: five drips reached. The wall is well watered.', count: 0, met: false },
    { id: 'flowers', label: 'Flowers', need: 60, line: 'Aim met: sixty flowers open.', count: 0, met: false },
    { id: 'planted', label: 'Planted', need: 3, line: 'Aim met: three seeds in the ground. They will be back tomorrow.', count: 0, met: false },
    { id: 'snail', label: 'Snail', need: 2, line: 'Aim met: the snail has been sheltered twice.', count: 0, met: false },
    { id: 'lights', label: 'Lights', need: 3, line: 'Aim met: three lights at the snail\'s door.', count: 0, met: false },
  ];

  clear(): void { for (const a of this.all) { a.count = 0; a.met = false; } }

  /** Note how far an aim has come. Returns it on the moment it is met. */
  note(id: AimId, count: number): Aim | null {
    const aim = this.all.find((a) => a.id === id);
    if (!aim) return null;
    aim.count = count;
    if (aim.met || count < aim.need) return null;
    aim.met = true;
    return aim;
  }

  get met(): number { return this.all.filter((a) => a.met).length; }
}
