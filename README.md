# Panly website

The marketing site for Panly, the iPhone app for learning the handpan: https://getpanly.com (Vercel, Astro, static).

```bash
npm install
npm run dev      # local preview
npm run check    # types
npm run build    # writes dist/
```

## Launch day

`src/config.ts` holds one switch. Set `APP_STORE_URL` to `https://apps.apple.com/app/id6852322869` and every
"Coming soon to the App Store" note becomes a download link, the FAQ answer changes, and Safari shows its app banner.

## The two root files

`index.html` and `privacy.html` at the root are the old GitHub Pages site
(https://innovatica-ai.github.io/panly/ and `/privacy.html`). The App Store listing points to them, so they stay
where they are and Astro ignores them. `src/pages/privacy.astro` holds the same words: change the policy in both,
and in the app's own copy.

## Copy rules

As in the app: short plain sentences, no em or en dashes, nothing the app does not do. No accuracy claims for the
listener (it has not been proven on real pans). The lessons are not teacher-reviewed. No reviews, ratings or user
counts that do not exist. No third-party samples: the pan on the page is synthesised in `src/lib/synth.ts`.

## Art

Painted for the app, copied here and resized: `src/assets/`. The pans, the lesson phrases and the unit titles in
`src/lib/pans.ts` and `src/pages/index.astro` mirror the app by hand.
