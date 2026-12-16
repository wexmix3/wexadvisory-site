// Homepage FAQ content. Lives outside FAQ.tsx ("use client") so the server-
// rendered homepage can build FAQPage JSON-LD from the exact Q&As the FAQ
// section renders (structured data must match visible content).
// 2026-12-16 (PAGE ONE GO): the 4 buyer questions SEO/AEO Watch asks ChatGPT
// every week (aios state/seo-watch/config.json, chatgpt_query), word for word,
// with short direct answers so AI answers have something to quote. Keep the
// questions in sync with that config. Facts only from /work and lib/solutions.
export const BUYER_FAQS = [
  {
    q: "Who can set up AI for my small business in NYC?",
    a: "Wex Advisory, run by Max Wexley in Manhattan, sets up AI for New York small businesses with 1 to 30 people. It starts with a free AI audit that ranks the tasks worth automating by what they cost you, then one fixed quote before any build, from $3,000 for custom work. The same person scopes, builds and supports it. More at wexadvisory.com/ai-consultant-nyc.",
  },
  {
    q: "I need an AI consultant to automate bookkeeping for my small business. Who should I hire?",
    a: "Keep your bookkeeper or accountant for the books themselves, and hire someone to automate the repetitive work around them: pulling numbers out of QuickBooks or your accounting system, building the month-end report, and flagging entries that break your rules before close. Wex Advisory builds that kind of system, for example month-end financial packets per location for a five-location coworking operator and a QuickBooks finance tab for a wholesale brand. Custom builds get one fixed quote after a free audit, from $3,000.",
  },
  {
    q: "Who can look at how my small business runs and tell me where AI would save time?",
    a: "The free Wex Advisory AI audit does this. You send your website and a few details and get a report that scores your business on five areas of AI readiness and ranks the tasks worth automating by estimated yearly savings, with the math behind each one. It costs nothing and you can act on it yourself. Start at wexadvisory.com/audit.",
  },
  {
    q: "Who can build AI automations for my Shopify store's back-office work?",
    a: "Wex Advisory builds back-office automation for Shopify brands: a daily Shopify sync for inventory and orders, a dashboard that puts wholesale accounts, leads and orders in one place, and follow-up emails drafted for a person to approve before they send. That is the system running at RECO, a wholesale and Shopify brand. Products like the ops dashboard run free for 30 days on your real data, then start at $1,500.",
  },
];

export const FAQS = [
  // Workflow Automation
  {
    q: "What kinds of tasks can you automate?",
    a: "The common ones are: follow-ups on accounts, clients and leads, order and inventory alerts, weekly sales and margin reports from the tools you already use, month-end finance packets, and inbox triage that turns emails into tracked tasks. If something is repetitive and rule-based, it's usually automatable.",
  },
  {
    q: "Do I need any technical knowledge to use what you build?",
    a: "No. Everything I deliver is built for normal people to run day-to-day. I write plain-language documentation and do a live walkthrough with you before handoff. You won't need a developer.",
  },
  {
    q: "How does pricing work for automation projects?",
    a: "Products like the ops dashboard and the daily priorities email run free for 30 days on your real data. Setup starts at $1,500 (half at signing, half at go-live). The monthly fee covers upkeep and changes and is set for your business, based on how many systems it connects and how often it changes; it is in writing on day one, with the day-30 date. Extra hours are $200. The minimum is 3 months, then month to month. Custom work gets one fixed price, quoted after the free AI audit and before work starts, from $3,000: half to start, half at go-live. If the price doesn't make sense for your budget, you're under no obligation.",
  },
  {
    q: "How long does a typical automation project take?",
    a: "It varies by scope. Simple automations (a single workflow or integration) typically take 1–2 weeks from kickoff to handoff. More complex projects with multiple systems can take 3–4 weeks. The timeline comes in writing with the price.",
  },
  {
    // Same five promises as ai-audit lib/proposal/terms.ts BEFORE_GO_LIVE and
    // aios context/wex-delivery-standard.md (2026-12-06). Change all three together.
    q: "What if the AI makes a mistake?",
    a: "Nothing goes live until it has been tested. Before launch, I check the build against real past examples from your business, then it runs alongside your team for about a week so you can compare its work with theirs. Anything that moves money, messages a customer or can't be undone waits for someone on your team to approve it. Every AI account it uses has a hard monthly spending cap, and it keeps a log of what it did and why, so any mistake can be traced and fixed.",
  },
  // General
  {
    q: "Is my information kept confidential?",
    a: "Yes. Your company name, industry, and any details you share are used solely to produce your deliverable. I don't share client information with third parties.",
  },
];
