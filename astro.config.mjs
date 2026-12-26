import { defineConfig } from 'astro/config';

// Pages are written as privacy.html, support.html. Vercel's cleanUrls (vercel.json)
// serves them at /privacy and /support and redirects the .html addresses there.
export default defineConfig({
  site: 'https://getpanly.com',
  build: { format: 'file' },
  devToolbar: { enabled: false },
});
