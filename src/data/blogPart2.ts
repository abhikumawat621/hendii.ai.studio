import type { BlogPostData } from './blogTypes';

export const BLOG_PART_2: BlogPostData[] = [
  {
    slug: 'seo-friendly-website-design-checklist-small-business',
    title: 'SEO-Friendly Website Design Checklist for Indian Small Businesses (2026)',
    category: 'Website & SEO',
    readTime: '8 min read',
    publishedDate: '2026-11-19',
    updatedDate: '2026-11-19',
    metaTitle: 'SEO-Friendly Website Design Checklist (2026) | Hendii',
    metaDescription:
      'Launch a website that actually ranks and converts. Explore my complete 2026 SEO-friendly web design checklist covering static HTML, speed, UX, and schema.',
    primaryKeyword: 'SEO friendly website design checklist',
    secondaryKeywords: [
      'small business website checklist India',
      'website launch SEO guide',
      'static HTML vs SPA for SEO',
    ],
    answerBlockQuestion: 'What makes a small business website truly SEO-friendly before launch?',
    answerBlockText:
      'An SEO-friendly website delivers complete content in static or server-rendered HTML (no empty JS root), uses one clean H1 and logical H2/H3 structure per page, targets one core intent per URL, loads under 2.5 seconds on mobile 4G, preserves clean trailing-slash URLs, and includes validated JSON-LD schema.',
    introParagraphs: [
      'I cannot count how many times a business owner in Jaipur or Jodhpur has told me proudly, "Sir, meri new website launch ho gayi hai—ab bas SEO karna hai," only for me to inspect the source code and find a site built entirely inside a client-side JavaScript shell, loaded with 4MB uncompressed PNG images, missing H1 tags, and stuffing all five services onto one generic homepage.',
      'Treating SEO as paint you slap onto a house after construction finishes is expensive and slow. When you bake SEO into the architecture before launch, Google indexes every page within days instead of struggling for months.',
      'Use this exact pre-launch checklist—the same checklist I used to rebuild Hendii.com—before approving any new business website.',
    ],
    sections: [
      {
        heading: '1. Crawlable HTML & Multi-Page Architecture',
        paragraphs: [
          'Disable JavaScript in Chrome DevTools right now and reload your website. If your headlines, paragraphs, and navigation links vanish into a blank white screen, search engines and AI bots (GPTBot, PerplexityBot, ClaudeBot) face extra rendering hurdles or see nothing at all.',
          'Build separate, dedicated URLs for every core service and city—not a single-page tab switcher.',
        ],
        bullets: [
          'Static HTML (Astro) or clean Server-Side Rendered pages where every word exists in initial HTML.',
          'Clean lowercase, hyphenated URLs max 3 levels deep (e.g., /services/local-seo/).',
          'Consistent trailing slashes everywhere with zero redirect chains.',
          'Zero orphan pages: every page reachable within 3 clicks from the homepage and footer/sitemap.',
        ],
      },
      {
        heading: '2. On-Page Hierarchy & Metadata Essentials',
        paragraphs: [
          'Every single page needs its own distinct search identity so pages never compete against each other in Google.',
        ],
        table: {
          headers: ['Element', 'Best Practice Standard', 'Common Mistake to Avoid'],
          rows: [
            ['<title> Tag', 'Unique, 50–60 chars, primary keyword + brand', 'Same "Home - Business Name" on every page'],
            ['Meta Description', 'Unique, 150–160 chars, benefit + soft CTA', 'Auto-truncated first sentence or empty'],
            ['H1 Heading', 'Exactly ONE H1 per page matching user intent', 'Multiple H1s or using H1 on the navbar logo'],
            ['Canonical Tag', 'Self-referencing absolute HTTPS URL', 'Pointing all inner pages back to homepage'],
            ['Images', 'WebP/AVIF, explicit width/height, descriptive alt', 'IMG_4021.png at 3MB with empty alt=""'],
          ],
        },
      },
      {
        heading: '3. Mobile Speed & Conversion Path on Indian 4G/5G',
        paragraphs: [
          'Keep fonts to max 2 families with font-display: swap, inline critical styling cleanly, defer non-critical third-party scripts, and place a crystal-clear Call/WhatsApp CTA above the fold on 360px mobile viewports.',
        ],
      },
      {
        heading: '4. Tracking, Legal & Launch Safety',
        paragraphs: [
          'Verify Google Tag Manager (GTM), GA4 conversion events, Search Console verification, XML sitemap, robots.txt, custom 404, and real clickable Privacy Policy, Terms, and Refund Policy pages before announcing your launch.',
        ],
      },
      {
        heading: '5. Conversion UX Details That Separate High-ROI Sites From Pretty Brochures',
        paragraphs: [
          'Google can send you 1,000 targeted visitors, yet if your mobile layout hides your phone number inside a tiny hamburger menu or forces users to fill a 9-field inquiry form, conversion rates collapse. Every small business website I build follows a clean conversion hierarchy:',
        ],
        bullets: [
          'Above-the-Fold Clarity: Within 3 seconds on a 360px phone screen, visitors read what you do, which city/area you serve, and see one primary action button.',
          'Frictionless Contact Options: Sticky mobile Call & WhatsApp buttons paired with a short 3–4 field inquiry form.',
          'Honest Trust Signals: Real process steps, transparent pricing logic, verified FAQ answers, and authentic photos rather than cheesy corporate handshake stock images.',
          'Hub-and-Spoke Internal Links: Connecting every service page naturally to related blogs, industry examples, and your Free Audit offer.',
        ],
      },
      {
        heading: '6. Post-Launch First-Week Indexing Routine',
        paragraphs: [
          'Right after DNS propagation and SSL verification, submit your clean XML sitemap inside Google Search Console, run URL Inspection on your top 5 money pages (Home, primary Services, Contact), verify GTM Preview events fire cleanly on WhatsApp and form clicks, and confirm zero 404s or broken redirects using a Screaming Frog crawl. That disciplined launch routine saves weeks of guessing.',
          'Also test your site on a real budget Android smartphone over 4G data—not just an office MacBook on fiber broadband. Open every service page, tap the floating WhatsApp and Call buttons, submit a test inquiry form, and verify that images never shift text downward while loading. Those final twenty minutes of live device testing catch 90% of post-launch conversion leaks.',
        ],
      },
    ],
    hinglishTakeawayHeading: 'Website Banwane Se Pehle Developer Se Yeh 4 Sawaal Zaroor Poochein',
    hinglishTakeaway:
      '1) Kya JS off karne par poora text HTML me dikhta hai? 2) Kya har service ka alag SEO URL hai? 3) Kya mobile PageSpeed 90+ hai? 4) Kya domain aur hosting mere khud ke email par hain? Agar inka jawab haan hai, toh aapki website SEO ke liye tayyar hai.',
    faqs: [
      {
        question: 'Is WordPress or Astro better for a small business website?',
        answer:
          'Astro static builds win easily on raw Google speed, security, and Lighthouse 95+ scores; WordPress wins when non-technical staff need to publish frequent updates or run WooCommerce plugins.',
      },
      {
        question: 'How many pages should a starter small business website have?',
        answer:
          'At minimum: Home, About, individual pages for each core service, Location/Contact, FAQ, and Legal policies—never squeeze 6 services onto one scrolling page.',
      },
      {
        question: 'Should I put a preloader animation before my homepage shows?',
        answer:
          'Avoid blocking preloaders! Delaying visibility hurts Largest Contentful Paint (LCP) and frustrates mobile visitors.',
      },
      {
        question: 'Why do explicit width and height attributes on images matter?',
        answer:
          'They prevent the page layout from jumping while images load, keeping Cumulative Layout Shift (CLS) under 0.1.',
      },
      {
        question: 'Can you audit my current website against this checklist?',
        answer:
          'Yes—request my Free SEO Audit and I will check every item manually for you.',
      },
    ],
    sources: [
      {
        title: 'Understand the JavaScript SEO Basics',
        publisher: 'Google Search Central',
        url: 'https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics',
      },
      {
        title: 'Core Web Vitals Documentation',
        publisher: 'web.dev (Google Chrome)',
        url: 'https://web.dev/articles/vitals',
      },
    ],
    relatedServices: ['website-development', 'technical-seo', 'seo-services'],
    relatedPosts: ['technical-seo-core-web-vitals-guide', 'how-much-does-seo-cost-in-jaipur'],
  },
  {
    slug: 'technical-seo-core-web-vitals-guide',
    title: 'Technical SEO & Core Web Vitals Guide: Fix LCP, CLS & INP Without Breaking Design',
    category: 'Technical SEO',
    readTime: '9 min read',
    publishedDate: '2026-11-21',
    updatedDate: '2026-11-21',
    metaTitle: 'Technical SEO & Core Web Vitals Guide (2026) | Hendii',
    metaDescription:
      'Practical guide to fixing Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS) for faster Google Search rankings.',
    primaryKeyword: 'Technical SEO Core Web Vitals guide',
    secondaryKeywords: [
      'improve LCP CLS INP India',
      'Lighthouse 90+ mobile optimization',
      'reduce layout shift website',
    ],
    answerBlockQuestion: 'What are the Core Web Vitals thresholds Google expects in 2026?',
    answerBlockText:
      'To pass Google’s Core Web Vitals assessment on mobile and desktop, aim for Largest Contentful Paint (LCP) under 2.5 seconds, Interaction to Next Paint (INP) under 200 milliseconds, and Cumulative Layout Shift (CLS) under 0.1—measured on real user mobile connections.',
    introParagraphs: [
      'Business owners often hear "your website failed Core Web Vitals" inside Google Search Console and wonder whether it actually impacts leads. Here is the truth from both search engineering and conversion data: Google uses Core Web Vitals as part of its page experience signals, and real human visitors abandon slow, jumpy pages long before your CTA loads.',
      'The good news is you do not need to strip away sleek animations, 3D hero visuals, or rich branding to score 90+ on Lighthouse mobile. You simply need to animate the right CSS properties (`transform` and `opacity`), load assets in the right priority order, and stop shipping megabytes of unnecessary JavaScript.',
    ],
    sections: [
      {
        heading: '1. Fixing Largest Contentful Paint (LCP < 2.5s)',
        paragraphs: [
          'LCP measures how fast the main hero headline or hero visual renders. Slow LCP is usually caused by oversized unoptimized images, slow server TTFB, render-blocking stylesheets, or hiding the hero behind a JavaScript loader.',
        ],
        bullets: [
          'Never lazy-load above-the-fold hero images (`loading="eager"` or `fetchpriority="high"` on LCP visuals).',
          'Convert hero photos and illustrations to crisp WebP/AVIF at exact display dimensions.',
          'Keep Google Fonts limited to 1–2 families with `font-display: swap` and preconnect headers.',
          'Never block initial text rendering with opacity:0 GSAP setups without immediate fallback.',
        ],
      },
      {
        heading: '2. Fixing Interaction to Next Paint (INP < 200ms)',
        paragraphs: [
          'INP replaced First Input Delay (FID) and measures how quickly a page responds visually when someone taps a menu button, accordion, or filter. Heavy React hydration bundles, unthrottled scroll listeners, and bloated third-party chat widgets are the top culprits.',
        ],
        bullets: [
          'Use static HTML + tiny targeted JS islands (like Astro) instead of shipping 300KB of framework runtime on content pages.',
          'Defer heavy libraries (like Three.js 3D scenes) via `requestIdleCallback` and disable heavy WebGL on low-end mobile devices.',
          'Load Google Tag Manager asynchronously and avoid piling 10 tracking pixels synchronously.',
        ],
      },
      {
        heading: '3. Fixing Cumulative Layout Shift (CLS < 0.1)',
        paragraphs: [
          'Nothing annoys mobile users more than trying to tap a button just as a late-loading image pushes the page downward.',
        ],
        table: {
          headers: ['Metric', 'Target Threshold', 'Top Fix'],
          rows: [
            ['LCP (Loading)', '< 2.5 seconds', 'Static HTML, compressed WebP, preloaded fonts, no blocking loaders'],
            ['INP (Interactivity)', '< 200 ms', 'Minimal JS hydration, passive scroll listeners, deferred 3D'],
            ['CLS (Visual Stability)', '< 0.1', 'Explicit width/height on images, animate only transform & opacity'],
          ],
        },
      },
      {
        heading: '4. Crawlability, Sitemaps & Clean Indexing',
        paragraphs: [
          'Beyond speed, Technical SEO ensures Googlebot finds every canonical page smoothly: clean robots.txt (never blocking CSS/JS assets), accurate XML sitemap with `<lastmod>`, zero redirect chains, and valid JSON-LD structured data.',
        ],
      },
      {
        heading: '5. Handling Animations & 3D Without Wrecking Performance',
        paragraphs: [
          'Many modern brand sites want smooth scroll storytelling, GSAP transitions, or subtle Three.js 3D hero accents—yet implementing them carelessly tanks Lighthouse mobile scores into the 30s. Here is how I keep motion silky at 60fps while protecting Core Web Vitals:',
        ],
        bullets: [
          'Animate Only `transform` and `opacity`: Never animate `top`, `left`, `width`, `height`, or `margin`, which force expensive browser layout recalculations.',
          'Never Hide Initial Text From Crawlers or LCP: Ensure your hero H1 and body copy render immediately in static HTML even if GSAP fails or JavaScript is turned off.',
          'Gate Heavy 3D Behind Device & Motion Checks: Defer Three.js via `requestIdleCallback`, skip WebGL completely on small screens or low-core devices, and fall back to crisp CSS/SVG visuals automatically.',
          'Honor `prefers-reduced-motion`: Disable parallax and scroll-scrubbed timelines cleanly when users prefer reduced motion.',
        ],
      },
      {
        heading: '6. My 30-Minute Technical Triage Order',
        paragraphs: [
          'When auditing a slow or poorly indexed site, I fix issues in strict ROI order: (1) check raw HTML vs rendered DOM, (2) verify robots.txt/noindex/canonicals, (3) eliminate blocking scripts and oversized un-compressed hero images hurting LCP, (4) reserve image aspect ratios to wipe out CLS, and (5) validate structured JSON-LD schema.',
          'Remember that Google evaluates Core Web Vitals using 28-day Chrome User Experience (CrUX) field data alongside lab Lighthouse audits. Once technical bottlenecks are cleared, keep asset discipline intact whenever adding new blog photos, landing pages, or chat widgets so your mobile experience stays snappy year-round.',
        ],
      },
    ],
    hinglishTakeawayHeading: 'Design Aur Animations Chhode Bina 90+ Speed Score Paayein',
    hinglishTakeaway:
      'Achhe animations kabhi website slow nahi karte—galat code aur heavy images karti hain. Sirf transform/opacity animate karein, WebP images lagayein aur unnecessary JavaScript hatayein—aapki site khoobsurat bhi rahegi aur rocket ki tarah khulegi.',
    faqs: [
      {
        question: 'Does passing Core Web Vitals automatically put my site at #1 on Google?',
        answer:
          'No—relevant, helpful content and authority still lead ranking weight. However, fast Core Web Vitals break ties in competitive niches and dramatically improve conversion rates from both SEO and paid ads.',
      },
      {
        question: 'Why does my PageSpeed Mobile score look lower than Desktop?',
        answer:
          'Lighthouse Mobile simulates throttled 4G speed and mid-tier CPU power, exposing heavy JavaScript execution and oversized images that desktop fiber connections hide.',
      },
      {
        question: 'Do GSAP animations hurt Core Web Vitals?',
        answer:
          'Not when implemented properly! Animating GPU-composited `transform` and `opacity` keeps CLS at 0 and maintains smooth 60fps.',
      },
      {
        question: 'Should I block JavaScript files in robots.txt?',
        answer:
          'Never! Google needs access to your CSS and JS files to render and evaluate page layout properly.',
      },
      {
        question: 'Can you optimize Core Web Vitals on an existing WordPress site?',
        answer:
          'Yes—removing bloated plugins, configuring proper page caching/CDN, optimizing database/images, and deferring non-critical scripts usually delivers big mobile gains.',
      },
    ],
    sources: [
      {
        title: 'Web Vitals & Optimizing LCP, INP, CLS',
        publisher: 'web.dev (Google Chrome Developers)',
        url: 'https://web.dev/explore/learn-core-web-vitals',
      },
      {
        title: 'Understanding Page Experience in Google Search',
        publisher: 'Google Search Central',
        url: 'https://developers.google.com/search/docs/appearance/page-experience',
      },
    ],
    relatedServices: ['technical-seo', 'website-development', 'ecommerce-seo'],
    relatedPosts: ['seo-friendly-website-design-checklist-small-business', 'geo-aeo-optimization-rank-in-chatgpt-ai-overviews'],
  },
  {
    slug: 'whatsapp-automation-for-indian-small-businesses',
    title: 'WhatsApp Automation for Indian Small Businesses: Safe Setup, DPDP Rules & ROI',
    category: 'AI & Automation',
    readTime: '8 min read',
    publishedDate: '2026-11-23',
    updatedDate: '2026-12-14',
    metaTitle: 'WhatsApp Automation India: API Setup & DPDP | Hendii',
    metaDescription:
      'Set up safe WhatsApp automation in India for leads, bookings, and follow-ups using official Meta API rules, DPDP consent, and n8n workflows in Hinglish/English.',
    primaryKeyword: 'whatsapp automation india',
    secondaryKeywords: [
      'WhatsApp automation for Indian small businesses',
      'WhatsApp Business API rules India',
      'ai marketing in hinglish',
      'lead follow up automation WhatsApp',
    ],
    answerBlockQuestion: 'How can an Indian small business automate WhatsApp without getting banned?',
    answerBlockText:
      'Use only the official Meta WhatsApp Business Platform (API) through an approved Business Solution Provider (like Interakt, Wati, or AiSensy), collect explicit opt-in consent on forms/ads under India’s DPDP Act, use Meta-approved templates, and always provide an instant opt-out option—never unofficial bulk-sender Chrome extensions.',
    introParagraphs: [
      'In India, WhatsApp is where business actually closes. Whether a prospect clicks your Instagram ad in Sikar, fills a clinic appointment form in Jaipur, or abandons a WooCommerce cart from Pune, replying fast on WhatsApp determines whether they buy from you or forget your name.',
      'Unfortunately, many small business owners fall for ₹999 "unlimited bulk WhatsApp blaster" software sold online. Within two weeks, customer spam reports pile up and Meta permanently bans their primary business phone number—wiping out years of client relationships.',
      'Done cleanly via the official WhatsApp Business API and lightweight workflow tools like n8n or Make, WhatsApp automation becomes a reliable, safe 24/7 sales assistant.',
    ],
    sections: [
      {
        heading: '1. WhatsApp Business App vs Official WhatsApp Business API',
        paragraphs: [
          'Understanding the difference prevents costly bans and broken expectations:',
        ],
        table: {
          headers: ['Feature', 'Free WhatsApp Business App', 'Official WhatsApp Business API'],
          rows: [
            ['Best For', '1-person manual chats (< 30 leads/day)', 'Automated form replies, ads, CRM sync & broadcasts'],
            ['Auto-Reply Speed', 'Basic 1-line away message only', 'Interactive quick-reply buttons, brochures & AI routing'],
            ['CRM / Ad Integration', 'Manual copy-paste', 'Direct sync with website forms, Meta Ads & Shopify'],
            ['Ban Risk (With Opt-In)', 'Low if manual; high if spamming groups', 'Safe when using Meta-approved templates & opt-ins'],
            ['Cost', 'Free', 'BSP software fee + Meta per-conversation pricing'],
          ],
        },
      },
      {
        heading: '2. High-ROI Automations Worth Building First',
        paragraphs: [
          'Do not over-complicate day one with complex open-ended AI bots. Start with these four proven automations:',
        ],
        bullets: [
          'Instant Website / Meta Form Auto-Responder: Send a warm greeting + brochure PDF + calendar link within 5 seconds of form submit.',
          'Lead Qualification Quick Replies: Let buyers tap 1 of 3 buttons (e.g., Service Type or City) before routing to you.',
          'Shopify/WooCommerce Cart & COD Verification: Recover dropped checkouts and verify Cash-on-Delivery orders cleanly.',
          'Appointment / Demo Reminders: Reduce no-shows by 30–50% with polite 24-hour and 2-hour reminders.',
        ],
      },
      {
        heading: '3. Meta Policy & India DPDP Act Compliance Essentials',
        paragraphs: [
          'Meta restricts general-purpose open-ended AI chatbots on the API—your automated flows must serve your own business’s customer inquiries, bookings, and order support. Additionally, under India’s Digital Personal Data Protection (DPDP) framework, capture clear opt-in consent when collecting phone numbers on forms and honor every "STOP" opt-out immediately.',
        ],
      },
      {
        heading: '4. Controlling Meta WhatsApp Conversation Costs Smartly',
        paragraphs: [
          'Because Meta bills WhatsApp Business API conversations by category (Marketing vs Utility vs Authentication vs Service), careless broadcast blasts can drive up messaging bills unnecessarily. I structure workflows to maximize free customer-initiated service windows and send concise, high-value utility confirmations rather than noisy daily spam.',
        ],
        bullets: [
          'Batch multi-line confirmations into a single clear template instead of firing three separate messages.',
          'Segment inactive contacts out of promotional broadcasts so quality ratings stay "High" (Green) inside Meta Manager.',
          'Pair WhatsApp nudges with low-cost email newsletters for longer educational guides or detailed invoices.',
        ],
      },
      {
        heading: '5. Step-by-Step Rollout Timeline for SMEs',
        paragraphs: [
          'Most Indian small businesses go live cleanly in under 10 days: Day 1–2 verify Meta Business Manager and select a BSP (Wati, Interakt, or AiSensy); Day 3–5 draft conversational English/Hinglish templates and add DPDP opt-in checkboxes to website forms; Day 6–8 wire n8n/Make webhooks into Google Sheets or your CRM; Day 9–10 test every button, fallback alert, and opt-out trigger before connecting live Meta Ads.',
          'For example, a clinic in Jaipur or a coaching center in Sikar can configure a 3-button WhatsApp greeting ("1. Book Appointment / Batch Info", "2. Location & Timings", "3. Talk to Desk") that immediately answers routine inquiries 24/7 while alerting staff only when someone taps option 3 or completes booking details. That single workflow often turns missed late-night leads into confirmed morning visits.',
        ],
      },
    ],
    hinglishTakeawayHeading: 'Saste Bulk Sender Software Se Number Ban Na Karwayein',
    hinglishTakeaway:
      'Apne primary business number ko hamesha safe rakhein. Official WhatsApp Business API aur real customer opt-in workflows se aap automated brochure, lead qualification aur cart recovery bilkul legally aur bina tension chala sakte hain.',
    faqs: [
      {
        question: 'Can AI answer customer questions in Hinglish on WhatsApp?',
        answer:
          'Yes—within structured business boundaries (like answering FAQs, service areas, or collecting inquiry details), AI classification and guided responses handle English and Hinglish very smoothly.',
      },
      {
        question: 'How much do Meta WhatsApp conversation fees cost in India?',
        answer:
          'Meta prices conversations by category (Marketing, Utility, Authentication, Service), and user-initiated service replies within the 24-hour customer care window have favorable rules—designing flows smartly keeps monthly messaging spend very reasonable.',
      },
      {
        question: 'Can I connect Google Forms or Elementor Forms to WhatsApp?',
        answer:
          'Yes—using webhooks in n8n or Make, practically any form builder triggers an instant WhatsApp API message.',
      },
      {
        question: 'Do I need a verified Meta Business Manager first?',
        answer:
          'Yes—business verification unlocks higher messaging tiers and smooth template approvals. I guide you through the exact document checklist.',
      },
      {
        question: 'Can you set up the entire flow for my business?',
        answer:
          'Yes—visit my Email & WhatsApp Marketing service page or WhatsApp me directly to map your workflow.',
      },
    ],
    sources: [
      {
        title: 'WhatsApp Business Platform Pricing & Policies',
        publisher: 'Meta for Developers',
        url: 'https://developers.facebook.com/docs/whatsapp/pricing',
      },
      {
        title: 'Digital Personal Data Protection Act Overview',
        publisher: 'Ministry of Electronics & IT (India)',
        url: 'https://www.meity.gov.in/',
      },
    ],
    relatedServices: ['email-and-whatsapp-marketing', 'ai-marketing-automation', 'meta-ads-management'],
    relatedPosts: ['meta-ads-whatsapp-lead-generation-guide-india', 'ai-marketing-workflows-for-small-businesses'],
  },
  {
    slug: 'geo-aeo-optimization-rank-in-chatgpt-ai-overviews',
    title: 'GEO & AEO Optimization: How Small Businesses Rank in ChatGPT, Gemini & Google AI Overviews',
    category: 'GEO & AEO',
    readTime: '9 min read',
    publishedDate: '2026-11-25',
    updatedDate: '2026-11-25',
    metaTitle: 'GEO & AEO Guide: Rank in ChatGPT & AI Overviews | Hendii',
    metaDescription:
      'Learn Generative Engine Optimization (GEO) & Answer Engine Optimization (AEO). Structure entities, answer blocks, schema & llms.txt to get cited by AI.',
    primaryKeyword: 'GEO and AEO optimization India',
    secondaryKeywords: [
      'rank in ChatGPT and AI Overviews',
      'Answer Engine Optimization guide',
      'llms.txt SEO guide',
    ],
    answerBlockQuestion: 'What is the difference between SEO, AEO, and GEO?',
    answerBlockText:
      'SEO helps your web pages rank in traditional search engine links. AEO (Answer Engine Optimization) structures direct 40–60 word answers, lists, and FAQ/HowTo schema for Featured Snippets and voice search. GEO (Generative Engine Optimization) builds unmistakable entity facts, comparison tables, citations, and llms.txt clarity so ChatGPT, Gemini, and Perplexity recommend your brand.',
    introParagraphs: [
      'Think about how you searched for software or a consultant two years ago versus today. Increasingly, business owners open ChatGPT, Gemini, Perplexity, or scan Google’s AI Overview right at the top of search results and ask: "Who is a reliable freelance SEO specialist in Jaipur?" or "How much does local SEO cost in Rajasthan?"',
      'If your website is locked inside client-side JavaScript, mixes contradictory facts ("agency" on one page, "freelancer" on another, mismatched emails across files), or buries answers under 500 words of marketing fluff, AI crawlers skip right past you.',
      'Rebuilding Hendii.com taught me these exact lessons firsthand. Here is how any Indian small business or solo brand can make itself crystal clear to both Google and AI answer engines.',
    ],
    sections: [
      {
        heading: '1. Entity Clarity: Tell AI Exactly Who You Are (Everywhere)',
        paragraphs: [
          'Large Language Models and search Knowledge Graphs resolve brands through consistent entity signals. Contradictory claims—like calling yourself an "agency" in schema while calling yourself a "freelancer" in headlines, or listing two different emails—fragment trust.',
        ],
        bullets: [
          'Pick one exact brand entity structure (for solo experts: Person linked to ProfessionalService, never Organization with fake employee counts).',
          'Keep phone, email, city, service list, and brand bio 100% identical across homepage, About, footer, JSON-LD, and llms.txt.',
          'Connect verified social profiles in `sameAs` only when live and accurate.',
        ],
      },
      {
        heading: '2. Quotable Answer Blocks & Structured Tables',
        paragraphs: [
          'AI retrieval systems chunk web pages into passages when looking for direct answers. Writing question-style H2/H3 headings followed immediately by a tight, self-contained 40–60 word answer makes your page trivially quotable.',
        ],
        table: {
          headers: ['Optimization Layer', 'Traditional SEO', 'AEO (Snippets / Voice)', 'GEO (ChatGPT / Gemini / AI Overviews)'],
          rows: [
            ['Core Format', 'Keyword-aligned long pages', 'Question H2 + 40–60w answer + lists', 'Entity facts + comparisons + citations + tables'],
            ['Technical Signal', 'Crawlable HTML & sitemaps', 'FAQPage, HowTo, BreadcrumbList schema', 'Clean HTML + llms.txt + AI crawler access'],
            ['Goal', 'Page-1 organic link clicks', 'Featured Snippet / voice citation', 'Brand recommendation & cited links in AI answers'],
          ],
        },
      },
      {
        heading: '3. AI Crawler Access & /llms.txt',
        paragraphs: [
          'Check your robots.txt carefully! Many hosting firewalls accidentally block `GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, or `Google-Extended`. If you want visibility in AI search, explicitly allow search/citation crawlers alongside Googlebot and Bingbot, and maintain a clean `/llms.txt` markdown index summarizing your real offerings and canonical URLs.',
        ],
      },
      {
        heading: '4. Why Honest Specificity Beats Generic Claims in AI Answers',
        paragraphs: [
          'Generative models increasingly cross-check brand claims across your About page, pricing page, service descriptions, and external mentions. Making vague claims like "India’s #1 Best Award-Winning Agency" without real backing adds zero citation authority—whereas publishing exact deliverables, real city coverage (Jaipur, Jodhpur, Udaipur, Kota, Ajmer, Bikaner, Alwar, Bhilwara, Sikar), transparent pricing ranges, and credible Google/Meta citations gives AI systems concrete facts they can summarize safely.',
        ],
        bullets: [
          'Use visible "Last Updated" dates and clear author attribution on every article and guide.',
          'Avoid fake Review or AggregateRating schema—only mark up genuine verified reviews.',
          'Place a concise 40–60 word Answer Block right under major question headings so passages extract cleanly without broken context.',
        ],
      },
      {
        heading: '5. AEO & GEO Audit Checklist You Can Run Today',
        paragraphs: [
          'Before wrapping up any website build or SEO sprint, I verify six GEO/AEO signals across every key URL: (1) plain HTML readable with JS disabled, (2) consistent Person/ProfessionalService/Service JSON-LD without contradictory Organization/employee claims, (3) clean FAQPage schema matching visible Q&As only, (4) `/llms.txt` and `/llms-full.txt` pointing to canonical URLs, (5) permissive `robots.txt` for AI search bots, and (6) honest comparison tables helping buyers evaluate options transparently.',
          'Over the next two years, buyers comparing freelancers, clinics, SaaS tools, and local exporters will increasingly rely on conversational AI summaries before clicking any link. Building crisp entity clarity now puts your business ahead of slow local competitors.',
        ],
      },
    ],
    hinglishTakeawayHeading: 'Google Ke Saath-Saath ChatGPT Aur Gemini Me Bhi Apna Brand Dikhayein',
    hinglishTakeaway:
      'Aaj sirf keyword daalne se kaam nahi chalta. Jab aapki website par har sawal ka 40–60 words me seedha jawab, clear tables, schema markup aur sahi /llms.txt hota hai, toh AI search tools bhi customers ko aapka naam suggest karte hain.',
    faqs: [
      {
        question: 'Does GEO replace traditional SEO?',
        answer:
          'No—GEO builds directly on top of clean Technical SEO, crawlable static HTML, and helpful original content. Weak technical SEO hurts both Google rankings and AI retrieval.',
      },
      {
        question: 'Is /llms.txt an official Google ranking factor?',
        answer:
          'Google itself relies primarily on standard HTML, sitemaps, and structured data, while `/llms.txt` is an emerging open convention helping AI tools and developer agents read clean site summaries quickly without HTML noise.',
      },
      {
        question: 'Why did Hendii.com struggle with AI crawlers before the rebuild?',
        answer:
          'Because the old site served an empty `<div id="root"></div>` rendered by client-side React with mismatched legacy URLs in `llms.txt` and zero dedicated service pages.',
      },
      {
        question: 'Should small local businesses in Jaipur care about AEO and GEO?',
        answer:
          'Yes! Adding clear question headings, direct answers, and accurate local schema is easy during a website build and prepares your business as voice and AI queries grow across India.',
      },
      {
        question: 'Can you optimize my website for SEO, AEO, and GEO together?',
        answer:
          'Yes—every SEO and Website Development project I deliver now incorporates all three layers automatically.',
      },
    ],
    sources: [
      {
        title: 'AI Features and Your Website (AI Overviews)',
        publisher: 'Google Search Central',
        url: 'https://developers.google.com/search/docs/appearance/ai-features',
      },
      {
        title: 'The llms.txt Proposal Specification',
        publisher: 'llmstxt.org',
        url: 'https://llmstxt.org/',
      },
    ],
    relatedServices: ['seo-services', 'content-marketing', 'technical-seo'],
    relatedPosts: ['technical-seo-core-web-vitals-guide', 'seo-friendly-website-design-checklist-small-business'],
  },
];
