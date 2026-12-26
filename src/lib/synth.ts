/**
 * The sound of the pan, made from numbers and not samples, the way the app
 * does it (apps/handpan/src/lib/synth.ts): a tone field rings on three tuned
 * modes (the note, its octave and the fifth above that, 1:2:3), each dying at
 * its own pace, behind a short breath of noise from the hand.
 */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Mode ratio, loudness and decay time in seconds. */
const MODES: [number, number, number][] = [
  [1, 1, 0.6],
  [2, 0.55, 0.45],
  [3, 0.32, 0.32],
  [4.07, 0.05, 0.15],
  [5.4, 0.03, 0.1],
];

export function strike(f0: number, sr: number, seconds = 3.2, level = 0.8): Float32Array {
  const n = Math.floor(seconds * sr);
  const out = new Float32Array(n);
  const rand = rng(1 + Math.round(f0));
  for (const [ratio, amp, tau] of MODES) {
    const f = f0 * ratio;
    if (f > sr * 0.45) continue;
    const w = (2 * Math.PI * f) / sr;
    const cw = Math.cos(w);
    const sw = Math.sin(w);
    const phase = rand() * 2 * Math.PI;
    const k = Math.exp(-1 / (tau * sr));
    let re = amp * Math.sin(phase);
    let im = amp * Math.cos(phase);
    for (let i = 0; i < n; i++) {
      out[i] += re;
      const r2 = (re * cw + im * sw) * k;
      im = (im * cw - re * sw) * k;
      re = r2;
    }
  }
  let lp = 0;
  const noisy = Math.min(n, Math.floor(0.05 * sr));
  const burst = Math.exp(-1 / (0.006 * sr));
  const rise = Math.exp(-1 / (0.0015 * sr));
  let be = 0.5;
  let ramp = 1;
  for (let i = 0; i < noisy; i++) {
    lp += 0.35 * (rand() * 2 - 1 - lp);
    out[i] = (out[i] + lp * be) * (1 - ramp);
    be *= burst;
    ramp *= rise;
  }
  let peak = 0;
  for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(out[i]));
  const fadeFrom = n - Math.floor(0.05 * sr);
  for (let i = 0; i < n; i++) out[i] = (out[i] / peak) * level * (i > fadeFrom ? (n - i) / (n - fadeFrom) : 1);
  return out;
}

/** A tak: the dry knock on the shoulder of the pan, all attack and no note. */
export function tak(sr: number, level = 0.5): Float32Array {
  const n = Math.floor(0.09 * sr);
  const out = new Float32Array(n);
  const rand = rng(7);
  let prev = 0;
  for (let i = 0; i < n; i++) {
    const x = rand() * 2 - 1;
    out[i] = (x - prev) * 0.5 * Math.exp(-i / (0.011 * sr)) * level;
    prev = x;
  }
  return out;
}

/** A small room for the pan to ring in: decaying noise, made here like everything else. */
export function room(sr: number, seconds = 1.6): [Float32Array, Float32Array] {
  const n = Math.floor(seconds * sr);
  const make = (seed: number) => {
    const rand = rng(seed);
    const out = new Float32Array(n);
    let lp = 0;
    for (let i = 0; i < n; i++) {
      lp += 0.25 * (rand() * 2 - 1 - lp);
      out[i] = lp * Math.exp(-i / (0.32 * sr));
    }
    return out;
  };
  return [make(11), make(23)];
}
