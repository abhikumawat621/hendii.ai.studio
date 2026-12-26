import { SITE } from '@/data/site';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  questionHindi?: string;
}

export function getPersonSchema() {
  const schema: Record<string, unknown> = {
    '@type': 'Person',
    '@id': `${SITE.url}/#person`,
    name: SITE.brand,
    alternateName: ['Freelancer Hendii', 'freelancer.hendii', 'hendii.com', 'Hendii Digital Marketing', 'Hendii Jaipur'],
    jobTitle: 'Freelance Digital Marketer & SEO Specialist',
    description:
      'Hendii is an independent digital marketing, SEO, website development, Meta Ads, and AI marketing automation freelancer based in Jaipur, Rajasthan, India.',
    url: `${SITE.url}/`,
    image: `${SITE.url}/images/brand/hendii-official-logo.jpg`,
    email: SITE.email,
    telephone: SITE.phone,
    homeLocation: {
      '@type': 'Place',
      name: 'Jaipur, Rajasthan, India',
    },
    workLocation: {
      '@type': 'Place',
      name: 'Jaipur, Rajasthan, India',
    },
    knowsAbout: [...SITE.knowsAbout],
  };
  if (SITE.sameAs.length > 0) {
    schema.sameAs = [...SITE.sameAs];
  }
  return schema;
}

export function getProfessionalServiceSchema() {
  const schema: Record<string, unknown> = {
    '@type': 'ProfessionalService',
    '@id': `${SITE.url}/#business`,
    name: SITE.brand,
    alternateName: ['Freelancer Hendii', 'freelancer.hendii', 'hendii.com', 'Hendii Digital', 'Hendii Jaipur'],
    url: `${SITE.url}/`,
    image: `${SITE.url}/images/brand/hendii-official-logo.jpg`,
    logo: `${SITE.url}/images/brand/hendii-official-logo.jpg`,
    description:
      'Freelance AI automation, web development, and social media management for Indian businesses, based in Jaipur and supported by SEO and paid ads.',
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: '₹₹',
    founder: { '@id': `${SITE.url}/#person` },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jaipur',
      addressRegion: 'Rajasthan',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 26.9124,
      longitude: 75.7873,
    },
    areaServed: [
      ...SITE.areaServedCities.map((city) => ({
        '@type': 'City',
        name: city,
      })),
      { '@type': 'State', name: 'Rajasthan' },
      { '@type': 'Country', name: 'India' },
      ...SITE.internationalMarkets.map((country) => ({
        '@type': 'Country',
        name: country,
      })),
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '20:00',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Core Freelance Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'AI Marketing Automation',
            url: `${SITE.url}/services/ai-marketing-automation/`,
            description:
              'WhatsApp follow-up, lead capture, CRM sync, and content workflows built with n8n and AI.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Website Development',
            url: `${SITE.url}/services/website-development/`,
            description: 'Fast, mobile-first, SEO-ready websites built in 5 to 10 working days.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Social Media Management',
            url: `${SITE.url}/services/social-media-management/`,
            description:
              'Instagram, Facebook, and LinkedIn content planning, reels scripts, posting, and reporting.',
          },
        },
      ],
    },
    knowsAbout: [...SITE.knowsAbout],
  };
  if (SITE.sameAs.length > 0) {
    schema.sameAs = [...SITE.sameAs];
  }
  return schema;
}

export function getWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: `${SITE.url}/`,
    name: SITE.brand,
    alternateName: ['Freelancer Hendii', 'freelancer.hendii', 'hendii.com', 'Hendii Digital Marketing', 'Hendii Jaipur'],
    image: `${SITE.url}/images/brand/hendii-official-logo.jpg`,
    logo: `${SITE.url}/images/brand/hendii-official-logo.jpg`,
    description: SITE.description,
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE.url}/#person` },
    sameAs: [...SITE.sameAs],
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.url}/resources/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function getContactPageSchema() {
  return {
    '@type': 'ContactPage',
    '@id': `${SITE.url}/contact/#webpage`,
    url: `${SITE.url}/contact/`,
    name: 'Contact Hendii | Book a Free Strategy Call or WhatsApp Me',
    description:
      'Talk directly with Hendii in Jaipur, Rajasthan. Call or WhatsApp +91 9782546371, email abhikumawat621@gmail.com, or book a free 15-minute strategy call.',
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#business` },
    mainEntity: { '@id': `${SITE.url}/#person` },
  };
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE.url}${item.url}`,
    })),
  };
}

export function getFAQSchema(faqs: FAQItem[]) {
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

export function getServiceSchema(params: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
  areaServed?: string[];
}) {
  return {
    '@type': 'Service',
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    url: params.url.startsWith('http') ? params.url : `${SITE.url}${params.url}`,
    provider: { '@id': `${SITE.url}/#person` },
    areaServed: (params.areaServed ?? ['Jaipur', 'India']).map((place) => ({
      '@type': place === 'India' ? 'Country' : 'City',
      name: place,
    })),
  };
}

export function getHowToSchema(params: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
}) {
  return {
    '@type': 'HowTo',
    name: params.name,
    description: params.description,
    step: params.steps.map((step, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: step.name,
      text: step.text,
    })),
  };
}

export function getBlogPostingSchema(params: {
  headline: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  dateModified: string;
  keywords?: string[];
}) {
  return {
    '@type': 'BlogPosting',
    headline: params.headline,
    description: params.description,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': params.url.startsWith('http') ? params.url : `${SITE.url}${params.url}`,
    },
    image: params.image.startsWith('http') ? params.image : `${SITE.url}${params.image}`,
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    author: { '@id': `${SITE.url}/#person` },
    publisher: { '@id': `${SITE.url}/#person` },
    inLanguage: 'en-IN',
    ...(params.keywords ? { keywords: params.keywords.join(', ') } : {}),
  };
}

export function getArticleSchema(params: {
  headline: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  dateModified: string;
  keywords?: string[];
}) {
  return {
    '@type': 'Article',
    headline: params.headline,
    description: params.description,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': params.url.startsWith('http') ? params.url : `${SITE.url}${params.url}`,
    },
    image: params.image.startsWith('http') ? params.image : `${SITE.url}${params.image}`,
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    author: { '@id': `${SITE.url}/#person` },
    publisher: { '@id': `${SITE.url}/#person` },
    inLanguage: 'en-IN',
    ...(params.keywords ? { keywords: params.keywords.join(', ') } : {}),
  };
}
