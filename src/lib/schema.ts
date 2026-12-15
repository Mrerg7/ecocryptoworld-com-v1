import { OG_IMAGE, SITE } from '../consts';

export interface FaqItem {
  question: string;
  answer: string;
}

const siteId = `${SITE.url}/#website`;
const productId = `${SITE.url}/#domain`;

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': siteId,
    name: SITE.name,
    alternateName: 'Eco Crypto World',
    url: SITE.url,
    description: SITE.description,
    inLanguage: 'en-US',
  };
}

export function productNode() {
  return {
    '@type': 'Product',
    '@id': productId,
    name: SITE.name,
    description:
      'ecocryptoworld.com is a domain name offered for acquisition as a domain-only sale. Serious offers considered. Illustrative concept preview; not an operating business.',
    url: SITE.url,
    category: 'Domain Name',
    brand: { '@type': 'Brand', name: SITE.name },
    image: OG_IMAGE,
    offers: {
      '@type': 'Offer',
      url: `${SITE.url}/acquire/`,
      availability: 'https://schema.org/InStock',
    },
  };
}

export function webPageNode(opts: {
  path: string;
  title: string;
  description: string;
}) {
  return {
    '@type': 'WebPage',
    '@id': `${SITE.url}${opts.path}#webpage`,
    url: `${SITE.url}${opts.path}`,
    name: opts.title,
    description: opts.description,
    inLanguage: 'en-US',
    isPartOf: { '@id': siteId },
    about: { '@id': productId },
    dateModified: SITE.updated,
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}

export function faqNode(faqs: FaqItem[]) {
  return {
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

export function graph(nodes: Record<string, unknown>[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}
