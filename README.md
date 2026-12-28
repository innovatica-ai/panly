# Panly website

The marketing site for Panly, the iPhone app for learning the handpan: https://getpanly.com (Vercel, Astro, static).

```bash
npm install
npm run dev      # local preview
npm run check    # types
npm run build    # writes dist/
```

## Launch day

`src/config.ts` holds one switch, `APP_STORE_URL`. It is set to the App Store address, so every download button is
Apple's badge with a QR code beside it on wide screens, the FAQ says where to get the app, and Safari shows its app
banner. Set it to `null` and the buttons read "Coming soon to the App Store" again. The badge in
`public/app-store-badge.svg` is Apple's artwork: do not redraw or recolour it.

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
