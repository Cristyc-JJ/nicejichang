import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '@data/site';

export async function GET(context: APIContext) {
  const [reviews, guides] = await Promise.all([
    getCollection('reviews'),
    getCollection('guides'),
  ]);

  const items = [
    ...reviews.map((r) => ({
      title: r.data.title,
      description: r.data.summary,
      pubDate: new Date(r.data.publishedAt),
      link: `/reviews/${r.id}/`,
    })),
    ...guides.map((g) => ({
      title: g.data.title,
      description: g.data.summary,
      pubDate: new Date(g.data.publishedAt),
      link: `/guides/${g.id}/`,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: `${SITE.name}｜${SITE.tagline}`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items,
    customData: `<language>${SITE.language}</language>`,
  });
}
