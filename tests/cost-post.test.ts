// Price checks for the AI automation cost post
// (content/blog/how-much-does-ai-automation-setup-cost.md). The post is
// Markdown, so it cannot import the plan's prices; it writes them as literals.
// These tests fail the build if those literals drift from src/lib/solutions.ts,
// or if the post picks up a banned phrase or an em dash.
// Run: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import matter from "gray-matter";
import {
  CUSTOM_BUILD_FROM_USD,
  MIN_TERM_MONTHS,
  PRODUCT_FROM_USD,
  TRIAL_DAYS,
} from "../src/lib/solutions";

const FILE = "content/blog/how-much-does-ai-automation-setup-cost.md";
const raw = readFileSync(FILE, "utf8");
const { data, content } = matter(raw, {});
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const PLAN = new Set([PRODUCT_FROM_USD, CUSTOM_BUILD_FROM_USD].map(usd));
const amounts = (s: string) => s.match(/\$\d{1,3}(?:,\d{3})*/g) ?? [];

// The section that states my own prices: from its heading to the next "## ".
const HEADING = "## How much does AI automation cost?";
const start = content.indexOf(HEADING);
const priceSection = content.slice(start, content.indexOf("\n## ", start + HEADING.length));

test("title and description carry the product floor", () => {
  assert.ok(String(data.title).includes(usd(PRODUCT_FROM_USD)), `title: ${data.title}`);
  assert.ok(String(data.description).includes(usd(PRODUCT_FROM_USD)), "description: product floor");
  assert.ok(String(data.description).includes(usd(CUSTOM_BUILD_FROM_USD)), "description: custom floor");
});

test("answer states both floors and the trial, in 40 to 60 words", () => {
  const answer = String(data.answer);
  assert.ok(answer.includes(`from ${usd(PRODUCT_FROM_USD)}`), "answer: product floor");
  assert.ok(answer.includes(`from ${usd(CUSTOM_BUILD_FROM_USD)}`), "answer: custom floor");
  assert.ok(answer.includes(`free ${TRIAL_DAYS}-day trial`), "answer: trial length");
  const words = answer.split(/\s+/).filter(Boolean).length;
  assert.ok(words >= 40 && words <= 60, `answer is ${words} words`);
});

test("price section matches the plan", () => {
  assert.ok(start >= 0, `missing "${HEADING}"`);
  for (const m of amounts(priceSection)) assert.ok(PLAN.has(m), `amount ${m} is not a plan price`);
  assert.ok(priceSection.includes(usd(PRODUCT_FROM_USD)), "price section: product floor");
  assert.ok(priceSection.includes(usd(CUSTOM_BUILD_FROM_USD)), "price section: custom floor");
  assert.ok(priceSection.includes(`${TRIAL_DAYS} days`), "price section: trial length");
  assert.ok(priceSection.includes(`${MIN_TERM_MONTHS}-month minimum`), "price section: minimum term");
  assert.ok(priceSection.includes("/solutions#pricing"), "price section links the pricing page");
});

test("FAQ prices match the plan", () => {
  const faqText = (data.faqs as { q: string; a: string }[]).map((f) => `${f.q} ${f.a}`).join("\n");
  for (const m of amounts(faqText)) assert.ok(PLAN.has(m), `amount ${m} in FAQ is not a plan price`);
  for (const [, n] of faqText.matchAll(/(\d+) days/g)) assert.equal(Number(n), TRIAL_DAYS, "FAQ trial length");
});

test("every trial length in the post matches the plan", () => {
  // Any sentence that mentions a trial or something free: its day counts are the trial.
  const sentences = raw.split(/[.\n]/).filter((s) => /\b(trial|free)\b/i.test(s));
  let seen = 0;
  for (const s of sentences) {
    for (const [, n] of s.matchAll(/(\d+)[- ]days?\b/gi)) {
      assert.equal(Number(n), TRIAL_DAYS, `trial length in: ${s.trim()}`);
      seen++;
    }
  }
  assert.ok(seen >= 3, `expected the trial length in answer, price section and FAQ (found ${seen})`);
});

test("no banned phrases, no em dashes, no client names", () => {
  const lower = raw.toLowerCase();
  for (const b of ["retainer", "fixed fee", "fixed-fee", "billed hourly", "as needed", "no hourly rates"]) {
    assert.ok(!lower.includes(b), `banned phrase "${b}"`);
  }
  assert.ok(!raw.includes("—"), "em dash in the post");
  for (const name of ["25N", "RECO"]) assert.ok(!new RegExp(`\\b${name}\\b`).test(raw), `client name ${name}`);
});
