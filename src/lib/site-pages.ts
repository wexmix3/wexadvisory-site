import type { MetadataRoute } from "next";

// The one list of hand-written pages. sitemap.ts and the /llms.txt route both
// read it, so a page added here shows up in both and the two cannot drift.
// Blog posts are not listed here: they come from content/blog via lib/blog.ts.

export const SITE_URL = "https://www.wexadvisory.com";

export type LlmsSection =
  | "Free AI Opportunity Audit"
  | "Services"
  | "Industries"
  | "Work"
  | "Contact"
  | "Optional";

// Per-page last-modified dates.
//
// These were `new Date()` until 2026-09-28, which stamped every URL with the
// build time -- so /privacy and /terms claimed to change every time anything
// deployed. Google documents that it ignores `lastmod` when it is demonstrably
// unreliable, so the churn was actively burning the signal rather than helping.
//
// Dates below are the real last content change per page, taken from git
// (`git log -1 --format=%cs -- src/app/<page>`).
//
// MAINTENANCE: bump the entry for a page when you meaningfully change that
// page's content. Do not bump them all, and do not wire this back to a build
// timestamp -- a date that always says "today" is the same as no date at all.
export type SitePage = {
  path: string;
  lastModified: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  // llms.txt line: which section it sits in, the link text, and a short
  // description (omitted for the legal pages).
  llms: { section: LlmsSection; title: string; description?: string };
};

// Order here is the sitemap order.
export const SITE_PAGES: SitePage[] = [
  {
    path: "",
    lastModified: "2026-11-02",
    changeFrequency: "monthly",
    priority: 1,
    llms: {
      section: "Contact",
      title: "Home",
      description: "AI automation for owner-led businesses: services, methodology, the RECO case study and pricing.",
    },
  },
  {
    path: "/about",
    lastModified: "2026-11-02",
    changeFrequency: "monthly",
    priority: 0.6,
    llms: {
      section: "Contact",
      title: "About Max Wexley",
      description: "Who builds the systems, what he has built, and four working principles (published prices, client-owned accounts, documented handoff).",
    },
  },
  {
    path: "/solutions",
    lastModified: "2026-11-02",
    changeFrequency: "monthly",
    priority: 0.8,
    llms: {
      section: "Services",
      title: "Solutions and pricing",
      description:
        "Five solutions (daily priorities email, all your numbers in one dashboard, month-end close, getting found on Google and in AI answers, a free check for lost money) in two lanes. Products (ops dashboard, daily priorities email) run free for 30 days on real data, then start at $1,500 plus a monthly fee set per business. Custom builds (month-end close, search visibility, anything else) get one fixed quote from $3,000. Training is $200 an hour.",
    },
  },
  {
    path: "/audit",
    lastModified: "2026-09-23",
    changeFrequency: "weekly",
    priority: 0.9,
    llms: {
      section: "Free AI Opportunity Audit",
      title: "AI Opportunity Audit",
      description:
        "Free report for small businesses. Submit a website URL and a few details; get a PDF with 5 AI maturity scores, automation opportunities ranked by annual savings with the labor math behind each, recommended tools, payback estimates and a phased implementation plan.",
    },
  },
  {
    path: "/ai-consulting-for-small-businesses",
    lastModified: "2026-11-09",
    changeFrequency: "monthly",
    priority: 0.8,
    llms: {
      section: "Services",
      title: "AI Consulting for Small Businesses",
      description:
        "Hands-on AI consulting sized for businesses without an IT department. Free audit first, then a scoped engagement.",
    },
  },
  {
    path: "/ai-consultant-nyc",
    lastModified: "2026-12-16",
    changeFrequency: "monthly",
    priority: 0.8,
    llms: {
      section: "Services",
      title: "AI Consultant in NYC",
      description:
        "AI consulting for New York small businesses with 1 to 30 people, from a one-person practice in New York City: a free AI audit, then one fixed quote before any build, from $3,000. Includes what small businesses still do by hand, from the Manual Work Index.",
    },
  },
  {
    path: "/automated-reporting",
    lastModified: "2026-11-02",
    changeFrequency: "monthly",
    priority: 0.8,
    llms: {
      section: "Services",
      title: "Automated Reporting",
      description:
        "Reports built by hand every week or month, automated: data pulled from the tools you use, an AI summary on top, delivered by email, PDF or Excel. One fixed price after a free audit, from $3,000.",
    },
  },
  {
    path: "/invoice-check",
    lastModified: "2026-10-21",
    changeFrequency: "monthly",
    priority: 0.7,
    llms: {
      section: "Services",
      title: "Free Supplier Invoice Check for Restaurants",
      description:
        "Send 4 weeks of supplier invoices and get a 2-page report: price increases and what they cost, invoices billed twice, extra fees, and where the same item is cheaper from a supplier the restaurant already uses. Free.",
    },
  },
  {
    path: "/card-fee-check",
    lastModified: "2026-10-27",
    changeFrequency: "monthly",
    priority: 0.7,
    llms: {
      section: "Services",
      title: "Free Card Processing Fee Check",
      description:
        "Send 1 to 3 months of card processing statements and get a plain-English report: effective rate split into card-network cost and processor markup, printed fees to question, whether the rate is fair, and a letter to the processor if it isn't. Free; Wex Advisory sells no processing.",
    },
  },
  {
    path: "/canon",
    lastModified: "2026-10-27",
    changeFrequency: "monthly",
    priority: 0.7,
    llms: {
      section: "Services",
      title: "Canon",
      description:
        "Hosted knowledge base that answers a team's questions from its own documents with citations; pin the source of truth and corrections are remembered. Demo on request.",
    },
  },
  {
    path: "/ai-solutions-for-small-businesses",
    lastModified: "2026-09-21",
    changeFrequency: "monthly",
    priority: 0.7,
    llms: {
      section: "Services",
      title: "AI Solutions for Small Businesses",
      description: "Operations audit that ranks AI options by ROI, then builds the one that matters.",
    },
  },
  {
    path: "/ai-integration-for-small-businesses",
    lastModified: "2026-09-21",
    changeFrequency: "monthly",
    priority: 0.7,
    llms: {
      section: "Services",
      title: "AI Integration for Small Businesses",
      description:
        "AI that plugs into existing tools (CRM, spreadsheets, scheduling, invoicing) without replacing them.",
    },
  },
  {
    path: "/ai-training-for-small-businesses",
    lastModified: "2026-09-21",
    changeFrequency: "monthly",
    priority: 0.7,
    llms: {
      section: "Services",
      title: "AI Training for Small Businesses",
      description: "Live workshops and team training on the tools a team actually uses.",
    },
  },
  {
    path: "/ai-ops-dashboard-for-ecommerce-brands",
    lastModified: "2026-11-02",
    changeFrequency: "monthly",
    priority: 0.7,
    llms: {
      section: "Industries",
      title: "AI Ops Dashboard for E-Commerce Brands",
      description: "Ops dashboard and automated agents for a wholesale and Shopify DTC brand.",
    },
  },
  {
    path: "/ai-for-coworking-spaces",
    lastModified: "2026-11-02",
    changeFrequency: "monthly",
    priority: 0.7,
    llms: {
      section: "Industries",
      title: "AI for Coworking Spaces",
      description:
        "Live GL financial dashboard, automated month-end financial packets and occupancy tracking for multi-location coworking operators.",
    },
  },
  {
    path: "/ai-for-property-management",
    lastModified: "2026-11-02",
    changeFrequency: "monthly",
    priority: 0.7,
    llms: {
      section: "Industries",
      title: "AI for Property Management",
      description:
        "Live P&L dashboard across every property, month-end packets that build themselves, and occupancy next to the numbers.",
    },
  },
  {
    path: "/ai-automation-for-law-firms",
    lastModified: "2026-11-02",
    changeFrequency: "monthly",
    priority: 0.7,
    llms: {
      section: "Industries",
      title: "AI for Law Firms",
      description:
        "Search your own documents with cited answers, never lose an intake email, and see billing numbers without building the report by hand.",
    },
  },
  {
    path: "/ai-for-commercial-lenders",
    lastModified: "2026-12-07",
    changeFrequency: "monthly",
    priority: 0.7,
    llms: {
      section: "Industries",
      title: "AI for Commercial Lenders and Equipment Finance Firms",
      description:
        "A deal desk for small finance firms: a daily list of businesses that may need financing from public signals, follow-up on every open application with rep approval, and document collection that builds a first-draft credit memo packet. One fixed price after a 30-minute call.",
    },
  },
  {
    path: "/faq",
    lastModified: "2026-12-16",
    changeFrequency: "monthly",
    priority: 0.5,
    llms: {
      section: "Contact",
      title: "FAQ",
      description: "Who to hire for AI set-up, bookkeeping automation, Shopify back-office work and an AI audit, plus what gets automated, what it costs, timelines and what happens after launch.",
    },
  },
  {
    path: "/work",
    lastModified: "2026-09-18",
    changeFrequency: "monthly",
    priority: 0.6,
    llms: {
      section: "Work",
      title: "Client Work",
      description:
        "Case studies from real engagements, including a wholesale and DTC e-commerce ops dashboard and a multi-location coworking competitive analysis.",
    },
  },
  {
    path: "/research/manual-work-index",
    lastModified: "2026-11-09",
    changeFrequency: "yearly",
    priority: 0.7,
    llms: {
      section: "Work",
      title: "Manual Work Index 2026",
      description:
        "Original research: which tasks 914 US small businesses most likely still do by hand, by task type and industry, from an AI read of their websites. Method and limits on the page.",
    },
  },
  {
    path: "/newsletter",
    lastModified: "2026-11-17",
    changeFrequency: "weekly",
    priority: 0.5,
    llms: {
      section: "Contact",
      title: "Weekly Newsletter",
      description:
        "A weekly email for small business owners: the week's AI news with what to do about it, 1 free open-source tool, and 1 tested prompt to copy. Double opt-in, one-click unsubscribe.",
    },
  },
  {
    path: "/privacy",
    lastModified: "2026-11-17",
    changeFrequency: "yearly",
    priority: 0.3,
    llms: { section: "Optional", title: "Privacy Policy" },
  },
  {
    path: "/terms",
    lastModified: "2026-09-04",
    changeFrequency: "yearly",
    priority: 0.3,
    llms: { section: "Optional", title: "Terms of Service" },
  },
];
