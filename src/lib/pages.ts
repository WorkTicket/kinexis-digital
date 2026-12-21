// Single source of truth for page metadata, sitemap and redirects.
// Set indexable:true only once a page has real copy (no placeholders).
export type PageMeta = {
  path: string;
  title: string;
  description: string;
  indexable: boolean;
  absolute?: boolean;
  /** Short breadcrumb label. Falls back to the title before any brand suffix. */
  crumb?: string;
  /** schema.org page type. Defaults to WebPage. */
  pageType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  /** When set, the page also emits a Service node for this offering. */
  service?: string;
  priority?: number;
  changeFrequency?: "weekly" | "monthly" | "yearly";
  /** ISO date (YYYY-MM-DD) for sitemap lastmod. */
  updatedAt?: string;
  /**
   * Social preview image path. Dedicated 1200×630 cards live under /og/
   * (see docs/OG-IMAGES.md).
   */
  ogImage?: string;
};

/** Default sitemap lastmod when a page has no more specific content date. */
export const SITE_CONTENT_UPDATED = "2026-11-12";

/** Shared freshness stamp for dated articles, case studies, and resource pages. */
export const CONTENT_MODIFIED_DATE = "2026-12-20";
export const CONTENT_MODIFIED_TIME = "2026-12-20T00:00:00-05:00";

export const PAGES = {
  home: {
    path: "/",
    title: "Kinexis Digital | Contractor Websites From $97/mo",
    absolute: true,
    indexable: true,
    priority: 1,
    changeFrequency: "weekly",
    updatedAt: "2026-11-27",
    description: "Kinexis Digital builds contractor websites from $97/mo, $0 down—with Google review requests, optional missed-call text-back, and a free homepage preview.",
    ogImage: "/assets/kinexis/page-art/homepage-hero-social.jpg",
  },
  services: {
    path: "/services",
    title: "Home Service Website Design and SEO",
    crumb: "Services",
    pageType: "CollectionPage",
    indexable: true,
    priority: 0.9,
    description: "Home service website design, local SEO, and website care for contractors and trade businesses, with clear next steps from free preview to launch.",
    ogImage: "/assets/kinexis/page-art/all-services-social.jpg",
  },
  "web-design": {
    path: "/web-design",
    title: "Contractor Website Design, Free Preview",
    crumb: "Web Design",
    service: "Contractor website design",
    indexable: true,
    priority: 0.9,
    updatedAt: "2026-11-27",
    description: "Contractor website design from $97/mo, $0 down. Web design for contractors in every trade, with a free homepage preview in 2 business days, no card.",
    ogImage: "/assets/kinexis/page-art/web-design-social.jpg",
  },
  "seo-services": {
    path: "/seo-services",
    title: "Contractor SEO and Local SEO",
    crumb: "SEO Services",
    service: "Search engine optimization",
    indexable: true,
    priority: 0.9,
    updatedAt: "2026-11-27",
    description: "Contractor SEO and local SEO for plumbers, landscapers, and other home service businesses: technical fixes, clear service pages, and plain reporting.",
    ogImage: "/og/seo-services.webp",
  },
  audit: {
    path: "/audit",
    title: "Free Website Audit for SEO, Speed & UX",
    crumb: "Free Audit",
    service: "Website and SEO audit",
    indexable: true,
    priority: 0.9,
    description: "Get a free website audit covering SEO, speed, mobile usability, indexing, and conversion paths, with a clear list of recommended improvements.",
    ogImage: "/assets/kinexis/page-art/website-audit-social.jpg",
  },
  contact: {
    path: "/contact",
    title: "Discuss Your Website Project",
    crumb: "Contact",
    pageType: "ContactPage",
    indexable: true,
    priority: 0.8,
    description: "Contact Kinexis Digital to discuss a new website, redesign, SEO, or ongoing website management for your business. Get a clear next step.",
    ogImage: "/assets/kinexis/page-art/contact-social.jpg",
  },
  "website-management": {
    path: "/website-management",
    title: "Website Management & Maintenance",
    crumb: "Website Management",
    service: "Website management",
    indexable: true,
    priority: 0.8,
    description: "Keep your business website secure, current, and supported with managed hosting, backups, routine updates, small edits, and direct help.",
    ogImage: "/og/website-management.webp",
  },
  about: {
    path: "/about",
    title: "How Kinexis Builds Contractor Websites",
    crumb: "About",
    pageType: "AboutPage",
    indexable: true,
    priority: 0.7,
    description: "See how Kinexis plans, designs, launches, and supports contractor websites—from a free homepage preview to hosting, edits, and follow-up.",
    ogImage: "/assets/kinexis/page-art/about-social.jpg",
  },
  portfolio: {
    path: "/portfolio",
    title: "Web Design Portfolio & Client Sites",
    crumb: "Portfolio",
    pageType: "CollectionPage",
    indexable: true,
    priority: 0.8,
    description: "Explore live Kinexis client sites and design work for local service businesses to find the right direction for your website.",
    ogImage: "/assets/kinexis/page-art/portfolio-social.jpg",
  },
  industries: {
    path: "/industries",
    title: "Websites for Contractors, by Trade",
    crumb: "Industries",
    pageType: "CollectionPage",
    indexable: true,
    priority: 0.9,
    description: "Websites for contractors, by trade: plumbers, HVAC, electricians, roofers, landscapers, and more. Each trade page shows what the site needs. From $97/mo.",
    ogImage: "/assets/kinexis/page-art/industries-social.jpg",
  },
  reviews: {
    path: "/reviews",
    title: "Client Reviews for Kinexis Digital Sites",
    crumb: "Reviews",
    indexable: true,
    priority: 0.6,
    description: "Read client reviews for Kinexis Digital on this site, Trustpilot, and Facebook — and leave your own review in a few clicks.",
    ogImage: "/assets/kinexis/page-art/client-reviews-social.jpg",
  },
  upgrades: {
    path: "/upgrades",
    title: "Website Add-Ons & Upgrades",
    crumb: "Upgrades",
    indexable: true,
    priority: 0.5,
    description: "Expand your website with extra pages and ongoing site care as your business grows. See available add-ons, pricing, and turnaround times.",
    ogImage: "/assets/kinexis/page-art/upgrades-social.jpg",
  },
  pricing: {
    path: "/pricing",
    title: "Contractor Website Cost From $97/mo",
    crumb: "Pricing",
    service: "Web design",
    indexable: true,
    priority: 0.9,
    updatedAt: "2026-11-27",
    description: "Contractor website cost: Website $97/mo, Lead System $197/mo, Plus $297/mo, or Own It $1,497. Free homepage preview in 2 business days—no card required.",
    ogImage: "/assets/kinexis/page-art/pricing-social.jpg",
  },
  pay: {
    path: "/pay",
    title: "Choose a Plan and Pay Securely",
    crumb: "Checkout",
    // Checkout is a utility step, not a search landing page. Keep authority on
    // the pricing page instead of asking Google to index near-duplicate intent.
    indexable: false,
    description: "Use PayPal to start the Kinexis plan you approved or pay an agreed invoice or deposit through the secure checkout page with confidence.",
  },
  blog: {
    path: "/blog",
    title: "Web Design & SEO Resources",
    crumb: "Blog",
    pageType: "CollectionPage",
    indexable: true,
    priority: 0.7,
    changeFrequency: "weekly",
    description: "Practical guides for contractors on website design, local SEO, reviews, missed-call follow-up, and plan choices that bring in more calls.",
    ogImage: "/assets/kinexis/page-art/blog-social.jpg",
  },
  "missed-call-calculator": {
    path: "/tools/missed-call-calculator",
    title: "Missed-Call Text-Back Calculator | Kinexis Digital",
    crumb: "Missed-Call Calculator",
    absolute: true,
    indexable: true,
    priority: 0.7,
    description: "Estimate missed-call revenue at risk with your own calls, miss rate, job value, and close rate. Planning math only — no invented benchmarks.",
    ogImage: "/og/tools.webp",
  },
  "google-review-link-qr": {
    path: "/tools/google-review-link-qr",
    title: "Google Review Link & QR Generator | Kinexis Digital",
    crumb: "Review Link & QR",
    absolute: true,
    indexable: true,
    priority: 0.7,
    description: "Paste a Google Place ID to get a direct review link and downloadable QR code. Client-side only — no API key, no secrets stored.",
    ogImage: "/og/tools.webp",
  },
  faqs: {
    path: "/faqs",
    title: "Website Design FAQs",
    crumb: "FAQs",
    pageType: "WebPage",
    indexable: true,
    priority: 0.6,
    description: "Get clear answers about pricing, billing, site ownership, launch timing, SEO, photos, writing, and the 60-day lead guarantee.",
    ogImage: "/og/faqs.webp",
  },
  press: {
    path: "/press",
    title: "Press & Media Features",
    crumb: "Press",
    pageType: "CollectionPage",
    indexable: true,
    priority: 0.5,
    changeFrequency: "monthly",
    updatedAt: "2026-12-15",
    description: "Media coverage and expert Q&As featuring Kinexis Digital, including how marketing teams improve lead quality without shrinking demand.",
  },

  update: {
    path: "/update",
    title: "Request a Website Update",
    crumb: "Site Updates",
    // Existing-client utility form, not a search landing page.
    indexable: false,
    priority: 0.3,
    changeFrequency: "yearly",
    description: "Tell Kinexis which page needs a small change and attach any helpful file. Requests are handled one at a time within your plan timing.",
  },
  intake: {
    path: "/intake",
    title: "Website Content Intake",
    crumb: "Content Intake",
    // Client handoff form after preview interest — not a search landing page.
    indexable: false,
    priority: 0.3,
    changeFrequency: "yearly",
    description: "Send business details, services, logo, and job photos so Kinexis can build your homepage preview and full site with clear next steps.",
  },
  "strategy-call": {
    path: "/strategy-call",
    title: "Book a Website Strategy Call",
    crumb: "Strategy Call",
    indexable: true,
    priority: 0.7,
    description: "Choose a time to discuss your current website, the services you want to promote, and whether one of the four Kinexis plans fits.",
    ogImage: "/og/strategy-call.webp",
  },
  terms: {
    path: "/terms",
    title: "Kinexis Plan and Billing Terms",
    crumb: "Terms",
    indexable: false,
    priority: 0.2,
    changeFrequency: "yearly",
    description: "Read the current Kinexis website plan, billing, cancellation, ownership, texting, and 60-day lead guarantee terms before you begin.",
  },
  privacy: {
    path: "/privacy",
    updatedAt: "2026-11-20",
    title: "How Kinexis Handles Your Information",
    crumb: "Privacy",
    indexable: false,
    priority: 0.2,
    changeFrequency: "yearly",
    description: "Read what Kinexis collects from website forms, calls, email, server logs, and analytics, plus how that information is used and shared.",
  },
} satisfies Record<string, PageMeta>;
export type PageKey = keyof typeof PAGES;
