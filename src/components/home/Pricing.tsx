import Button from "@/components/brand/Button";
import DataTable from "@/components/brand/DataTable";
import Eyebrow from "@/components/brand/Eyebrow";
import Heading from "@/components/brand/Heading";
import Section from "@/components/brand/Section";
import { CUSTOM_BUILD_FROM_USD, PRODUCT_FROM_USD, TRIAL_DAYS } from "@/lib/solutions";

// Published prices as a sheet-style table (2026-10-29 brand redesign; rows
// replaced 2026-11-02 with the plan). Source of truth: the canonical pricing
// copy in the aios worksheet state/worksheets/solutions-pricing-2026-11-02.md
// and ai-audit lib/proposal/terms.ts; the figures come from src/lib/solutions.ts.
// Never write "fixed fee", "retainer", "billed hourly" or "as needed".
// 2026-11-06 trim: the homepage shows the three numbers a buyer needs; custom
// builds, extra hours and training live on /solutions#pricing. The AI Audit
// card that sat beside the table was cut (the hero already leads with it).
// 2026-11-29 two-lane split (Max), refined 2026-12-01: both lanes show a
// starting price only; the monthly fee is set per client.
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const RATES = [
  { title: "AI audit", figure: "Free", note: "Shows what is worth building first." },
  {
    title: "Products",
    figure: `From ${usd(PRODUCT_FROM_USD)}`,
    note: `After a free ${TRIAL_DAYS}-day trial on your real data. Monthly fee set for you.`,
  },
  { title: "Custom builds", figure: `From ${usd(CUSTOM_BUILD_FROM_USD)}`, note: "One fixed quote after the audit. Monthly fee set for you." },
];

export default function Pricing() {
  return (
    <Section id="pricing" divider>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end lg:gap-14">
        <div>
          <Eyebrow>Pricing</Eyebrow>
          <Heading reveal className="max-w-[640px]">
            Two starting prices. Every number in writing first.
          </Heading>
        </div>
        <div>
          <DataTable
            caption="Prices"
            columns={[
              { key: "title", label: "What", rowHeader: true },
              { key: "figure", label: "Price", align: "right", strong: true },
              { key: "note", label: "Note" },
            ]}
            rows={RATES.map((r) => ({ ...r, figure: <span className="sm:whitespace-nowrap">{r.figure}</span> }))}
          />
          <div className="mt-4">
            <Button href="/solutions#pricing" variant="quiet">
              Full pricing and how it works →
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
