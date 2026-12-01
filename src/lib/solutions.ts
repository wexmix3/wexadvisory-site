// The /solutions topics and the plan's prices, shared by the page, the topic
// select on its form and /api/contact (which whitelists these ids; anything
// else is ignored). Added 2026-11-02 with the solutions + pricing change.
//
// Prices: source of truth is the canonical pricing copy in the aios worksheet
// state/worksheets/solutions-pricing-2026-11-02.md and ai-audit
// lib/proposal/terms.ts. Change them there and here together. Never write
// "retainer", "fixed fee", "billed hourly" or "as needed" in copy.
//
// Two ways to buy, each with a published starting price (Max, 2026-11-29,
// refined 2026-12-01). Products (ops dashboard, daily priorities email, Team
// answers) run free for TRIAL_DAYS, then setup from PRODUCT_FROM_USD. Custom
// builds (month-end close, search visibility, firm builds, anything else) get
// one fixed quote after the free audit, from CUSTOM_BUILD_FROM_USD, half to
// start and half at go-live, no free trial. The monthly fee is never
// published: it is set per client and in writing before they commit.
export const PRODUCT_FROM_USD = 1500;
export const CUSTOM_BUILD_FROM_USD = 3000;
export const EXTRA_HOUR_USD = 200;
export const TRAINING_HOUR_USD = 200;
// The half-day team session on /ai-training-for-small-businesses (2026-11-04):
// the default way to buy training, still priced at the hourly rate.
export const TEAM_SESSION_HOURS = 4;
export const TEAM_SESSION_USD = TRAINING_HOUR_USD * TEAM_SESSION_HOURS;
export const TRIAL_DAYS = 30;
export const MIN_TERM_MONTHS = 3;

const usd0 = (n: number) => `$${n.toLocaleString("en-US")}`;

// One line for the product solutions, one for custom builds; the free check says "Free".
export const PLAN_PRICE_LINE = `Free ${TRIAL_DAYS} days, then from ${usd0(PRODUCT_FROM_USD)} + monthly`;
export const CUSTOM_PRICE_LINE = `Fixed quote, from ${usd0(CUSTOM_BUILD_FROM_USD)}`;
// What sets the monthly fee, in one sentence. Used wherever the fee is mentioned.
export const MONTHLY_TERMS = "The monthly fee covers upkeep and changes. It is set for your business, based on how many systems the work connects, how often it runs and how much you expect to change, and it is in writing before you commit.";
// The custom-build terms in full, for pages that spell them out.
export const CUSTOM_TERMS = `One fixed price, quoted after the free AI audit and before work starts, from ${usd0(CUSTOM_BUILD_FROM_USD)}. Half to start, half at go-live. Upkeep after launch is quoted with the build. Never billed hour by hour.`;

export const SOLUTION_TOPICS = [
  { id: "daily-priorities", label: "Your day's priorities" },
  { id: "numbers", label: "All your numbers in one place" },
  { id: "close-the-month", label: "Close the month" },
  { id: "found", label: "Get found on Google and in AI answers" },
  { id: "lost-money", label: "Find the money you're losing" },
  { id: "team-answers", label: "Team answers" },
  { id: "something-else", label: "Something else" },
] as const;

export type SolutionTopic = (typeof SOLUTION_TOPICS)[number]["id"];

export function topicLabel(id: unknown): string | null {
  return SOLUTION_TOPICS.find((t) => t.id === id)?.label ?? null;
}
