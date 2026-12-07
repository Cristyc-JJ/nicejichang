import { SITE } from '@data/site';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    alternateName: SITE.enName,
    url: SITE.url,
    logo: `${SITE.url}/favicon.svg`,
    description: SITE.description,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'editorial',
      email: SITE.contactEmail,
      availableLanguage: ['zh-CN'],
    },
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.url,
    inLanguage: SITE.language,
    description: SITE.description,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE.url}/search/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: new URL(item.href, SITE.url).toString() } : {}),
    })),
  };
}

export function buildArticleSchema(params: {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  updatedAt: string;
  author?: string;
  type?: 'Article' | 'BlogPosting';
}) {
  return {
    '@context': 'https://schema.org',
    '@type': params.type ?? 'Article',
    headline: params.title,
    description: params.description,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': params.url,
    },
    datePublished: params.publishedAt,
    dateModified: params.updatedAt,
    author: {
      '@type': 'Organization',
      name: params.author ?? 'Nice 机场编辑团队',
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.url}/favicon.svg`,
      },
    },
    inLanguage: SITE.language,
  };
}

export function buildFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildItemListSchema(params: {
  name: string;
  description: string;
  items: Array<{ name: string; url: string; position: number }>;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: params.name,
    description: params.description,
    numberOfItems: params.items.length,
    itemListElement: params.items.map((item) => ({
      '@type': 'ListItem',
      position: item.position,
      name: item.name,
      url: new URL(item.url, SITE.url).toString(),
    })),
  };
}
