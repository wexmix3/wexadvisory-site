import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import AboutFounder from "@/components/AboutFounder";
import Card from "@/components/brand/Card";
import Eyebrow from "@/components/brand/Eyebrow";
import Heading from "@/components/brand/Heading";
import PageHero from "@/components/brand/PageHero";
import RevealScope from "@/components/brand/RevealScope";
import Rail from "@/components/brand/Rail";
import Section from "@/components/brand/Section";
import { CALENDLY } from "@/components/brand/links";
import LandingClose from "@/components/landing/LandingClose";
import LandingFaq from "@/components/landing/LandingFaq";
import OfferCards from "@/components/landing/OfferCards";
import PointList from "@/components/landing/PointList";
import StepList from "@/components/landing/StepList";
import TopicRail from "@/components/landing/TopicRail";
import { inlineLink, lede } from "@/components/landing/styles";

// 2026-12-07: second sales lane (x-bookmarks B-234), commercial lenders,
// equipment finance, factoring and small-business lenders. Max has no
// finance-firm client yet, so the proof section names systems built for
// clients in other industries and says so. No prices on the page: one fixed
// price after a 30-minute call, with /solutions#pricing for how pricing works.
// The "How it goes live" steps are the five gates in aios
// context/wex-delivery-standard.md (same promises as faq-data.ts "What if the
// AI makes a mistake?"). Change them together.

const PAGE_URL = "https://www.wexadvisory.com/ai-for-commercial-lenders";

const TITLE = "AI for Commercial Lenders and Equipment Finance Firms | Wex Advisory";

const DESCRIPTION =
  "A deal desk for small finance firms: find borrowers from public signals, follow up on every open application, and turn the paperwork into a first-draft credit memo.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Wex Advisory",
    type: "website",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/api/og"],
  },
};

const SIGNS = [
  "New borrowers come from the same referral list, and nobody is watching the public filings and news that show a business is about to need money",
  "An application goes quiet for three weeks because the follow-up lived in one rep's head",
  "Underwriting spends the first days of a deal chasing bank statements and retyping numbers into a credit memo",
];

const PARTS = [
  {
    title: "Find borrowers early",
    body: "An agent watches public signals that a business may need financing: new UCC-1 filings in your states, hiring for equipment-heavy roles, expansion news, permits. Each morning your reps get a short list of businesses, with the reason each one is on it and a link to the source.",
  },
  {
    title: "Follow up without dropping deals",
    body: "Every open application is tracked from first contact to close. When one goes quiet, a follow-up is drafted for the rep. The rep approves it before anything is sent, so a 15 to 60 day cycle doesn't lose deals to silence.",
  },
  {
    title: "Paperwork to credit memo",
    body: "It asks for the documents an application needs (bank statements, tax returns, AR agings), checks what came in against what is still missing, and assembles a first-draft credit memo packet. Your underwriter reviews it and makes the call.",
  },
];

const GO_LIVE = [
  {
    title: "Tested on your own past deals",
    body: "Before launch, I run it against at least 20 of your real past deals and record how often it matches what your team actually did. Every mistake found later becomes a new test.",
  },
  {
    title: "Runs alongside your team first",
    body: "For about a week it works on live deals in draft mode while your team keeps doing the job. Nothing it produces gets used until its work matches theirs.",
  },
  {
    title: "A person approves anything that reaches a borrower",
    body: "Every email, document request or follow-up waits in a queue until a named person on your team approves it. That stays on unless you ask in writing to remove it.",
  },
  {
    title: "Hard spend caps",
    body: "Every AI account it uses has a hard monthly limit set in the provider's console, so the bill can't run away.",
  },
  {
    title: "A log of every action",
    body: "What it read, what it decided and what it did, all logged where your team can see it. That is how a mistake gets traced and fixed.",
  },
];

const PROOF = [
  {
    client: "RECO",
    text: "Priority action queue with approve-to-send Gmail replies, agents that flag threads unanswered for 3+ days, and a daily priority digest. The follow-up part of the deal desk starts from this.",
  },
  {
    client: "25N Coworking",
    text: "Financial dashboard across 5 locations, fed daily from the accounting system's own GL exports, with a rules-based check that flagged problem entries before the close and a month-end packet per location.",
  },
  {
    client: "Canon",
    text: "My private document search product. Each client's documents sit in their own isolated workspace, and answers are grounded in those documents with citations.",
  },
];

const FAQS = [
  {
    q: "What is a deal desk?",
    a: "Three parts, and you can pick any of them. One finds businesses that may need financing from public signals and gives your reps a short daily list with the reason for each. One tracks every open application and drafts follow-ups so nothing goes quiet. One chases application documents, checks what is missing and assembles a first-draft credit memo packet for your underwriter.",
  },
  {
    q: "Have you built this for a lender?",
    a: "Not yet. I'm a finance analyst by background, so I know the work, but the systems I've built so far were for clients in other industries: an approve-to-send follow-up queue for RECO, a GL dashboard and month-end packets for 25N Coworking, and cited document search in Canon, my own product. A deal desk starts from those pieces, pointed at your deals.",
  },
  {
    q: "Will it email borrowers or make credit decisions on its own?",
    a: "No. Anything that reaches a borrower waits for a person on your team to approve it. The credit memo is a first draft for your underwriter, who reviews it and makes the call.",
  },
  {
    q: "Do we have to change our CRM or loan software?",
    a: "No. It works from what you already use: your CRM or pipeline sheet, your shared inbox and the folder where applications land. It adds a daily list, a follow-up queue and a draft packet on top.",
  },
  {
    q: "How do you handle bank statements, tax returns and other borrower data?",
    a: "Your data sits in a workspace of its own, access is limited to named logins, and it is used only to run your build. Every action is logged where your team can see it, and every AI account has a hard monthly spending cap.",
  },
  {
    q: "How is it priced?",
    a: "One fixed price, agreed after a 30-minute call and before any work starts. It is never billed by the hour. The solutions page explains how pricing works.",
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
  name: "AI for Commercial Lenders and Equipment Finance Firms",
  serviceType: "AI deal desk for small commercial finance firms",
  url: PAGE_URL,
  description:
    "Borrower signals from public filings and news, follow-up tracking for open applications with rep approval, and document collection that builds a first-draft credit memo packet.",
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Commercial lenders, equipment finance, invoice factoring and small business lending firms",
  },
  provider: { "@id": "https://www.wexadvisory.com/#organization" },
  areaServed: [
    { "@type": "City", name: "New York" },
    { "@type": "Country", name: "United States" },
  ],
};

export default function AIForCommercialLendersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <RevealScope>
          <PageHero
            eyebrow="AI for Commercial Lenders"
            title="AI for commercial lenders and equipment finance firms: find borrowers sooner, drop fewer deals"
            subhead={
              <>
                <p>
                  I build a deal desk for small finance firms. It finds businesses that may need financing, keeps every
                  open application moving, and turns the paperwork into a first-draft credit memo.
                </p>
                <p>
                  It is built for commercial lenders, equipment finance companies, factoring firms and small business
                  lenders. I&apos;m a finance analyst by background, so we speak the same language.
                </p>
              </>
            }
            primary={{ href: CALENDLY, label: "Book a 30-Minute Call →", external: true }}
            secondary={{ href: "/solutions#pricing", label: "How Pricing Works" }}
          />

          {/* Signs */}
          <Section divider>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
              <div>
                <Eyebrow>Sound Familiar?</Eyebrow>
                <Heading reveal>Where small finance firms lose deals</Heading>
              </div>
              <PointList items={SIGNS} />
            </div>
          </Section>

          {/* The deal desk */}
          <Section divider>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
              <div>
                <Eyebrow>The Deal Desk</Eyebrow>
                <Heading reveal>Three parts. Pick any of them.</Heading>
              </div>
              <p className={lede}>
                Each part works on its own, and each sits on top of the tools your team already uses. Your reps and
                your underwriter stay in charge. It does the watching, the chasing and the first draft.
              </p>
            </div>
            <TopicRail label="Three deal desk parts" cols={3} items={PARTS.map((p) => ({ title: p.title, body: p.body }))} />
          </Section>

          {/* How it goes live */}
          <Section divider>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
              <div>
                <Eyebrow>How It Goes Live</Eyebrow>
                <Heading reveal>Nothing touches a borrower until it has earned it</Heading>
                <p className={`mt-6 ${lede}`}>
                  Every build I ship passes the same five checks before your team relies on it.
                </p>
              </div>
              <StepList steps={GO_LIVE} />
            </div>
          </Section>

          {/* Proof */}
          <Section tone="band">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
              <div>
                <Eyebrow>Already Built</Eyebrow>
                <Heading reveal>The same pieces, already built</Heading>
              </div>
              <p className={lede}>
                I haven&apos;t done a lender engagement yet. Each piece below was built for a client in another
                industry, and a deal desk starts from these.
              </p>
            </div>
            <Rail label="Systems already built for other clients" cols={3} className="mt-10">
              {PROOF.map((p) => (
                <Card as="li" key={p.client} className="flex h-full flex-col">
                  <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted">{p.client}</p>
                  <p className="mt-3 text-[15.5px] leading-relaxed">{p.text}</p>
                </Card>
              ))}
            </Rail>
            <p className="mt-8">
              <a href="/work" className={inlineLink}>
                Read the full RECO and 25N case studies →
              </a>
            </p>
          </Section>

          {/* How I help */}
          <Section>
            <Eyebrow>How I Help</Eyebrow>
            <Heading reveal>Start with a 30-minute call, then one fixed price</Heading>
            <OfferCards
              offers={[
                {
                  title: "30-Minute Call",
                  terms: "Free · 30 minutes",
                  body: "Walk me through how a deal moves today, from first contact to funding. We pick the part of the deal desk that would help most.",
                  href: CALENDLY,
                  cta: "Book a call →",
                },
                {
                  title: "Deal Desk Build",
                  terms: "One fixed price · Agreed after the call",
                  body: "One part or all three, scoped to your firm and priced in writing before any work starts. Never billed by the hour.",
                  href: "/solutions#pricing",
                  cta: "How pricing works →",
                },
              ]}
            />
            <p className="mt-8 text-[16px] leading-relaxed">
              Want to see the reporting side? Read about{" "}
              <a href="/automated-reporting" className={inlineLink}>
                automated reporting
              </a>
              , or how I work as an{" "}
              <a href="/ai-consulting-for-small-businesses" className={inlineLink}>
                AI consultant for small business
              </a>
              .
            </p>
          </Section>

          <LandingFaq title="Questions about AI for commercial lenders" items={FAQS} />

          <AboutFounder />
          <LandingClose
            heading="See which deals your firm is losing to silence"
            subheading="A 30-minute call. You walk me through your pipeline, and I tell you which part of the deal desk would help most."
            cta={{ href: CALENDLY, label: "Book a 30-Minute Call →", external: true }}
          />
        </RevealScope>
      </main>
      <Footer />
    </>
  );
}
