import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import AboutFounder from "@/components/AboutFounder";
import DataTable from "@/components/brand/DataTable";
import Eyebrow from "@/components/brand/Eyebrow";
import Heading from "@/components/brand/Heading";
import PageHero from "@/components/brand/PageHero";
import RevealScope from "@/components/brand/RevealScope";
import Section from "@/components/brand/Section";
import StatSheet from "@/components/brand/StatSheet";
import LandingClose from "@/components/landing/LandingClose";
import LandingFaq from "@/components/landing/LandingFaq";
import PointList from "@/components/landing/PointList";
import StepList from "@/components/landing/StepList";
import TopicRail from "@/components/landing/TopicRail";
import { inlineLink, lede } from "@/components/landing/styles";
import { CUSTOM_BUILD_FROM_USD, PRODUCT_FROM_USD, TRIAL_DAYS } from "@/lib/solutions";
import INDEX from "@/lib/manual-work-index-2026.json";

// 2026-12-16 (PAGE ONE GO, aios state/seo/page-one-plan-2026-12-16.html):
// the dedicated New York page. Page one for "ai consultant nyc", "ai
// automation agency new york" and "ai consulting new york small business" is
// mostly thin local pages, and aiconsultantnyc.com ranks #6 with no real
// links, so a real NYC page is the fastest page-one path.
//
// Rules for this page: no invented claims. Every number comes from the Manual
// Work Index JSON, src/lib/solutions.ts, or the public /work page. The index
// is a national sample of small-business websites, not an NYC survey, and the
// copy says so. Prices: starting prices only; the monthly fee is never
// published. Client names only as they already appear on /work.

const PAGE_URL = "https://www.wexadvisory.com/ai-consultant-nyc";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const PAGE_TITLE = "AI Consultant in NYC for Small Businesses | Wex Advisory";
const PAGE_DESCRIPTION = `New York AI consultant for small businesses: a free AI audit, then one fixed quote from ${usd(CUSTOM_BUILD_FROM_USD)}. Built and supported by one person in Manhattan.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "Wex Advisory",
    type: "website",
    locale: "en_US",
    images: [{ url: "/api/og", width: 1200, height: 630, alt: "AI Consultant in NYC | Wex Advisory" }],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/api/og"],
  },
};

const [first, second, third] = INDEX.tasks;

// Industries that are common in New York and large enough in the index
// (30+ businesses) to quote. Figures are the index's own, not NYC-only.
const NYC_INDUSTRIES = [
  "Law firms",
  "Property management companies",
  "Real estate agencies",
  "Financial advisors",
  "Dental offices",
  "Gyms and fitness studios",
];
const INDUSTRY_ROWS = INDEX.industries
  .filter((i) => NYC_INDUSTRIES.includes(i.industry))
  .map((i) => ({
    industry: i.industry,
    top: `${i.top[0].task} (${i.top[0].pct}%)`,
  }));

const WHO_I_HELP = [
  "Owner-led New York businesses with 1 to 30 people and no IT or operations hire",
  "Teams losing hours every week to intake, scheduling, follow-ups or month-end reports",
  "Owners who want one person to scope, build and support the work, not an agency handoff",
];

const STEPS = [
  {
    title: "Free AI audit",
    body: "Send your website and a few details. You get a report that ranks the tasks worth automating by what they cost you each year. No call needed to get it.",
  },
  {
    title: "One fixed quote",
    body: `If one item is worth building, I quote it once, in writing, before any work starts. Custom builds start at ${usd(CUSTOM_BUILD_FROM_USD)}.`,
  },
  {
    title: "Build in 1 to 4 weeks",
    body: "I build it on the tools you already pay for: email, CRM, QuickBooks, Shopify, scheduling. Nothing goes live until it has been tested on real examples from your business.",
  },
  {
    title: "Handoff and support",
    body: "A recorded walkthrough for your team and a short written guide. Upkeep after launch is a monthly fee set for your business and in writing before you commit.",
  },
];

const WHAT_GETS_BUILT = [
  {
    title: "Intake and onboarding",
    body: "New clients, tenants or patients answered, sorted and set up without retyping their details.",
  },
  {
    title: "Scheduling and booking",
    body: "Appointments and reminders handled after hours, in the calendar you already use.",
  },
  {
    title: "Follow-up",
    body: "Every lead, quote and open account gets a reply and a reminder, with a person approving anything sent.",
  },
  {
    title: "Month-end reporting",
    body: "The report you build by hand each month, built from your books and sent on schedule.",
  },
];

// Word for word, the New York buyer question SEO/AEO Watch asks ChatGPT
// every week (aios state/seo-watch/config.json). Keep the wording in sync.
const FAQS = [
  {
    q: "Who can set up AI for my small business in NYC?",
    a: `Wex Advisory, run by Max Wexley in Manhattan, sets up AI for New York small businesses with 1 to 30 people. It starts with a free AI audit that ranks the tasks worth automating by what they cost you. If one is worth building, you get one fixed quote before work starts, from ${usd(CUSTOM_BUILD_FROM_USD)} for a custom build. Products like the ops dashboard run free for ${TRIAL_DAYS} days on your real data, then start at ${usd(PRODUCT_FROM_USD)}. The same person scopes, builds and supports the work.`,
  },
  {
    q: "How much does an AI consultant cost in New York?",
    a: `Most AI consultants charge $100 to $300 an hour, or $2,500 to $10,000 for one project. Wex Advisory does not bill builds by the hour: the audit is free, custom builds get one fixed price from ${usd(CUSTOM_BUILD_FROM_USD)}, and products start at ${usd(PRODUCT_FROM_USD)} after a free ${TRIAL_DAYS}-day trial. Upkeep after launch is a monthly fee set for your business and in writing before you commit.`,
  },
  {
    q: "Is Wex Advisory an AI automation agency?",
    a: "No. It is a one-person practice. There is no account manager or junior team: the person you talk to is the person who builds and supports your system. Larger New York agencies suit companies that need a team of engineers; Wex Advisory is sized for owner-led businesses.",
  },
  {
    q: "Which New York businesses get the most from AI automation?",
    a: `Businesses where the same task is done by hand every day. In the Wex Advisory Manual Work Index, ${first.pct}% of ${INDEX.businesses} small-business websites suggested ${first.task.toLowerCase()} is still done by hand, and ${second.pct}% suggested the same for ${second.task.toLowerCase()}. Law firms, property managers, real estate agencies, financial advisors, dental offices and gyms are all common in New York and all show up in that data.`,
  },
  {
    q: "Do I need to be in New York to work with you?",
    a: "No. Wex Advisory is based in New York City and most work happens over video calls and shared documents, so businesses anywhere in the US can work with it the same way.",
  },
];

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const jsonLdService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI Consultant in NYC",
  serviceType: "AI consulting",
  url: PAGE_URL,
  description: `AI consulting and automation for New York small businesses: a free AI audit, then one fixed quote for the build, from ${usd(CUSTOM_BUILD_FROM_USD)}.`,
  provider: { "@id": "https://www.wexadvisory.com/#organization" },
  areaServed: [
    { "@type": "City", name: "New York" },
    { "@type": "State", name: "New York" },
  ],
};

export default function AIConsultantNYCPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <RevealScope>
          <PageHero
            eyebrow="AI Consulting · New York City"
            title="An AI consultant in NYC for small businesses"
            subhead={
              <p>
                Wex Advisory is an AI consulting practice in Manhattan for New York businesses with 1 to 30 people. I
                find the work your team still does by hand, build the automation on the tools you already use, and
                support it after launch. The first step, an AI audit, is free. Every build gets one fixed price in
                writing before work starts, from {usd(CUSTOM_BUILD_FROM_USD)}.
              </p>
            }
            primary={{ href: "/audit", label: "Get My Free AI Audit →" }}
          />

          {/* Who I help */}
          <Section divider>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
              <div>
                <Eyebrow>Who I Help</Eyebrow>
                <Heading reveal>Which New York businesses do I work with?</Heading>
                <p className={`mt-6 ${lede}`}>
                  Owner-led firms, offices and shops that run on email, spreadsheets and a few apps. Not enterprise
                  IT departments, and not startups looking for an engineering team.
                </p>
              </div>
              <div>
                <PointList items={WHO_I_HELP} />
                <p className="mt-8 text-[16px] leading-relaxed">
                  Looking for an AI automation agency in New York? Wex Advisory is a one-person practice instead: no
                  account manager and no junior team, so the person who scopes the work is the person who builds it
                  and answers when something needs to change.
                </p>
              </div>
            </div>
          </Section>

          {/* Manual Work Index */}
          <Section tone="band">
            <Eyebrow>What Is Still Done By Hand</Eyebrow>
            <Heading reveal>What do small businesses still do by hand?</Heading>
            <p className={`mt-6 max-w-[820px] ${lede}`}>
              The Wex Advisory{" "}
              <a href="/research/manual-work-index" className={inlineLink}>
                Manual Work Index 2026
              </a>{" "}
              read {INDEX.businesses} small-business websites and recorded the work each one most likely still does
              by hand. It is a read of public websites, not an NYC survey, but the industries below are all common
              in New York.
            </p>
            <StatSheet
              className="mt-10"
              label="Manual Work Index 2026: top three task types"
              items={[first, second, third].map((t) => ({ value: `${t.pct}%`, label: t.task }))}
            />
            <DataTable
              className="mt-10"
              caption={`What each industry most often still does by hand (Manual Work Index 2026, ${INDEX.businesses} small businesses)`}
              columns={[
                { key: "industry", label: "Industry", rowHeader: true },
                { key: "top", label: "Most common manual task" },
              ]}
              rows={INDUSTRY_ROWS}
            />
          </Section>

          {/* What gets built */}
          <Section>
            <Eyebrow>What Gets Built</Eyebrow>
            <Heading reveal>What can an AI consultant automate for a NYC small business?</Heading>
            <TopicRail
              label="What gets automated"
              cols={4}
              items={WHAT_GETS_BUILT.map((w) => ({ title: w.title, body: w.body }))}
            />
            <p className="mt-8 max-w-[820px] text-[16px] leading-relaxed">
              Real examples are on the{" "}
              <a href="/work" className={inlineLink}>
                client work page
              </a>
              : an ops dashboard with approve-to-send follow-ups for a wholesale and Shopify brand, and month-end
              financial packets for a five-location coworking operator. For industry detail, see{" "}
              <a href="/ai-automation-for-law-firms" className={inlineLink}>
                AI for law firms
              </a>
              ,{" "}
              <a href="/ai-for-property-management" className={inlineLink}>
                AI for property management
              </a>{" "}
              and{" "}
              <a href="/automated-reporting" className={inlineLink}>
                automated reporting
              </a>
              . Restaurants on the Upper West Side can start with a free{" "}
              <a href="/invoice-check?from=site" className={inlineLink}>
                supplier invoice check
              </a>
              .
            </p>
          </Section>

          {/* How it works + cost */}
          <Section divider>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
              <div>
                <Eyebrow>How It Works</Eyebrow>
                <Heading reveal>How does working with an AI consultant in New York work?</Heading>
                <p className={`mt-6 ${lede}`}>
                  Four steps, with a price in writing before anything is built. Most consultants charge $100 to $300
                  an hour; builds here are never billed by the hour.
                </p>
                <p className="mt-6 text-[16px] leading-relaxed">
                  For the full cost breakdown, see{" "}
                  <a href="/ai-consulting-for-small-businesses" className={inlineLink}>
                    what an AI consultant for small business costs
                  </a>{" "}
                  and{" "}
                  <a href="/solutions#pricing" className={inlineLink}>
                    how pricing works
                  </a>
                  .
                </p>
              </div>
              <StepList steps={STEPS} />
            </div>
          </Section>

          <LandingFaq title="Questions about hiring an AI consultant in NYC" items={FAQS} />

          <AboutFounder />
          <LandingClose
            heading="See where AI saves your business time"
            subheading="Free AI Audit. Ranked savings opportunities, no credit card, no signup."
          />
        </RevealScope>
      </main>
      <Footer />
    </>
  );
}
