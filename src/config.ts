/**
 * The one switch for launch day.
 *
 * Panly is on the App Store, so this is the store address and every download
 * button is Apple's badge linking to it. Set it to null and the buttons read
 * "Coming soon to the App Store" and link nowhere.
 */
export const APP_STORE_URL: string | null = 'https://apps.apple.com/app/panly-learn-handpan/id6852322869';

/**
 * The meditation room is in Panly 1.1, which is newer than the version on
 * the App Store. While this is false the home page says the room comes in
 * the next update; set it to true the day that update is released.
 */
export const ROOM_LIVE = false;

/**
 * Google Analytics for this website only (the app has none).
 * Set to null to remove the tag from every page.
 */
export const GA_ID: string | null = 'G-3NF78PD99N';

/** Proves to Google Search Console that we own the site. Removing it loses the verification. */
export const GOOGLE_SITE_VERIFICATION: string | null = 'yBX-xR428Y7LjGbyaDANAGf1XBbXUYwuQ6tfJpXtG3w';

export const SITE = {
  name: 'Panly',
  /** The app's name, as the App Store has it. */
  appName: 'Panly: Learn Handpan',
  /** The home page's title in search results. */
  title: 'Panly: Learn Handpan on iPhone. Lessons, Songs, Virtual Pan',
  description:
    'An iPhone app for learning the handpan you own. Five-minute lessons drawn for your scale, tunes you know, and a pan to play on the screen. Free, no account, no ads.',
  url: 'https://getpanly.com',
  contact: 'https://innovatica.ai/#contact',
  maker: 'Innovatica Technologies FZ-LLC',
};
