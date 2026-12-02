import type { FAQItem } from '@/utils/schema';

export interface CategorizedFAQ extends FAQItem {
  id: string;
  category: 'working' | 'website' | 'seo' | 'ads' | 'ai-whatsapp' | 'pricing';
  categoryLabel: string;
  points?: string[];
}

export const ALL_FAQS: CategorizedFAQ[] = [
  // 1. Working Directly With Hendii
  {
    id: 'faq-1',
    category: 'working',
    categoryLabel: 'Working With Me',
    question: 'Why should I hire you directly as a freelancer instead of a digital marketing agency?',
    questionHindi: 'डिजिटल मार्केटिंग एजेंसी के बजाय सीधे Hendii (फ्रीलांसर) के साथ काम क्यों करें?',
    answer:
      'When you work with me, you speak directly with the exact specialist auditing your website, writing your SEO plan, and managing your ad campaigns. There are no junior account managers, no agency overhead baked into your fee, and no slow ticket chains—just faster replies and personal accountability.',
    points: [
      'Direct WhatsApp, phone, and video call access with me personally',
      'Lower overhead than agencies, so more of your budget goes into real work',
      'I limit active client slots to keep quality and response speed high',
      'Tailored execution built around your city, industry, and actual profit margins',
    ],
  },
  {
    id: 'faq-2',
    category: 'working',
    categoryLabel: 'Working With Me',
    question: 'How do I start a digital marketing or website project with Hendii?',
    questionHindi: 'Hendii के साथ प्रोजेक्ट शुरू करने का प्रोसेस क्या है?',
    answer:
      'You start by messaging me on WhatsApp (+91 9782546371) or submitting the inquiry form with your business details. I review your current website or online presence, jump on a free 15–20 minute discovery call, send a clear scope and timeline, and begin execution once confirmed.',
    points: [
      'Step 1: Share your business, city, and primary goal',
      'Step 2: Free audit & 1-on-1 discovery call with me',
      'Step 3: Written scope, deliverables, timeline, and fee confirmation',
      'Step 4: Hands-on execution with regular WhatsApp and report updates',
    ],
  },
  {
    id: 'faq-3',
    category: 'working',
    categoryLabel: 'Working With Me',
    question: "I don't have technical knowledge. Will you guide me step by step?",
    questionHindi: 'मुझे टेक्निकल नॉलेज नहीं है, क्या आप मुझे सिंपल भाषा में गाइड करेंगे?',
    answer:
      'Yes, completely. You do not need to know coding, DNS, Google Search Console, or Meta Pixel setup. I explain every step in plain English or Hinglish, help you set up your own domain, hosting, and ad accounts under your ownership, and show you how to read your lead reports.',
  },
  {
    id: 'faq-4',
    category: 'working',
    categoryLabel: 'Working With Me',
    question: 'Do you work only in Jaipur and Rajasthan, or across all of India?',
    questionHindi: 'क्या आप केवल जयपुर और राजस्थान में काम करते हैं या पूरे भारत में?',
    answer:
      'I am based in Jaipur, Rajasthan, and work closely with businesses in Jaipur, Jodhpur, Udaipur, Kota, Ajmer, Bikaner, Alwar, Bhilwara, and Sikar—as well as clients across Delhi NCR, Mumbai, Bengaluru, and pan-India remotely via WhatsApp, Google Meet, and screen sharing.',
  },
  {
    id: 'faq-5',
    category: 'working',
    categoryLabel: 'Working With Me',
    question: 'What digital marketing and web services do you handle personally?',
    questionHindi: 'आप कौन-कौन सी digital marketing और website services देते हैं?',
    answer:
      'I handle SEO (On-Page, Local SEO, Technical SEO, Ecommerce SEO), Meta Ads (Facebook & Instagram), Google Ads (Search & PPC), Social Media Management, SEO-friendly Website Development (WordPress & static Astro), Content Marketing, AI Marketing Automation, Email & WhatsApp Marketing, AI Video/Reel Scripts, and Brand Creatives.',
  },
  {
    id: 'faq-6',
    category: 'working',
    categoryLabel: 'Working With Me',
    question: 'How often will I get updates on my campaign or website?',
    questionHindi: 'मुझे अपने प्रोजेक्ट या कैंपेन के अपडेट्स कितनी बार मिलेंगे?',
    answer:
      'For website builds, I share progress previews every 2–3 days. For ongoing SEO and paid ads retainers, you receive direct weekly check-ins on WhatsApp plus a clear monthly performance breakdown covering traffic, search impressions, calls, leads, and next month priorities.',
  },

  // 2. Website Development
  {
    id: 'faq-7',
    category: 'website',
    categoryLabel: 'Website Development',
    question: 'Why does a local Indian business still need a website if it has Instagram and Google Maps?',
    questionHindi: 'Instagram और Google Maps होने के बाद भी लोकल बिज़नेस के लिए वेबसाइट क्यों ज़रूरी है?',
    answer:
      'Instagram algorithms and directory rules change overnight, but your website is an asset you own 100%. A fast website builds instant trust, ranks for high-intent city + service searches on Google, acts as a dedicated landing page for Meta and Google Ads, and feeds structured schema data to AI tools like ChatGPT and Gemini.',
  },
  {
    id: 'faq-8',
    category: 'website',
    categoryLabel: 'Website Development',
    question: 'How long does it take to build a professional business website?',
    questionHindi: 'एक अच्छी बिज़नेस वेबसाइट बनाने में कितना समय लगता है?',
    answer:
      'A standard 5-to-8 page business website typically goes live in 5 to 10 working days once your business details, logo, and photos are ready. Custom ecommerce stores (WooCommerce/Shopify) or multi-location static builds take 10 to 18 working days depending on catalog size and integrations.',
  },
  {
    id: 'faq-9',
    category: 'website',
    categoryLabel: 'Website Development',
    question: 'What details do I need to share before you start building my website?',
    questionHindi: 'वेबसाइट शुरू करने के लिए मुझे क्या-क्या जानकारी देनी होगी?',
    answer:
      'I just need your business name, list of services or products, city/service areas, phone/WhatsApp number, email, logo (if you have one), and any genuine photos of your shop, clinic, or products. If you do not have written text ready, I write the SEO-friendly website copy for you.',
  },
  {
    id: 'faq-10',
    category: 'website',
    categoryLabel: 'Website Development',
    question: 'Will my website load fast and work cleanly on budget Android phones?',
    questionHindi: 'क्या मेरी वेबसाइट मोबाइल फोन पर तेज़ और सही चलेगी?',
    answer:
      'Yes. Over 80% of local traffic in Rajasthan comes from mobile devices on 4G/5G networks. I build mobile-first layouts, compress all images to WebP, avoid bloated scripts, and test Core Web Vitals (LCP, CLS, INP) so pages feel instant on mid-range smartphones.',
  },
  {
    id: 'faq-11',
    category: 'website',
    categoryLabel: 'Website Development',
    question: 'Who owns the domain name, hosting, and website source files?',
    questionHindi: 'मेरे domain, hosting और website का पूरा control किसके पास रहेगा?',
    answer:
      'You do—100%. I always recommend registering the domain and hosting in your own account using your email and billing details. I assist with configuration and launch, and you retain full administrative ownership from day one with zero lock-in.',
  },
  {
    id: 'faq-12',
    category: 'website',
    categoryLabel: 'Website Development',
    question: 'Do you build WordPress websites or custom static websites?',
    questionHindi: 'आप WordPress वेबसाइट बनाते हैं या custom static वेबसाइट?',
    answer:
      'I build both depending on what fits your business best. If you want an easy dashboard to publish daily updates or WooCommerce products yourself, WordPress is great. If you want maximum Google speed (95+ Lighthouse), ironclad security, and zero plugin maintenance, I build static Astro sites.',
  },
  {
    id: 'faq-13',
    category: 'website',
    categoryLabel: 'Website Development',
    question: 'Can you redesign my slow, single-page React or old Wix/WordPress site for SEO?',
    questionHindi: 'क्या आप मेरी पुरानी या slow वेबसाइट को SEO-friendly बना सकते हैं?',
    answer:
      'Yes. Many JavaScript single-page sites look nice visually but return empty HTML to Googlebot and AI crawlers. I migrate them into crawlable, multi-page static or clean WordPress architectures with proper 301 redirects so you keep existing authority and start ranking properly.',
  },

  // 3. SEO, Local SEO, Technical & Ecommerce SEO
  {
    id: 'faq-14',
    category: 'seo',
    categoryLabel: 'SEO & Google Maps',
    question: 'What is Local SEO and how does it bring phone calls?',
    questionHindi: 'Local SEO क्या होता है और इससे दुकान या क्लिनिक पर कॉल्स कैसे आते हैं?',
    answer:
      'Local SEO optimizes your Google Business Profile (GBP), local service pages, reviews, and directory citations so your business shows up in Google Maps Top 3 results when nearby buyers search "[service] near me" or "[service] in Jaipur". Those map listings feature one-tap Call and Directions buttons.',
  },
  {
    id: 'faq-15',
    category: 'seo',
    categoryLabel: 'SEO & Google Maps',
    question: 'How long does SEO take to show measurable results?',
    questionHindi: 'SEO का असर और रैंकिंग दिखने में कितना समय लगता है?',
    answer:
      'Anyone promising #1 rankings in 7 days is misleading you. Technical fixes and low-competition local keywords often move within 3–6 weeks, while competitive city or national ecommerce keywords usually compound over 3 to 6 months of consistent content, on-page work, and authority building.',
  },
  {
    id: 'faq-16',
    category: 'seo',
    categoryLabel: 'SEO & Google Maps',
    question: 'Do I need a physical shop or office for a Google Business Profile?',
    questionHindi: 'क्या Google Business Profile के लिए दुकान या ऑफिस होना ज़रूरी है?',
    answer:
      'It depends on your business model under Google guidelines. Brick-and-mortar clinics, restaurants, and showrooms list a physical address for walk-ins, while service-area businesses (like home repairs or consultants) can verify and hide their street address while specifying served cities.',
  },
  {
    id: 'faq-17',
    category: 'seo',
    categoryLabel: 'SEO & Google Maps',
    question: 'What is the difference between SEO and Google Ads?',
    questionHindi: 'SEO और Google Ads में क्या अंतर है और मुझे क्या चुनना चाहिए?',
    answer:
      'Google Ads gives immediate top-of-page visibility as long as you pay per click. SEO builds organic rankings that keep bringing traffic and enquiries even when you are not running ads. Many of my clients start Google or Meta Ads for immediate leads while SEO builds their long-term organic moat.',
  },
  {
    id: 'faq-18',
    category: 'seo',
    categoryLabel: 'SEO & Google Maps',
    question: 'What is GEO (Generative Engine Optimization) and AEO (Answer Engine Optimization)?',
    questionHindi: 'GEO और AEO क्या हैं और ChatGPT या Google AI Overviews में कैसे दिखें?',
    answer:
      'AEO structures your pages with direct question-and-answer blocks and schema so Google Featured Snippets and voice assistants quote you. GEO builds clear entity facts, comparison tables, cited insights, and llms.txt files so ChatGPT, Gemini, and Perplexity recommend your brand in AI answers.',
  },
  {
    id: 'faq-19',
    category: 'seo',
    categoryLabel: 'SEO & Google Maps',
    question: 'Can you fix Core Web Vitals (LCP, CLS, INP) and indexing errors on my existing site?',
    questionHindi: 'क्या आप मेरी वेबसाइट के Core Web Vitals और Search Console errors ठीक कर सकते हैं?',
    answer:
      'Yes. Through my Technical SEO service, I audit Google Search Console coverage reports, remove redirect chains, fix canonical and robots.txt issues, implement clean JSON-LD schema, compress media, and eliminate render-blocking assets to improve Core Web Vitals.',
  },
  {
    id: 'faq-20',
    category: 'seo',
    categoryLabel: 'SEO & Google Maps',
    question: 'Do you handle Ecommerce SEO for Shopify and WooCommerce stores?',
    questionHindi: 'क्या आप Shopify और WooCommerce ऑनलाइन स्टोर्स के लिए Ecommerce SEO करते हैं?',
    answer:
      'Yes. I optimize collection pages for buyer keywords, fix duplicate parameter URLs, write unique product descriptions, add Product/Offer schema markup, optimize image alt tags, and build supporting buying guides—especially for jewellery, handicraft, apparel, and D2C brands.',
  },

  // 4. Meta Ads, Google Ads & Social Media
  {
    id: 'faq-21',
    category: 'ads',
    categoryLabel: 'Meta & Google Ads',
    question: 'How do Meta Ads (Facebook & Instagram) generate real leads instead of junk clicks?',
    questionHindi: 'Facebook और Instagram Ads से सही कस्टमर लीड्स कैसे आती हैं?',
    answer:
      'Boosting posts rarely brings serious buyers. I build structured Meta Ads Manager campaigns using clear qualifying questions on Instant Forms, Click-to-WhatsApp journeys, or dedicated high-speed landing pages tracked with Meta Pixel and Conversions API (CAPI) so the algorithm optimizes for real prospects.',
  },
  {
    id: 'faq-22',
    category: 'ads',
    categoryLabel: 'Meta & Google Ads',
    question: 'What minimum ad budget should I start with on Meta Ads or Google Ads?',
    questionHindi: 'Meta Ads या Google Ads शुरू करने के लिए कम से कम कितना बजट चाहिए?',
    answer:
      'For local city campaigns in Rajasthan (e.g., Jaipur clinics, coaching, or local services), a starting test budget of ₹10,000–₹20,000/month in ad spend (paid directly to Meta/Google) is usually enough to gather clean cost-per-lead data. Competitive real estate, pan-India D2C, or Kota/Sikar admissions require higher daily budgets based on cost per click.',
  },
  {
    id: 'faq-23',
    category: 'ads',
    categoryLabel: 'Meta & Google Ads',
    question: 'Who pays the ad spend—you or me?',
    questionHindi: 'Ad का पैसा (ad spend) किसके कार्ड या अकाउंट से कटता है?',
    answer:
      'You always pay Meta or Google directly inside your own Ad Account. My freelance management fee is completely separate and transparent, so you see every single rupee spent on ads with zero hidden markups.',
  },
  {
    id: 'faq-24',
    category: 'ads',
    categoryLabel: 'Meta & Google Ads',
    question: 'Can you run Click-to-WhatsApp ads in Hindi and Hinglish?',
    questionHindi: 'क्या आप हिंदी और Hinglish में Click-to-WhatsApp ads चला सकते हैं?',
    answer:
      'Yes! In Rajasthan and across Tier-2/Tier-3 India, natural Hinglish ad hooks and Hindi voiceover Reels consistently achieve lower cost-per-message than stiff corporate English. I write ad copy in English, Hinglish, or Hindi depending on your audience.',
  },
  {
    id: 'faq-25',
    category: 'ads',
    categoryLabel: 'Meta & Google Ads',
    question: 'Do you also create the ad graphics, Reels scripts, and social media posts?',
    questionHindi: 'क्या आप Ads के creatives, Reels scripts और social media posts भी बनाते हैं?',
    answer:
      'Yes. I handle ad creative design, copywriting, and short-form video/Reel scripting. For filming real shop/doctor/product footage, I give you simple 30-second shooting prompts you can record on your phone, or pair them with AI-assisted product visuals and motion edits.',
  },

  // 5. AI Automation & WhatsApp Marketing
  {
    id: 'faq-26',
    category: 'ai-whatsapp',
    categoryLabel: 'AI & WhatsApp Automation',
    question: 'What is AI marketing automation and how does it help a small business?',
    questionHindi: 'AI मार्केटिंग ऑटोमेशन क्या है और छोटे बिज़नेस को इससे क्या फायदा होता है?',
    answer:
      'AI marketing automation connects your website forms, Meta/Google lead ads, WhatsApp, and Google Sheets/CRM using tools like n8n or Make. Whenever a new lead arrives—even at 11 PM—they get an instant polite reply, your sheet updates automatically, and you get an alert so zero leads go cold.',
  },
  {
    id: 'faq-27',
    category: 'ai-whatsapp',
    categoryLabel: 'AI & WhatsApp Automation',
    question: 'Is WhatsApp automation safe, or can my business number get banned?',
    questionHindi: 'क्या WhatsApp automation से मेरा नंबर ब्लॉक हो सकता है?',
    answer:
      'Unofficial bulk-sender Chrome extensions and scraped-list spam can get numbers banned fast. I only configure official Meta WhatsApp Business API workflows (via approved providers) with explicit customer opt-in, DPDP-compliant consent records, and approved message templates.',
  },
  {
    id: 'faq-28',
    category: 'ai-whatsapp',
    categoryLabel: 'AI & WhatsApp Automation',
    question: 'Can you set up an automated WhatsApp greeting when someone clicks my Instagram ad?',
    questionHindi: 'क्या Instagram ad पर क्लिक करने वाले कस्टमर को WhatsApp पर अपने आप रिप्लाई मिल सकता है?',
    answer:
      'Yes. Click-to-WhatsApp ad flows can greet the prospect in English or Hinglish, ask 2–3 quick qualifying questions (e.g., city, budget, or requirement), share a brochure or booking link, and notify you only when a qualified buyer is ready to talk.',
  },

  // 6. Pricing, Scope & Support
  {
    id: 'faq-29',
    category: 'pricing',
    categoryLabel: 'Pricing & Scope',
    question: 'How much does a freelance SEO expert or digital marketer charge in Jaipur?',
    questionHindi: 'जयपुर में SEO या डिजिटल मार्केटिंग फ्रीलांसर का चार्ज कितना होता है?',
    answer:
      'Pricing depends on whether you need Local SEO for one city, state/national SEO, ecommerce optimization, or combined Meta/Google Ads management. Because I work solo without agency office overhead, my packages stay practical for small businesses and startups. See my transparent package scopes on the Pricing page and ask for an exact quote after a 15-minute scope check.',
  },
  {
    id: 'faq-30',
    category: 'pricing',
    categoryLabel: 'Pricing & Scope',
    question: 'Can I hire you for just one service—like only Local SEO or only a website?',
    questionHindi: 'क्या मैं आपको सिर्फ एक सर्विस (जैसे सिर्फ SEO या सिर्फ वेबसाइट) के लिए हायर कर सकता हूँ?',
    answer:
      'Yes. You are never forced into an all-in-one bundle. Many clients start with a single website rebuild, a Technical SEO fix, or a Meta Ads sprint, and later add ongoing SEO or WhatsApp automation once they see how I work.',
  },
  {
    id: 'faq-31',
    category: 'pricing',
    categoryLabel: 'Pricing & Scope',
    question: 'How do payments and contracts work with you?',
    questionHindi: 'प्रोजेक्ट की पेमेंट और एग्रीमेंट कैसे होता है?',
    answer:
      'For one-time website or audit projects, I work with clear milestone payments (typically 50% upfront to start and 50% upon review before final launch). For monthly SEO, Ads, or Social Media retainers, billing is month-to-month with no trap lock-ins—my goal is to keep earning your trust every 30 days.',
  },
  {
    id: 'faq-32',
    category: 'pricing',
    categoryLabel: 'Pricing & Scope',
    question: 'Do you provide support after my website goes live?',
    questionHindi: 'क्या वेबसाइट लाइव होने के बाद भी सपोर्ट मिलता है?',
    answer:
      'Yes. Every website build includes post-launch technical support for bug fixes, form checks, and minor text/photo updates, plus optional monthly care plans for backups, speed monitoring, and new landing pages whenever you launch new offers.',
  },
];
