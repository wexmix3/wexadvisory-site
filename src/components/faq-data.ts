// Homepage FAQ content. Lives outside FAQ.tsx ("use client") so the server-
// rendered homepage can build FAQPage JSON-LD from the exact Q&As the FAQ
// section renders (structured data must match visible content).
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
