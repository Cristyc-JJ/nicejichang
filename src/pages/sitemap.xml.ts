import type { APIRoute } from 'astro';
import { AIRPORTS } from '@data/airports';
import { SITE } from '@data/site';

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

const STATIC_ENTRIES: SitemapEntry[] = [
  { path: '/', lastmod: '2026-12-07', changefreq: 'weekly', priority: '1.0' },
  { path: '/ranking/', lastmod: '2026-12-07', changefreq: 'weekly', priority: '0.9' },
  { path: '/recommend/', lastmod: '2026-12-07', changefreq: 'weekly', priority: '0.9' },
  { path: '/brands/', lastmod: '2026-12-07', changefreq: 'weekly', priority: '0.9' },
  { path: '/plans/', lastmod: '2026-12-07', changefreq: 'weekly', priority: '0.8' },
  { path: '/compare/', lastmod: '2026-12-07', changefreq: 'weekly', priority: '0.8' },
  { path: '/reviews/', lastmod: '2026-12-07', changefreq: 'weekly', priority: '0.8' },
  { path: '/guides/', lastmod: '2026-12-07', changefreq: 'weekly', priority: '0.8' },
  { path: '/knowledge/', lastmod: '2026-12-07', changefreq: 'monthly', priority: '0.8' },
  { path: '/clients/', lastmod: '2026-12-07', changefreq: 'monthly', priority: '0.8' },
  { path: '/network/', lastmod: '2026-12-07', changefreq: 'monthly', priority: '0.8' },
  { path: '/fix/', lastmod: '2026-12-07', changefreq: 'monthly', priority: '0.8' },
  { path: '/faq/', lastmod: '2026-12-07', changefreq: 'monthly', priority: '0.7' },
  { path: '/about/', changefreq: 'monthly', priority: '0.5' },
  { path: '/contact/', changefreq: 'monthly', priority: '0.5' },
  { path: '/legal/disclaimer/', changefreq: 'monthly', priority: '0.3' },
  { path: '/legal/disclosure/', changefreq: 'monthly', priority: '0.3' },
  { path: '/legal/privacy/', changefreq: 'monthly', priority: '0.3' },
];

export const GET: APIRoute = () => {
  const brandEntries: SitemapEntry[] = AIRPORTS.map((brand) => ({
    path: `/brands/${brand.slug}/`,
    lastmod: '2026-12-07',
    changefreq: 'weekly',
    priority: '0.8',
  }));

  const allEntries = [...STATIC_ENTRIES, ...brandEntries];
  const baseUrl = SITE.url.replace(/\/$/, '');

  const urlsXml = allEntries
    .map((entry) => {
      const lines = [
        '  <url>',
        `    <loc>${baseUrl}${entry.path}</loc>`,
        entry.lastmod ? `    <lastmod>${entry.lastmod}</lastmod>` : null,
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        '  </url>',
      ].filter(Boolean);
      return lines.join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
