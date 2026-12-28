/** The guides under /learn, in reading order. Each has a page in src/pages/learn. */
export type Guide = { slug: string; title: string; short: string; description: string; minutes: number };

export const GUIDES: Guide[] = [
  {
    slug: 'what-is-a-handpan',
    title: 'What is a handpan?',
    short: 'What it is, how it makes its sound, and where it came from.',
    description: 'A handpan is a steel instrument played with the hands. What it is made of, how it makes its sound, where it came from and what it is like to own one.',
    minutes: 5,
  },
  {
    slug: 'how-to-play-handpan',
    title: 'How to play the handpan',
    short: 'How to sit, how to strike, and the first things to practise.',
    description: 'How to play the handpan as a beginner: how to sit, how to strike a note so it rings, the ding, the ring, the tak and a first groove to try.',
    minutes: 6,
  },
  {
    slug: 'handpan-notes-and-layout',
    title: 'Handpan notes and layout',
    short: 'Where the notes sit and how to read a pattern written in numbers.',
    description: 'How the notes of a handpan are laid out: the ding in the middle, the ring from low to high, left and right in turn, and how patterns are written in numbers.',
    minutes: 4,
  },
  {
    slug: 'choosing-your-first-handpan-scale',
    title: 'Choosing your first handpan scale',
    short: 'Minor or major, how many notes, and how to decide by ear.',
    description: 'How to choose a first handpan scale: what the names mean, minor and major, how many notes to get, and why listening matters more than reading.',
    minutes: 5,
  },
  {
    slug: 'handpan-practice-routine',
    title: 'A five-minute handpan practice routine',
    short: 'A short daily routine for beginners, one minute at a time.',
    description: 'A five-minute daily handpan practice routine for beginners: one note, a steady pulse, the ring, one groove and a minute of free play.',
    minutes: 4,
  },
  {
    slug: 'handpan-care',
    title: 'How to care for a handpan',
    short: 'Keeping it dry, clean and in tune.',
    description: 'How to care for a handpan: keeping it dry, cleaning it, protecting it from rust and heat, carrying it, and what to do when it goes out of tune.',
    minutes: 4,
  },
];

export const guide = (slug: string) => {
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) throw new Error(`No guide: ${slug}`);
  return g;
};
