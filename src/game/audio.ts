// Every sound is made here from oscillators and noise: the air, the rain on the
// stone, birds by day and crickets by night, water falling where the springs
// are, a few slow plucked notes, and a small sound for each thing the moss does.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'grow' | 'dry' | 'bud' | 'join' | 'find' | 'wake' | 'tuck' | 'dusk' | 'dawn'
  | 'shelter' | 'seed' | 'plant' | 'sprout' | 'aim' | 'light' | 'door' | 'wren';

export interface SoundState {
  rain: number;
  wind: number;
  night: number;
  /** 0 at dawn, 1 at the first stars. */
  day: number;
  speed: number;
  /** 0 to 1: how green the wall is. */
  green: number;
  /** 0 to 1: how near the bees are. */
  bees: number;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  play(name: SoundName): void;
  /** One flower opening. Each has its own note. */
  bloom(order: number): void;
  /** A drop landing, this far off, this far to the side (-1 to 1). */
  drip(distance: number, side: number): void;
}

interface Voice { type?: OscillatorType; to?: number; glide?: number; side?: number; echo?: number; attack?: number }

const ROOT = 196;
const PENTATONIC = [0, 2, 4, 7, 9];
const note = (step: number): number => {
  const octave = Math.floor(step / 5);
  return ROOT * Math.pow(2, octave + PENTATONIC[((step % 5) + 5) % 5] / 12);
};
// Slow chords, in half tones from the root. Open ones by day, darker and closer ones from evening on.
const CHORDS: number[][] = [[-12, 7, 11, 14], [-15, 4, 9, 12], [-8, 4, 7, 14], [-7, 5, 9, 12]];
const LATE: number[][] = [[-15, 0, 7, 11], [-7, 0, 4, 9], [-12, 4, 7, 14], [-17, 2, 7, 9]];
/** Short phrases, as steps from where the tune has got to and when, in beats. */
const PHRASES: Array<Array<[step: number, beat: number]>> = [
  [[0, 0], [2, 1], [1, 2]], [[2, 0], [1, 1], [0, 2], [-1, 3.5]], [[0, 0], [1, 0.5], [3, 1.5]], [[4, 0], [2, 1.5]],
  [[0, 0], [3, 1], [2, 1.5], [0, 3]], [[1, 0], [0, 2]], [[-1, 0], [0, 1], [2, 2], [4, 3], [3, 5]],
];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  // Many flowers can open in one moment: hold the loudest of it down.
  const hold = ctx.createDynamicsCompressor();
  hold.threshold.value = -16;
  hold.knee.value = 12;
  hold.ratio.value = 4;
  hold.attack.value = 0.005;
  hold.release.value = 0.3;
  hold.connect(out);
  const dry = ctx.createGain();
  dry.gain.value = 0.9;
  dry.connect(hold);

  // An open garden with one wall in it: a short soft echo.
  const length = Math.floor(ctx.sampleRate * 2.4);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3.4);
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.42;
  wet.connect(reverb);
  reverb.connect(hold);

  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
  const noise = noiseBuffer.getChannelData(0);
  for (let i = 0; i < noise.length; i += 1) noise[i] = Math.random() * 2 - 1;
  const bed = (type: BiquadFilterType, frequency: number, q: number): { gain: GainNode; filter: BiquadFilterNode } => {
    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer;
    source.loop = true;
    source.playbackRate.value = 0.8 + Math.random() * 0.4;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(dry);
    source.start();
    return { gain, filter };
  };
  const air = bed('lowpass', 380, 0.4);
  const leaves = bed('bandpass', 2600, 0.5);
  const hiss = bed('highpass', 2400, 0.3);
  const patter = bed('bandpass', 620, 0.6);
  const creep = bed('bandpass', 1500, 1.1);

  const crickets = ctx.createGain();
  crickets.gain.value = 0;
  crickets.connect(dry);
  for (const [pitch, beat] of [[4300, 17], [4720, 21]]) {
    const voice = ctx.createOscillator();
    voice.frequency.value = pitch;
    const flutter = ctx.createGain();
    flutter.gain.value = 0.5;
    const lfo = ctx.createOscillator();
    lfo.type = 'square';
    lfo.frequency.value = beat;
    const by = ctx.createGain();
    by.gain.value = 0.5;
    lfo.connect(by);
    by.connect(flutter.gain);
    voice.connect(flutter);
    flutter.connect(crickets);
    voice.start();
    lfo.start();
  }

  // Bees: two low reeds a little out of tune, wavering.
  const bees = ctx.createGain();
  bees.gain.value = 0;
  const soft = ctx.createBiquadFilter();
  soft.type = 'lowpass';
  soft.frequency.value = 720;
  bees.connect(soft);
  soft.connect(dry);
  const reeds = [168, 187].map((pitch) => {
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = pitch;
    o.connect(bees);
    o.start();
    return o;
  });

  // A pad so quiet it is felt more than heard.
  const pad = ctx.createGain();
  pad.gain.value = 0;
  const warmth = ctx.createBiquadFilter();
  warmth.type = 'lowpass';
  warmth.frequency.value = 620;
  pad.connect(warmth);
  warmth.connect(dry);
  warmth.connect(wet);
  const voices = CHORDS[0].map((step, i) => {
    const o = ctx.createOscillator();
    o.type = i === 0 ? 'sine' : 'triangle';
    o.frequency.value = ROOT * Math.pow(2, step / 12);
    o.detune.value = (i - 1.5) * 5;
    const g = ctx.createGain();
    g.gain.value = i === 0 ? 0.42 : 0.2;
    o.connect(g);
    g.connect(pad);
    o.start();
    return o;
  });

  const tone = (frequency: number, when: number, long: number, loud: number, options: Voice = {}): void => {
    const o = ctx.createOscillator();
    o.type = options.type ?? 'sine';
    o.frequency.setValueAtTime(frequency, when);
    if (options.to) o.frequency.exponentialRampToValueAtTime(options.to, when + (options.glide ?? long));
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, loud), when + (options.attack ?? 0.006));
    g.gain.exponentialRampToValueAtTime(0.0001, when + long);
    const p = ctx.createStereoPanner();
    p.pan.value = Math.max(-1, Math.min(1, options.side ?? 0));
    o.connect(g);
    g.connect(p);
    p.connect(dry);
    const send = ctx.createGain();
    send.gain.value = options.echo ?? 0.6;
    p.connect(send);
    send.connect(wet);
    o.start(when);
    o.stop(when + long + 0.05);
  };
  const pluck = (frequency: number, when: number, loud: number, side = 0): void => {
    tone(frequency, when, 1.5, loud, { side, echo: 0.9 });
    tone(frequency * 2.76, when, 0.28, loud * 0.22, { side, echo: 0.5 });
  };
  const brush = (when: number, long: number, from: number, to: number, loud: number): void => {
    const s = ctx.createBufferSource();
    s.buffer = noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 1.1;
    f.frequency.setValueAtTime(from, when);
    f.frequency.exponentialRampToValueAtTime(to, when + long);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(loud, when + long * 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, when + long);
    s.connect(f);
    f.connect(g);
    g.connect(dry);
    g.connect(wet);
    s.start(when, Math.random() * 2, long + 0.1);
  };

  const bird = (when: number): void => {
    const side = Math.random() * 1.8 - 0.9;
    const base = 2300 + Math.random() * 1900;
    const kind = Math.floor(Math.random() * 3);
    const count = kind === 0 ? 2 : 3 + Math.floor(Math.random() * 5);
    const loud = 0.008 + Math.random() * 0.018;
    for (let i = 0; i < count; i += 1) {
      const at = when + i * (kind === 1 ? 0.09 : 0.2) + Math.random() * 0.02;
      const f = base * (kind === 2 ? 1 + 0.13 * (i % 3) : 1 - i * 0.03);
      tone(f, at, kind === 0 ? 0.24 : 0.09, loud, { to: f * (kind === 0 ? 0.76 : 1.22), side, echo: 1.3, attack: 0.012 });
    }
  };

  /** One drop heard by itself: a tick on stone, or a softer tap on a leaf. */
  const raindrop = (when: number, loud: number): void => {
    const side = Math.random() * 1.6 - 0.8;
    if (Math.random() < 0.6) tone(1900 + Math.random() * 2600, when, 0.035 + Math.random() * 0.03, loud, { side, echo: 0.4, attack: 0.002 });
    else { const f = 420 + Math.random() * 380; tone(f, when, 0.09, loud * 1.7, { to: f * 0.72, side, echo: 0.5, attack: 0.003 }); }
  };
  /** Far off, and never sudden. */
  const thunder = (when: number): void => {
    brush(when, 4.6, 120, 48, 0.2);
    brush(when + 1.5, 3.4, 90, 60, 0.13);
  };

  let blown = 0;
  let raining = false;
  let nextOwl = 9;
  let nextBird = 1.5;
  let nextNote = 4;
  let nextChord = 0;
  let chord = 0;
  let walk = 6;

  return {
    update(dt, state) {
      if (ctx.state !== 'running') return;
      const now = ctx.currentTime;
      blown += dt;
      const gust = 0.5 + 0.3 * Math.sin(blown * 0.31) + 0.2 * Math.sin(blown * 0.83 + 1);
      const to = (g: GainNode, value: number, rate = 0.4) => g.gain.setTargetAtTime(value, now, rate);
      to(air.gain, 0.05 + 0.07 * gust * (0.5 + state.wind));
      air.filter.frequency.setTargetAtTime(260 + 260 * gust, now, 0.6);
      to(leaves.gain, 0.006 + 0.012 * gust * (0.4 + state.wind));
      to(hiss.gain, state.rain * 0.052);
      to(patter.gain, state.rain * 0.14);
      to(creep.gain, Math.min(1, state.speed) * 0.014, 0.12);
      to(crickets, Math.max(0, state.night - 0.15) * 0.0065, 1.5);
      to(bees, state.bees * 0.011, 0.5);
      reeds.forEach((o, i) => o.frequency.setTargetAtTime((i ? 187 : 168) * (1 + 0.07 * Math.sin(blown * (2.3 + i)) + 0.04 * Math.sin(blown * 5.7)), now, 0.1));
      to(pad, 0.03 + state.green * 0.025, 2);
      warmth.frequency.setTargetAtTime(420 + 520 * (1 - state.night) * (1 - state.rain * 0.5), now, 2);

      if (!raining && state.rain > 0.12) { raining = true; if (Math.random() < 0.7) thunder(now + 1.2); }
      if (raining && state.rain < 0.05) {
        // The last of it runs off, and the light comes back.
        raining = false;
        [4, 7, 9, 11, 14].forEach((s, i) => pluck(note(s), now + 0.3 + i * 0.34, 0.022, (i - 2) * 0.22));
      }
      if (Math.random() < dt * 15 * state.rain) raindrop(now + Math.random() * 0.04, 0.005 + Math.random() * 0.014);

      nextBird -= dt * (1 - state.rain * 0.92) * (1 - Math.min(1, state.night * 1.3));
      if (nextBird <= 0) { bird(now + 0.02); nextBird = 0.7 + Math.random() * 4.5; }
      nextOwl -= dt * state.night;
      if (nextOwl <= 0) {
        nextOwl = 9 + Math.random() * 8;
        const side = Math.random() * 1.6 - 0.8;
        [0, 0.62, 0.86, 1.06].forEach((at, i) => tone(392, now + at, i === 3 ? 0.8 : i === 0 ? 0.42 : 0.17, 0.016, { to: 372, side, echo: 1.6, attack: 0.05 }));
      }
      nextChord -= dt;
      if (nextChord <= 0) {
        nextChord = 15;
        chord = (chord + 1) % CHORDS.length;
        const steps = (state.day > 0.8 ? LATE : CHORDS)[chord];
        voices.forEach((v, i) => v.frequency.setTargetAtTime(ROOT * Math.pow(2, steps[i] / 12), now, 1.6));
      }
      nextNote -= dt;
      if (nextNote <= 0) {
        // The tune wanders by small steps, and has more to say as the wall greens.
        const late = state.day > 0.8;
        walk = Math.max(late ? 0 : 3, Math.min(late ? 7 : 11, walk + Math.round((Math.random() - 0.5) * 4)));
        const phrase = PHRASES[Math.floor(Math.random() * PHRASES.length)];
        const beat = (late ? 0.62 : 0.44) + state.rain * 0.12;
        const side = Math.random() * 0.8 - 0.4;
        let last = 0;
        for (const [step, at] of phrase) {
          pluck(note(walk + step), now + 0.02 + at * beat, 0.027 * (at === 0 ? 1 : 0.76), side + step * 0.06);
          last = at * beat;
        }
        if (Math.random() < 0.35) pluck(note(walk - 5), now + 0.02, 0.02, -side);
        nextNote = last + 2.8 + Math.random() * 4.6 * (1.2 - Math.min(0.7, state.green * 1.4));
      }
    },
    play(name) {
      const now = ctx.currentTime + 0.01;
      if (name === 'grow') {
        brush(now, 0.95, 500, 2600, 0.07);
        tone(98, now, 1.0, 0.1, { to: 147, attack: 0.12, echo: 0.3 });
        [5, 7, 9].forEach((s, i) => pluck(note(s), now + 0.08 + i * 0.09, 0.034));
      } else if (name === 'dry') {
        brush(now, 0.5, 700, 1500, 0.035);
        pluck(note(4), now + 0.04, 0.03);
      } else if (name === 'bud') {
        tone(note(9), now, 0.22, 0.028, { to: note(10), glide: 0.1 });
      } else if (name === 'join') {
        tone(420, now, 0.28, 0.12, { to: 980, glide: 0.14 });
        [2, 5, 7, 9, 12].forEach((s, i) => pluck(note(s), now + 0.16 + i * 0.13, 0.055, (i - 2) * 0.2));
        brush(now + 0.2, 1.6, 700, 3200, 0.03);
      } else if (name === 'find') {
        [10, 12, 14].forEach((s, i) => {
          pluck(note(s), now + i * 0.11, 0.04);
          tone(note(s) * 3, now + i * 0.11, 0.7, 0.005, { echo: 1.4 });
        });
      } else if (name === 'wake') {
        tone(300, now, 0.34, 0.05, { to: 470, glide: 0.25, attack: 0.05 });
        tone(360, now + 0.38, 0.4, 0.045, { to: 620, glide: 0.2, attack: 0.05 });
      } else if (name === 'tuck') {
        [7, 5, 4, 2].forEach((s, i) => pluck(note(s), now + i * 0.17, 0.045));
        brush(now, 1.1, 1400, 500, 0.03);
      } else if (name === 'shelter') {
        brush(now, 0.42, 900, 2400, 0.045);
        tone(note(4), now, 0.5, 0.03, { to: note(5), glide: 0.18, attack: 0.03 });
      } else if (name === 'seed') {
        [11, 13].forEach((s, i) => pluck(note(s), now + i * 0.07, 0.036, 0.2));
      } else if (name === 'plant') {
        tone(150, now, 0.24, 0.13, { to: 82, glide: 0.12, echo: 0.3 });
        brush(now, 0.35, 420, 900, 0.05);
        [4, 7].forEach((s, i) => pluck(note(s), now + 0.16 + i * 0.12, 0.04));
      } else if (name === 'sprout') {
        [2, 4, 7, 9, 11].forEach((s, i) => pluck(note(s), now + i * 0.15, 0.036, (i - 2) * 0.25));
      } else if (name === 'aim') {
        [5, 7, 9, 12, 14].forEach((s, i) => { pluck(note(s), now + i * 0.09, 0.044, (i - 2) * 0.2); pluck(note(s - 5), now + i * 0.09, 0.02); });
      } else if (name === 'light') {
        tone(note(12), now, 1.1, 0.026, { to: note(14), glide: 0.3, attack: 0.04, echo: 1.3 });
      } else if (name === 'door') {
        [9, 12].forEach((s, i) => pluck(note(s), now + i * 0.14, 0.04, i * 0.4 - 0.2));
      } else if (name === 'wren') {
        // A great deal of song for so small a bird.
        for (let i = 0; i < 22; i += 1) {
          const f = 4200 + 900 * Math.sin(i * 1.9) + (i > 9 && i < 17 ? 700 : 0);
          tone(f, now + i * 0.062, 0.05, 0.011, { to: f * (i % 2 ? 1.18 : 0.86), side: -0.35, echo: 0.9, attack: 0.006 });
        }
      } else if (name === 'dusk') {
        [0, 4, 7, 9].forEach((s, i) => pluck(note(s), now + i * 0.42, 0.055));
      } else {
        [5, 7, 10].forEach((s, i) => pluck(note(s), now + i * 0.3, 0.045));
      }
    },
    bloom(order) {
      if (ctx.state !== 'running') return;
      const step = 8 + [0, 2, 4, 1, 3, 6, 5][order % 7];
      pluck(note(step), ctx.currentTime + 0.01, 0.026, Math.sin(order * 1.7) * 0.6);
    },
    drip(distance, side) {
      if (ctx.state !== 'running') return;
      const loud = 0.13 / (1 + distance * distance * 0.09);
      if (loud < 0.003) return;
      const f = 760 + Math.random() * 520;
      tone(f, ctx.currentTime + 0.01, 0.16, loud, { to: f * 1.75, glide: 0.07, side, echo: 1.2, attack: 0.003 });
    },
  };
}
