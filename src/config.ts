/**
 * The one switch for launch day.
 *
 * While Panly waits for App Review this stays null and every download button
 * reads "Coming soon to the App Store" and links nowhere. When the app is
 * live, set it to the store address and the buttons become real links:
 *
 *   export const APP_STORE_URL: string | null = 'https://apps.apple.com/app/id6852322869';
 */
export const APP_STORE_URL: string | null = null;

/**
 * Google Analytics for this website only (the app has none).
 * Set to null to remove the tag from every page.
 */
export const GA_ID: string | null = 'G-3NF78PD99N';

export const SITE = {
  name: 'Panly',
  title: 'Panly: Learn Handpan',
  description:
    'An iPhone app for learning the handpan you own. Five-minute lessons drawn for your scale, tunes you know, and a pan to play on the screen. Free, no account, no ads.',
  url: 'https://getpanly.com',
  contact: 'https://innovatica.ai/#contact',
  maker: 'Innovatica Technologies FZ-LLC',
};
