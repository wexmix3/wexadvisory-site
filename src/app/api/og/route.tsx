import { ImageResponse } from "next/og";

// The Wex Advisory mark (navy cell, cream W, gold fill handle), same file as /public/wex-mark.svg.
const MARK = `data:image/svg+xml;utf8,${encodeURIComponent(`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M10 3 H50 Q57 3 57 10 V57 H10 Q3 57 3 50 V10 Q3 3 10 3 Z" fill="#0F1F3D"/><defs><clipPath id="c"><rect x="-50" y="17" width="200" height="200"/></clipPath></defs><path d="M12.6 9 L22.5 42 L30 26 L37.5 42 L47.4 9" fill="none" stroke="#FBF8F1" stroke-width="7.4" stroke-linejoin="miter" stroke-miterlimit="14" clip-path="url(#c)"/><rect x="52.5" y="52.5" width="9" height="9" fill="#C8A84B" stroke="#FBF8F1" stroke-width="2" paint-order="stroke"/></svg>`)}`;

export const runtime = "edge";

const DEFAULT_HEADLINE = "Stop running your business out of a spreadsheet.";
const DEFAULT_SUB =
  "Custom AI automation and systems work, scoped to what your team actually needs, plus a free AI Audit.";

const MAX_TITLE_LENGTH = 110;

// Optional ?title= for per-post images (blog). The value is only ever drawn as
// text, never used as markup or a URL. Control characters are dropped,
// whitespace is collapsed and the length is capped so a crafted link cannot
// overflow the card. No param (or an empty one) renders the default card.
function readTitle(request: Request): string | null {
  const raw = new URL(request.url).searchParams.get("title");
  if (!raw) return null;
  const clean = raw
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!clean) return null;
  return clean.length > MAX_TITLE_LENGTH ? `${clean.slice(0, MAX_TITLE_LENGTH - 3).trimEnd()}...` : clean;
}

// Brand fonts (2026-10-29 redesign): Inter Tight for type, JetBrains Mono for
// the small labels, the same pair the site loads. Fetched from Google Fonts as
// TrueType, subset to the characters drawn (Satori needs ttf/otf/woff). If a
// fetch fails the card still renders in the default sans: a missing font must
// never turn a share image into an error.
type OgFont = { name: string; data: ArrayBuffer; weight: 500 | 800; style: "normal" };

async function loadGoogleFont(family: string, weight: 500 | 800, text: string): Promise<OgFont | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}&text=${encodeURIComponent(text)}`;
    // force-cache keeps the Next 14 behaviour: fetch() is uncached by default
    // since Next 15, which would hit Google Fonts on every uncached render.
    const css = await (await fetch(url, { cache: "force-cache" })).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!src) return null;
    const res = await fetch(src, { cache: "force-cache" });
    if (!res.ok) return null;
    return { name: family, data: await res.arrayBuffer(), weight, style: "normal" };
  } catch {
    return null;
  }
}

// Brand tokens (src/app/globals.css :root). Gold is a small accent only.
const CANVAS = "#FBF8F1";
const INK = "#0F1F3D";
const MUTED = "#5B6474";
const GRID = "#E4DED0";

export async function GET(request: Request) {
  const title = readTitle(request);
  const headline = title ?? DEFAULT_HEADLINE;
  const sub = title ? "By Max Wexley" : DEFAULT_SUB;
  const mono = "WEX ADVISORYwexadvisory.com";

  const fonts = (
    await Promise.all([
      loadGoogleFont("Inter Tight", 800, headline),
      loadGoogleFont("Inter Tight", 500, sub),
      loadGoogleFont("JetBrains Mono", 500, mono),
    ])
  ).filter((f): f is OgFont => f !== null);
  const hasTight = fonts.some((f) => f.name === "Inter Tight");
  const hasMono = fonts.some((f) => f.name === "JetBrains Mono");
  const sans = hasTight ? "Inter Tight" : "sans-serif";
  const monoFamily = hasMono ? "JetBrains Mono" : "monospace";

  // Long post titles step down so they stay inside the card in 3 lines.
  const size = !title ? 76 : title.length > 80 ? 56 : title.length > 50 ? 64 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          backgroundColor: CANVAS,
          padding: "72px 88px 64px",
          fontFamily: sans,
          color: INK,
        }}
      >
        {/* Wordmark: mono label with the one gold accent */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "44px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={MARK} width={44} height={44} alt="" />
          <div style={{ fontFamily: monoFamily, fontSize: "20px", color: MUTED, letterSpacing: "3px", fontWeight: 500 }}>
            WEX ADVISORY
          </div>
        </div>

        {/* Headline */}
        <div
          style={{
            fontSize: `${size}px`,
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: `${-0.03 * size}px`,
            color: INK,
            maxWidth: title ? "1020px" : "900px",
            ...(title ? { wordBreak: "break-word" as const } : {}),
          }}
        >
          {headline}
        </div>

        {/* Sub */}
        <div style={{ fontSize: "26px", fontWeight: 500, color: MUTED, maxWidth: "760px", lineHeight: 1.4, marginTop: "28px" }}>
          {sub}
        </div>

        {/* Bottom row: hairline, then the domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: "auto",
            paddingTop: "24px",
            borderTop: `1px solid ${GRID}`,
          }}
        >
          <div style={{ fontFamily: monoFamily, fontSize: "20px", color: MUTED, fontWeight: 500 }}>wexadvisory.com</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      ...(fonts.length ? { fonts } : {}),
      // A card drawn with fallback fonts (a Google Fonts hiccup) must not be
      // cached as immutable; the next request retries the real fonts. The
      // immutable header is set explicitly: since Next 15 ImageResponse
      // defaults to "public, max-age=0, must-revalidate".
      headers: {
        "Cache-Control":
          fonts.length < 3 ? "no-store" : "public, immutable, no-transform, max-age=31536000",
      },
    }
  );
}
