export type PortfolioEntryType = 'case-study' | 'own-site' | 'automation';

export interface BasePortfolioEntry {
  id: string;
  entryType: PortfolioEntryType;
  label: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  updatedDate: string;
}

export interface OwnSiteEntry extends BasePortfolioEntry {
  entryType: 'own-site';
  liveUrl: string;
  highlights: string[];
}

export interface LiveAutomationEntry extends BasePortfolioEntry {
  entryType: 'automation';
  problemSolved: string;
  steps: string[];
  schedule: string;
  result?: string;
  pendingFillTodos: string[];
}

export interface CaseStudyEntry extends BasePortfolioEntry {
  entryType: 'case-study';
  slug: string;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  publishedDate: string;
  clientName: string;
  clientLocation: string;
  clientSince?: string;
  clientDescription: string;
  outboundUrl: string;
  outboundLabel: string;
  heroImageAlt?: string;
  startingBaseline: {
    summary: string;
    points: string[];
    pendingFillTodos: string[];
  };
  constraintsAndScope: {
    summary: string;
    points: string[];
    pendingFillTodos: string[];
  };
  actionsExecuted: {
    items: {
      title: string;
      detail: string;
      pendingFillTodo?: string;
    }[];
  };
  publicProof?: {
    summary: string;
    pendingFillTodos: string[];
  };
  verifiedOutcomes: {
    points: string[];
    pendingFillTodos: string[];
  };
  internalLinks: {
    label: string;
    href: string;
  }[];
  keywords: string[];
}

export type PortfolioEntry = OwnSiteEntry | LiveAutomationEntry | CaseStudyEntry;

export const ALL_PORTFOLIO_ENTRIES: PortfolioEntry[] = [
  {
    id: 'mohit-handicrafts',
    slug: 'mohit-handicrafts',
    entryType: 'case-study',
    label: 'Client Case Study',
    title: 'Mohit Handicrafts — Exporter Website, SEO & Instagram Management',
    category: 'WordPress • WooCommerce • SEO • Instagram',
    summary:
      'Website build and customisation on WordPress, WooCommerce, and Elementor, complete SEO setup, and Instagram management (@mohit_handicrafts89) for a Jaipur natural gemstone and stone handicrafts manufacturer, wholesaler, and exporter since 1989.',
    stack: ['WordPress', 'WooCommerce', 'Elementor', 'SEO', 'Google Business Profile', 'Instagram'],
    updatedDate: '2026-12-03',
    publishedDate: '2026-12-03',
    metaTitle: 'Mohit Handicrafts Case Study | WordPress & SEO by Hendii',
    metaDescription:
      'Case study of Hendii working with Mohit Handicrafts in Jaipur (est. 1989): WordPress, WooCommerce & Elementor site build, SEO execution, and Instagram management.',
    ogImage: '/images/og/case-study-mohit-handicrafts.png',
    clientName: 'Mohit Handicrafts',
    clientLocation: 'Jaipur, Rajasthan',
    clientSince: '1989',
    clientDescription:
      'Manufacturer, wholesaler, and exporter of natural gemstone and stone handicrafts (statues, crystal carvings, and decor) in Jaipur since 1989.',
    outboundUrl: 'https://mohithandicrafts.com/',
    outboundLabel: 'Visit mohithandicrafts.com',
    heroImageAlt: 'Mohit Handicrafts WordPress and WooCommerce website case study overview',
    startingBaseline: {
      summary:
        'Mohit Handicrafts has operated in Jaipur since 1989 as a manufacturer, wholesaler, and exporter of natural gemstone and stone handicrafts including statues, crystal carvings, and decor.',
      points: [
        'Primary catalog and business website live on https://mohithandicrafts.com/.',
        'Active presence needed across WordPress/WooCommerce storefront structure, search visibility, and Instagram (@mohit_handicrafts89).',
      ],
      pendingFillTodos: [
        '[[FILL: verified baseline Search Console clicks/impressions & starting website state with dates]]',
      ],
    },
    constraintsAndScope: {
      summary:
        'Execution covered three core tracks handled personally on the client’s live stack: WordPress + WooCommerce + Elementor storefront development, search engine optimization, and Instagram management for @mohit_handicrafts89.',
      points: [
        'Platform stack: WordPress, WooCommerce, and Elementor.',
        'Search & local scope: Website SEO and Google Business Profile presence.',
        'Social channel: Instagram management for @mohit_handicrafts89.',
      ],
      pendingFillTodos: [
        '[[FILL: exact website build/customisation scope, e.g. design, product catalogue, B2B & bulk pages]]',
      ],
    },
    actionsExecuted: {
      items: [
        {
          title: 'WordPress, WooCommerce & Elementor Website Build / Customisation',
          detail:
            'Built and customised the client website at mohithandicrafts.com on WordPress, WooCommerce, and Elementor to present their natural gemstone statues, crystal carvings, and stone decor catalog cleanly.',
          pendingFillTodo: '[[FILL: exact scope, e.g. design, product catalogue, B2B & bulk pages]]',
        },
        {
          title: 'Complete SEO Implementation',
          detail:
            'Executed end-to-end SEO work across the WordPress and WooCommerce setup alongside Google Business Profile alignment.',
          pendingFillTodo: '[[FILL: exact SEO scope, e.g. keyword mapping, product & category pages, on-page, schema, Google Business Profile]]',
        },
        {
          title: 'Instagram Management (@mohit_handicrafts89)',
          detail:
            'Managed the client’s official Instagram handle @mohit_handicrafts89 to keep the gemstone and stone handicraft catalog active online.',
          pendingFillTodo: '[[FILL: posting frequency, reels, content schedule for @mohit_handicrafts89]]',
        },
      ],
    },
    publicProof: {
      summary:
        "The client's Google Business Profile shows 13 Google reviews.",
      pendingFillTodos: [
        '[[FILL: confirm current Google Business Profile star rating before publishing]]',
      ],
    },
    verifiedOutcomes: {
      points: [],
      pendingFillTodos: [
        '[[FILL: Search Console clicks/impressions before vs after with date range, keywords ranking, Instagram reach/follower change, enquiries]]',
      ],
    },
    internalLinks: [
      { label: 'SEO Services', href: '/services/seo-services/' },
      { label: 'Website Development', href: '/services/website-development/' },
      { label: 'Ecommerce SEO', href: '/services/ecommerce-seo/' },
      { label: 'Jaipur Digital Marketing', href: '/locations/jaipur/' },
      { label: 'Handicrafts & Export Industry', href: '/industries/handicrafts-and-export/' },
    ],
    keywords: [
      'Mohit Handicrafts Jaipur SEO',
      'handicraft exporter website case study',
      'WooCommerce Elementor SEO India',
      'gemstone handicrafts digital marketing Jaipur',
    ],
  },
  {
    id: 'hendii-static-rebuild',
    entryType: 'own-site',
    label: 'My own site',
    title: 'Hendii.com — Static Multi-Page Rebuild',
    category: 'Astro Static Site • Technical SEO • JSON-LD',
    summary:
      'Moved hendii.com from a JavaScript single-page app to 65+ static crawlable pages.',
    stack: ['Astro', 'Tailwind CSS', 'JSON-LD Schema', 'XML & HTML Sitemaps', 'WebP'],
    liveUrl: 'https://hendii.com/',
    highlights: [
      '65+ static crawlable HTML routes readable with JavaScript disabled',
      'Structured Person, ProfessionalService, Service, Article, and FAQPage JSON-LD',
      'Google Search Console verification, GTM tracking, XML sitemap, and llms.txt',
    ],
    updatedDate: '2026-12-03',
  },
  {
    id: 'whatsapp-ai-agent',
    entryType: 'automation',
    label: 'Live automation built by me',
    title: 'WhatsApp AI Agent',
    category: 'Live automation built by me • n8n • WhatsApp',
    problemSolved:
      'Ensures incoming WhatsApp conversations get immediate, useful responses while delivering recurring daily AI and automation tool tips automatically.',
    summary:
      'Built in n8n to engage on WhatsApp and send daily free AI and automation tool tips using Gemini first with Claude as fallback.',
    steps: [
      'Receives incoming WhatsApp messages in n8n and routes context to the AI response node.',
      'Queries Gemini first for drafting replies, with Claude configured as automatic fallback if needed.',
      'Runs a daily scheduled broadcast sending free AI and automation tool tips on WhatsApp.',
    ],
    stack: ['n8n', 'WhatsApp', 'Gemini', 'Claude'],
    schedule: '24/7 message response + daily scheduled tool tips',
    pendingFillTodos: [
      '[[FILL/confirm exact Gemini/Claude fallback configuration & tip dispatch time]]',
      '[[FILL: verified WhatsApp AI Agent result if publishing metrics]]',
    ],
    updatedDate: '2026-12-03',
  },
  {
    id: 'daily-instagram-video-upload',
    entryType: 'automation',
    label: 'Live automation built by me',
    title: 'Daily Instagram Video Upload Automation',
    category: 'Live automation built by me • n8n • Instagram',
    problemSolved:
      'Removes manual daily video scripting and uploading overhead so short-form content goes live on schedule every day.',
    summary:
      'Built in n8n with AI to produce the short-video script and asset and publish one video to Instagram daily.',
    steps: [
      'Scheduled n8n trigger starts the daily short-video workflow.',
      'AI generates the short-video script and prepares the video asset for Reels formatting.',
      'Publishes one video automatically to Instagram each day without manual upload steps.',
    ],
    stack: ['n8n', 'AI Scripting & Asset Pipeline', 'Instagram'],
    schedule: 'Once daily',
    pendingFillTodos: [
      '[[FILL: exact daily scheduled upload time (IST) for Instagram Video Automation]]',
      '[[FILL: verified Instagram automation result if publishing metrics]]',
    ],
    updatedDate: '2026-12-03',
  },
  {
    id: 'automated-email-sender',
    entryType: 'automation',
    label: 'Live automation built by me',
    title: 'Automated Email Sender',
    category: 'Live automation built by me • n8n • Gmail',
    problemSolved:
      'Eliminates manual formatting and repetitive sending of daily recurring reports and newsletter dispatches.',
    summary:
      'Runs a scheduled daily email report/newsletter pipeline delivered directly through Gmail.',
    steps: [
      'Time-based workflow trigger initiates the daily dispatch routine on schedule.',
      'Prepares the structured daily email report or newsletter content.',
      'Sends the daily email automatically through Gmail with execution logging.',
    ],
    stack: ['n8n', 'Gmail'],
    schedule: 'Daily scheduled send',
    pendingFillTodos: [
      '[[FILL: general description of what the daily Gmail report/newsletter sends]]',
      '[[FILL: verified Automated Email Sender result if publishing metrics]]',
    ],
    updatedDate: '2026-12-03',
  },
  {
    id: 'daily-client-tool-recommendation',
    entryType: 'automation',
    label: 'Live automation built by me',
    title: 'Daily Client Tool-Recommendation Message',
    category: 'Live automation built by me • n8n • Client Retention',
    problemSolved:
      'Delivers tailored daily value to every client by matching newly discovered free tools to each client’s specific industry and interests.',
    summary:
      'Sends every client a daily message featuring new free tools relevant to their specific field or interest.',
    steps: [
      'Reads active client field and interest profiles inside the workflow.',
      'Selects and formats free AI, marketing, or operational tools relevant to each client.',
      'Dispatches the daily personalized recommendation message automatically.',
    ],
    stack: ['n8n', 'AI Matching', 'Client Interest Profiles'],
    schedule: 'Daily per-client run',
    pendingFillTodos: [
      '[[FILL: delivery channel — WhatsApp or email — for Daily Client Tool-Recommendation Message]]',
      '[[FILL: verified client tool recommendation outcome if publishing metrics]]',
    ],
    updatedDate: '2026-12-03',
  },
  {
    id: 'smart-cafe-automation',
    entryType: 'automation',
    label: 'Live hospitality & cafe demo',
    title: 'Smart Cafe & Restaurant Automation System (QR + Kitchen + Billing + WhatsApp)',
    category: 'Live automation demo • QR Ordering • Kitchen Display • Admin & Billing',
    problemSolved:
      'Reduces manual order-taking workload, eliminates repeat-order billing confusion, and keeps kitchen operations organized for cafes and restaurants.',
    summary:
      'Complete 5-module cafe automation system featuring QR table ordering (https://brew-and-bite-dd24tz.freebuff.site/), Customer Menu & Live Tracking (/menu), Kitchen Dashboard (/kitchen), Smart Billing & Admin Panel (/admin — Demo PIN: 7391), and WhatsApp receipt sharing.',
    steps: [
      'QR Code Ordering (/): Guest scans table QR code to open the mobile menu without waiting for staff.',
      'Customer Ordering & Live Tracking (/menu): Orders go straight to kitchen with live Confirmed / Preparing / Completed status on the guest mobile.',
      'Kitchen Management (/kitchen — PIN 7391): Kitchen staff view incoming orders and manage multiple active tables in real time.',
      'Smart Billing & Admin Panel (/admin — PIN 7391): Repeat orders auto-add to the running table bill; owners update menus, dish photos, and daily sales.',
      'WhatsApp Receipt: Instant option to share itemized order receipts directly to the customer on WhatsApp.',
    ],
    stack: ['QR Ordering', 'Live Order Tracking', 'Kitchen Dashboard', 'Smart Running Bill', 'WhatsApp Receipts'],
    schedule: 'Live interactive demo (PIN: 7391) • Customizable per cafe',
    pendingFillTodos: [],
    updatedDate: '2026-12-26',
  },
];

export const CASE_STUDY_ENTRIES: CaseStudyEntry[] = ALL_PORTFOLIO_ENTRIES.filter(
  (entry): entry is CaseStudyEntry => entry.entryType === 'case-study'
);

export const OWN_SITE_ENTRIES: OwnSiteEntry[] = ALL_PORTFOLIO_ENTRIES.filter(
  (entry): entry is OwnSiteEntry => entry.entryType === 'own-site'
);

export const LIVE_AUTOMATION_ENTRIES: LiveAutomationEntry[] = ALL_PORTFOLIO_ENTRIES.filter(
  (entry): entry is LiveAutomationEntry => entry.entryType === 'automation'
);

export function getCaseStudyBySlug(slug: string): CaseStudyEntry | undefined {
  return CASE_STUDY_ENTRIES.find((c) => c.slug === slug);
}
