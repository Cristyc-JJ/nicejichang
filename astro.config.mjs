import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

// Real content update timestamps (never auto-generated with new Date() at build time)
const CONTENT_LASTMOD = {
  'https://nicejichang.click/': '2026-12-07T00:00:00.000Z',
  'https://nicejichang.click/ranking/': '2026-12-07T00:00:00.000Z',
  'https://nicejichang.click/recommend/': '2026-12-07T00:00:00.000Z',
  'https://nicejichang.click/brands/': '2026-12-07T00:00:00.000Z',
  'https://nicejichang.click/plans/': '2026-12-07T00:00:00.000Z',
  'https://nicejichang.click/compare/': '2026-12-07T00:00:00.000Z',
  'https://nicejichang.click/reviews/': '2026-12-07T00:00:00.000Z',
  'https://nicejichang.click/guides/': '2026-12-07T00:00:00.000Z',
  'https://nicejichang.click/knowledge/': '2026-12-07T00:00:00.000Z',
  'https://nicejichang.click/clients/': '2026-12-07T00:00:00.000Z',
  'https://nicejichang.click/network/': '2026-12-07T00:00:00.000Z',
  'https://nicejichang.click/fix/': '2026-12-07T00:00:00.000Z',
  'https://nicejichang.click/faq/': '2026-12-07T00:00:00.000Z',
};

export default defineConfig({
  site: 'https://nicejichang.click',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/search/') &&
        !page.includes('/demo-'),
      serialize(item) {
        if (CONTENT_LASTMOD[item.url]) {
          item.lastmod = CONTENT_LASTMOD[item.url];
        } else if (item.url.startsWith('https://nicejichang.click/brands/')) {
          item.lastmod = '2026-12-07T00:00:00.000Z';
        }
        return item;
      },
      i18n: {
        defaultLocale: 'zh-CN',
        locales: {
          'zh-CN': 'zh-CN',
        },
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed',
      wrap: true,
    },
  },
});
