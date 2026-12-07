import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const brands = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/brands' }),
  schema: z.object({
    name: z.string(),
    code: z.string(),
    isDemo: z.boolean().default(true),
    rank: z.number().int().positive(),
    category: z.string(),
    tagline: z.string(),
    summary: z.string(),
    priceDisplay: z.string(),
    billingCycle: z.string(),
    trafficDisplay: z.string(),
    routeType: z.string(),
    protocols: z.array(z.string()),
    regions: z.array(z.string()),
    foundedDisplay: z.string(),
    officialUrl: z.string().default('#demo-official-link'),
    reviewSlug: z.string().optional(),
    pros: z.array(z.string()),
    cons: z.array(z.string()),
    scenarios: z.array(z.string()),
    plans: z.array(
      z.object({
        name: z.string(),
        price: z.string(),
        cycle: z.string(),
        traffic: z.string(),
        devices: z.string(),
        highlighted: z.boolean().default(false),
        features: z.array(z.string()),
      })
    ),
    faqs: z
      .array(
        z.object({
          id: z.string(),
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
    updatedAt: z.string(),
  }),
});

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    brandName: z.string(),
    brandSlug: z.string(),
    isDemo: z.boolean().default(true),
    summary: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    author: z.string().default('Nice 机场编辑部'),
    readingTime: z.string().default('5 分钟'),
    verdictLabel: z.string(),
    routeSummary: z.string(),
    priceSummary: z.string(),
    pros: z.array(z.string()),
    cons: z.array(z.string()),
    scenarios: z.array(z.string()),
    conclusion: z.string(),
    faqs: z
      .array(
        z.object({
          id: z.string(),
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    isDemo: z.boolean().default(true),
    category: z.string(),
    categoryId: z.string(),
    summary: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    author: z.string().default('Nice 机场技术组'),
    readingTime: z.string().default('6 分钟'),
    difficulty: z.enum(['入门', '进阶', '参考']).default('入门'),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    faqs: z
      .array(
        z.object({
          id: z.string(),
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { brands, reviews, guides };
