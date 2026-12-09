export const SITE = {
  brand: 'Hendii',
  tagline: 'Digital Marketing & SEO Specialist in Rajasthan',
  description:
    'Hendii is an independent digital marketing and SEO freelancer based in Jaipur, Rajasthan, helping businesses across Rajasthan and India grow with SEO, websites, Meta Ads, Google Ads, and AI marketing automation.',
  url: 'https://hendii.com',
  email: 'abhikumawat621@gmail.com',
  phone: '+91 9782546371',
  phoneRaw: '919782546371',
  whatsappUrl:
    'https://wa.me/919782546371?text=Hi%20Hendii%2C%20I%20visited%20hendii.com%20and%20would%20like%20to%20discuss%20my%20project.',
  hours: 'Mon–Sat, 9:00 AM – 8:00 PM IST',
  baseCity: 'Jaipur',
  region: 'Rajasthan',
  country: 'India',
  gtmId: 'GTM-53HDXJH5',
  gscVerification: 'TFaNQ0Rd-2HhTiuvDKDCe1dewiFvs640rcMJ8N-qa5A',
  bingVerification: '45000E34F3DD9BB92E29E74993928399',
  lastUpdated: '2026-11-30',
  lastUpdatedHuman: 'November 30, 2026',
  updatedContentDate: '2026-12-09',
  updatedContentDateHuman: 'December 9, 2026',
  officialProfiles: [
    {
      platform: 'Instagram',
      handle: '@hendii_com',
      url: 'https://www.instagram.com/hendii_com',
      ariaLabel: 'Hendii on Instagram',
    },
    {
      platform: 'LinkedIn',
      handle: 'hendii-freelancer',
      url: 'https://www.linkedin.com/in/hendii-freelancer-a1a93443a/',
      ariaLabel: 'Hendii on LinkedIn',
    },
    {
      platform: 'X',
      handle: '@hendii_com',
      url: 'https://x.com/hendii_com',
      ariaLabel: 'Hendii on X',
    },
  ] as const,
  sameAs: [
    'https://www.instagram.com/hendii_com',
    'https://www.linkedin.com/in/hendii-freelancer-a1a93443a/',
    'https://x.com/hendii_com',
  ] as string[],
  areaServedCities: [
    'Jaipur',
    'Jodhpur',
    'Udaipur',
    'Kota',
    'Ajmer',
    'Bikaner',
    'Alwar',
    'Bhilwara',
    'Sikar',
  ],
  knowsAbout: [
    'Search Engine Optimization (SEO)',
    'Local SEO & Google Business Profile Optimization',
    'Technical SEO & Core Web Vitals',
    'Ecommerce SEO',
    'Meta Ads (Facebook & Instagram Advertising)',
    'Google Ads & PPC Lead Generation',
    'Social Media Management',
    'SEO-Friendly Website Development',
    'AI Marketing Automation',
    'WhatsApp Business API & Lead Automation',
    'Content Marketing & Copywriting',
    'Answer Engine Optimization (AEO) & Generative Engine Optimization (GEO)',
  ],
} as const;

export function buildWhatsAppLink(customText: string): string {
  return `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(customText)}`;
}

export const NAV_SERVICES_GROUPS = [
  {
    heading: 'Search & Organic Growth',
    items: [
      { title: 'SEO Services', href: '/services/seo-services/', desc: 'Full-stack rankings & organic traffic' },
      { title: 'Local SEO & Maps', href: '/services/local-seo/', desc: 'Google Business Profile & Top-3 map pack' },
      { title: 'Technical SEO', href: '/services/technical-seo/', desc: 'Core Web Vitals, schema & crawl health' },
      { title: 'Ecommerce SEO', href: '/services/ecommerce-seo/', desc: 'Shopify & WooCommerce product rankings' },
    ],
  },
  {
    heading: 'Paid Ads & Social Media',
    items: [
      { title: 'Meta Ads Management', href: '/services/meta-ads-management/', desc: 'Facebook & Instagram lead & sales campaigns' },
      { title: 'Google Ads (PPC)', href: '/services/google-ads-ppc/', desc: 'High-intent Search & Performance Max ads' },
      { title: 'Social Media Management', href: '/services/social-media-management/', desc: 'Consistent content, calendars & growth' },
      { title: 'Branding & Creatives', href: '/services/branding-and-creatives/', desc: 'Scroll-stopping ad visuals & brand kits' },
    ],
  },
  {
    heading: 'Web, Content & AI Automation',
    items: [
      { title: 'Website Development', href: '/services/website-development/', desc: 'Fast, SEO-first WordPress & static sites' },
      { title: 'AI Marketing Automation', href: '/services/ai-marketing-automation/', desc: 'Smart workflows, lead routing & n8n' },
      { title: 'Email & WhatsApp Marketing', href: '/services/email-and-whatsapp-marketing/', desc: 'Automated follow-ups & retention flows' },
      { title: 'Content Marketing', href: '/services/content-marketing/', desc: 'Rank-ready English & Hinglish copy' },
      { title: 'AI Video & Reels', href: '/services/ai-video-and-reel-production/', desc: 'Short-form video scripts & AI reels' },
    ],
  },
];
