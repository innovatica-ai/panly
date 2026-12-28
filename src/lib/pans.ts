/**
 * The pans of the app, as the site's small playable pan knows them: one ding
 * in the middle and a ring of tone fields, lowest nearest the player. Kept in
 * step with apps/handpan/src/lib/pans.ts by hand.
 */
export type Pan = { id: string; name: string; about: string; ding: string; ring: string[] };

export const PANS: Pan[] = [
  { id: 'd-kurd-9', name: 'D Kurd 9', about: 'The most common first handpan. Natural minor.', ding: 'D3', ring: ['A3', 'Bb3', 'C4', 'D4', 'E4', 'F4', 'G4', 'A4'] },
  { id: 'd-kurd-10', name: 'D Kurd 10', about: 'D Kurd with a high C on top.', ding: 'D3', ring: ['A3', 'Bb3', 'C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'C5'] },
  { id: 'd-celtic-9', name: 'D Celtic Minor 9', about: 'Also sold as D Amara. Open and airy.', ding: 'D3', ring: ['A3', 'C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'C5'] },
  { id: 'e-amara-9', name: 'E Amara 9', about: 'Celtic minor a tone higher.', ding: 'E3', ring: ['B3', 'D4', 'E4', 'F#4', 'G4', 'A4', 'B4', 'D5'] },
  { id: 'cs-amara-9', name: 'C# Amara 9', about: 'Celtic minor, deeper.', ding: 'C#3', ring: ['G#3', 'B3', 'C#4', 'D#4', 'E4', 'F#4', 'G#4', 'B4'] },
  { id: 'd-hijaz-9', name: 'D Hijaz 9', about: 'Middle Eastern colour.', ding: 'D3', ring: ['A3', 'Bb3', 'C#4', 'D4', 'E4', 'F4', 'G4', 'A4'] },
  { id: 'fs-pygmy-9', name: 'F# Low Pygmy 9', about: 'Soft and pentatonic.', ding: 'F#3', ring: ['G#3', 'A3', 'C#4', 'E4', 'F#4', 'G#4', 'A4', 'C#5'] },
  { id: 'c-aegean-9', name: 'C Aegean 9', about: 'Bright and major.', ding: 'C3', ring: ['E3', 'G3', 'B3', 'C4', 'E4', 'F#4', 'G4', 'B4'] },
  { id: 'd-sabye-9', name: 'D Sabye 9', about: 'A warm major scale.', ding: 'D3', ring: ['G3', 'A3', 'B3', 'C#4', 'D4', 'E4', 'F#4', 'A4'] },
  { id: 'd-integral-8', name: 'D Integral 8', about: 'Seven ring notes, as the first handpans were.', ding: 'D3', ring: ['A3', 'Bb3', 'C4', 'D4', 'E4', 'F4', 'A4'] },
];

const SEMI: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export function midi(note: string): number {
  const m = /^([A-G])([#b]?)(-?\d)$/.exec(note);
  if (!m) throw new Error(`Not a note: ${note}`);
  return SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (Number(m[3]) + 1) * 12;
}

export const hz = (note: string) => 440 * 2 ** ((midi(note) - 69) / 12);

/** A note as a screen reader should say it: "B flat 3". */
export const say = (note: string) => note.replace('#', ' sharp ').replace(/(?<=[A-G])b/, ' flat ').replace(/(\d)$/, ' $1').replace(/\s+/g, ' ');

/** Where each field sits, in a view box 208 wide with the pan's rim at radius 100. Index 0 is the ding. */
export function layout(pan: Pan): { x: number; y: number }[] {
  const n = pan.ring.length;
  const step = (2 * Math.PI) / n;
  return [
    { x: 0, y: 0 },
    ...pan.ring.map((_, k) => {
      const turns = k % 2 === 1 ? -Math.ceil(k / 2) : k / 2;
      const a = turns * step;
      return { x: 66 * Math.sin(a), y: 66 * Math.cos(a) };
    }),
  ];
}

export const R_DING = 20;
export const rField = (pan: Pan) => Math.min(18.5, (66 * Math.PI) / pan.ring.length - 3);
export const fieldLabel = (i: number) => (i === 0 ? 'D' : String(i));

const f1 = (n: number) => n.toFixed(1);

/** The fields of a pan as SVG, the same on the server and in the browser. */
export function fieldsMarkup(pan: Pan): string {
  const notes = [pan.ding, ...pan.ring];
  const rf = rField(pan);
  return layout(pan)
    .map((f, i) => {
      const rx = i === 0 ? R_DING : rf;
      const ry = i === 0 ? R_DING : rf * 0.86;
      const turn = i === 0 ? 0 : (Math.atan2(f.y, f.x) * 180) / Math.PI + 90;
      const label = i === 0 ? `Ding, ${say(notes[i])}` : `Field ${i}, ${say(notes[i])}`;
      const core = i === 0 ? `<circle class="core ding" r="9"/>` : `<ellipse class="core" rx="${f1(rx * 0.3)}" ry="${f1(ry * 0.26)}"/>`;
      return (
        `<g class="field" data-i="${i}" role="button" tabindex="0" aria-label="${label}" transform="translate(${f1(f.x)} ${f1(f.y)})">` +
        `<g transform="rotate(${f1(turn)})"><ellipse class="halo" rx="${f1(rx * 1.16)}" ry="${f1(ry * 1.16)}"/>` +
        `<ellipse class="dimple" rx="${f1(rx)}" ry="${f1(ry)}"/>${core}</g>` +
        `<text class="num" y="-0.5">${fieldLabel(i)}</text><text class="note" y="8.5">${notes[i]}</text></g>`
      );
    })
    .join('');
}

/** Three lessons from the course, written by position: D the ding, 1..7 the ring, T a tak, a dot a rest. */
export const PHRASES = [
  { id: 'groove', title: 'First groove', how: 'Ding, two notes, tak. The tak falls where a snare drum would.', steps: 'D . 2 3 T . 2 3', perBeat: 2, bpm: 88, times: 4 },
  { id: 'six', title: 'A rolling six', how: 'Climb for three, fall for three.', steps: 'D 2 4 5 4 2', perBeat: 3, bpm: 60, times: 4 },
  { id: 'song', title: 'A small song', how: 'Sixteen steps that rise, breathe and come home.', steps: 'D . 3 5 7 . 5 3 D . 2 4 6 4 2 .', perBeat: 4, bpm: 66, times: 2 },
];

/** A note as people write it: "B♭3". */
export const pretty = (note: string) => note.replace('#', '♯').replace(/(?<=[A-G])b/, '♭');
/** A note without its octave: "B♭". */
export const pitch = (note: string) => pretty(note).replace(/-?\d$/, '');
