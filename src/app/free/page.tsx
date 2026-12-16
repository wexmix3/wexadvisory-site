import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Card from "@/components/brand/Card";
import PageHero from "@/components/brand/PageHero";
import Section from "@/components/brand/Section";

// Link-in-bio hub for the demo-video channel (2026-12-16). YouTube allows one
// channel link, and each Short demos a different free check, so the bio points
// here: https://www.wexadvisory.com/free?utm_source=video-yt. Every card passes
// the incoming utm_source on to its tool, where ContactForm (invoice, card fee,
// reporting) or AuditSurface (audit) carries it into the lead. Unlisted:
// noindex, not in SITE_PAGES, the sitemap or the nav.
const SITE_URL = "https://www.wexadvisory.com";
const PATH = "/free";
const TITLE = "Free checks for your business";
const DESCRIPTION =
  "Four free checks from Wex Advisory: supplier invoices, card processing fees, an AI audit, and a report you build by hand.";

export const metadata: Metadata = {
  title: `${TITLE} | Wex Advisory`,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  robots: { index: false, follow: true },
};

const CHECKS = [
  {
    href: "/invoice-check",
    h: "Supplier invoice check",
    who: "Restaurants",
    p: "Send 4 weeks of supplier invoices. Get a 2-page report on what went up and where the same item is cheaper.",
  },
  {
    href: "/card-fee-check",
    h: "Card fee check",
    who: "Storefronts",
    p: "Send one card processing statement. I tell you in plain English whether your rate is fair.",
  },
  {
    href: "/audit",
    h: "AI audit",
    who: "Service businesses",
    p: "See where your team's hours go on work software can do. PDF in minutes.",
  },
  {
    href: "/automated-reporting",
    h: "Automate one report",
    who: "Any team",
    p: "Tell me about one report your team builds by hand. I reply within 24 hours with how I'd automate it.",
  },
] as const;

// Same rule as ContactForm and /api/contact: only [a-z0-9-], 40 chars max.
function tagged(href: string, utm: string | null) {
  return utm ? `${href}?utm_source=${utm}` : href;
}

export default async function FreePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const raw = (await searchParams).utm_source;
  const value = Array.isArray(raw) ? raw[0] : raw;
  const utm = value && /^[a-z0-9-]{1,40}$/i.test(value) ? value : null;

  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero
          align="center"
          eyebrow="Free · no call needed"
          title="Pick your free check"
          subhead="Each one is the tool from the video. You keep the result either way."
        />
        <Section aria-label="Free checks">
          <ul className="grid gap-4 md:grid-cols-2">
            {CHECKS.map((c) => (
              <li key={c.href}>
                <Card href={tagged(c.href, utm)} padding="lg" className="h-full">
                  <p className="font-mono text-[12.5px] text-muted">{c.who}</p>
                  <h2 className="mt-2 text-h3 text-ink">{c.h}</h2>
                  <p className="mt-3 text-[15.5px] leading-relaxed">{c.p}</p>
                  <p className="mt-5 font-mono text-[13px] text-ink group-hover:underline">Start →</p>
                </Card>
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <Footer />
    </>
  );
}
