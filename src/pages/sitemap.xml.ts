import type { APIRoute } from 'astro';
import { SITE } from '../config';
import { GUIDES } from '../lib/guides';
import { PANS } from '../lib/pans';

const pages = ['/', '/virtual-handpan', '/handpan-scales', ...PANS.map((p) => `/handpan-scales/${p.id}`), '/learn', ...GUIDES.map((g) => `/learn/${g.slug}`), '/support', '/privacy'];
const today = new Date().toISOString().slice(0, 10);

export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
      .map((p) => `  <url><loc>${new URL(p, SITE.url).href}</loc><lastmod>${today}</lastmod></url>`)
      .join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
