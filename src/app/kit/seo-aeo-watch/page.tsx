import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Heading from "@/components/brand/Heading";
import styles from "../../blog/[slug]/article.module.css";

// SEO/AEO Watch Setup Kit (2026-12-12): the VIP bonus for the Agent Stack
// guide. Unlisted on purpose: noindex, not in SITE_PAGES or the nav. Only
// people with the link from the guide land here. Body is content/kit/*.md,
// read at build time so the zip and the page stay one source.
const SITE_URL = "https://www.wexadvisory.com";
const PATH = "/kit/seo-aeo-watch";
const REPO = "https://github.com/wexmix3/seo-aeo-watch";
const TITLE = "SEO/AEO Watch Setup Kit";
const DESCRIPTION =
  "Set up a weekly report on where your business shows up in Google, AI Overviews and ChatGPT: keyword picks, the Search Console key, troubleshooting.";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: `${TITLE} | Wex Advisory`,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  robots: { index: false, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    siteName: "Wex Advisory",
    type: "article",
    images: [{ url: `/api/og?title=${encodeURIComponent(TITLE)}`, width: 1200, height: 630, alt: TITLE }],
  },
};

const isExternal = (href?: string) => !!href && /^https?:\/\//.test(href) && !href.startsWith(SITE_URL);

// Same look as the newsletter issue page: section banners, tinted callouts,
// scrollable tables.
const markdownComponents: Components = {
  h1: ({ node: _node, ...props }) => <h2 {...props} />,
  h2: ({ node: _node, children, ...props }) => (
    <h2
      {...props}
      className="not-prose !mb-5 !mt-12 rounded-[4px] border-l-[6px] border-gold bg-ink px-4 py-3 text-[19px] font-extrabold tracking-[-0.01em] !text-white"
    >
      {children}
    </h2>
  ),
  blockquote: ({ node: _node, children }) => (
    <div className="my-5 rounded-[4px] border-l-4 border-gold bg-band px-4 pb-1 pt-4 [&_p]:!my-0 [&_p]:!mb-3">{children}</div>
  ),
  a: ({ node: _node, href, ...props }) => (
    <a href={href} {...(isExternal(href) ? { rel: "noopener", target: "_blank" } : {})} {...props} />
  ),
  table: ({ node: _node, ...props }) => (
    <div className="my-8 overflow-x-auto rounded-[12px] border border-ink/10 bg-paper" tabIndex={0} role="region" aria-label="Table">
      <table {...props} />
    </div>
  ),
};

const DOWNLOADS = [
  { href: "/kit/seo-aeo-watch-setup-kit.zip", label: "Whole kit (.zip)", note: "This guide plus the worksheet" },
  { href: "/kit/seo-aeo-watch-keyword-worksheet.csv", label: "Keyword worksheet (.csv)", note: "Opens in Excel or Google Sheets" },
  { href: REPO, label: "The code on GitHub", note: "Free, MIT license" },
];

function DownloadRow() {
  return (
    <ul className="grid gap-3 sm:grid-cols-3">
      {DOWNLOADS.map((d) => (
        <li key={d.href}>
          <a
            href={d.href}
            {...(isExternal(d.href) ? { rel: "noopener", target: "_blank" } : { download: true })}
            className="block h-full rounded-[8px] border border-ink/15 bg-paper px-4 py-3 transition-colors hover:border-ink"
          >
            <span className="block text-[15px] font-bold text-ink">{d.label}</span>
            <span className="mt-1 block text-[13px] text-muted">{d.note}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function KitPage() {
  const body = fs.readFileSync(path.join(process.cwd(), "content", "kit", "seo-aeo-watch.md"), "utf8");
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <article className="bg-canvas px-4 pb-16 pt-12 sm:px-8">
          <div className="mx-auto max-w-[680px]">
            <header>
              <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">Setup kit · Wex Advisory</p>
              <Heading as="h1" size="h2">
                {TITLE}
              </Heading>
              <p className="mt-5 text-[17px] leading-relaxed text-ink/80">
                A weekly email on where your business shows up in Google, Google&apos;s AI Overviews and ChatGPT, for about 3 cents a
                week.
              </p>
              <p className="mt-6 font-mono text-[12.5px] text-muted">
                By <span className="text-ink">Max Wexley</span>
              </p>
            </header>
            <div className="mt-10">
              <DownloadRow />
            </div>
            <div className={`prose md:prose-lg max-w-none mt-10 [&_pre]:whitespace-pre-wrap [&_pre]:break-words ${styles.article}`}>
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {body}
              </ReactMarkdown>
            </div>
            <div className="mt-12 border-t border-grid pt-8">
              <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">Downloads</p>
              <DownloadRow />
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
