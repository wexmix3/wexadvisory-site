import Button from "@/components/brand/Button";
import Eyebrow from "@/components/brand/Eyebrow";
import Heading from "@/components/brand/Heading";
import Section from "@/components/brand/Section";
import StatSheet from "@/components/brand/StatSheet";
import { PRICING } from "./content";

// Reporting is the "Close the month" solution on /solutions: a custom build
// since the 2026-11-29 two-lane split, so it shows its floor, not a plan.
// Figures come from content.ts (tested against src/lib/solutions.ts).
const TILES = [
  { figure: "Free", title: "AI audit", note: "Shows whether a report is worth automating before you spend anything." },
  { figure: `From ${PRICING.from}`, title: "The build", note: "One fixed price, quoted before work starts. Half to start, half at go-live." },
  { figure: "Quoted", title: "Upkeep", note: "Priced with the build, so you know the running cost up front." },
];

export default function ReportingPricing() {
  return (
    <Section id="pricing" divider aria-labelledby="pricing-title">
      <Eyebrow>Pricing</Eyebrow>
      <Heading id="pricing-title" reveal className="max-w-2xl">
        What automated reporting costs.
      </Heading>
      <StatSheet
        className="mt-10"
        label="Reporting build pricing"
        items={TILES.map((t) => ({
          value: t.figure,
          label: (
            <>
              <span className="mb-1 block font-sans text-[14px] font-bold text-ink">{t.title}</span>
              {t.note}
            </>
          ),
        }))}
      />
      <p className="mt-6 text-[15.5px]">{PRICING.terms}</p>
      <div className="mt-2 flex flex-wrap gap-x-6">
        <Button href="/solutions#pricing" variant="quiet">
          How pricing works →
        </Button>
        <Button href="/ai-consulting-for-small-businesses" variant="quiet">
          Compare with typical market rates →
        </Button>
      </div>
    </Section>
  );
}
