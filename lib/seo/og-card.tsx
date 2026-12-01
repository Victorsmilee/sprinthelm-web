import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Shared renderer for every Open Graph / Twitter share card on the site.
 *
 * WHY THIS EXISTS. There was one card, at app/opengraph-image.tsx, and every
 * page shared it. Sharing the founder story, the roadmap or the security page
 * all produced the same "Your sprint plan looks fine" headline, so the preview
 * never matched the link, which is the one job a share card has. Per-page cards
 * fix that, but copy-pasting a 60-line generator per route would guarantee they
 * drift apart the first time the brand changes. So the layout lives here once
 * and each route supplies only its own words.
 *
 * Rendered to PNG at request time by next/og, so the card always carries the
 * current branding with no static asset to regenerate. Node runtime, because we
 * read the logo SVG off disk and inline it as a data URI.
 */

export const OG_SIZE = { width: 1200, height: 630 } as const;

// Note: `runtime` and `contentType` are NOT exported from here. Next requires
// those to be literal static strings in each route segment and rejects a
// re-exported const, so every card declares them inline. Only the layout is
// shared.

/** Inlines the brand SVG so next/og does not need a network fetch. */
function logoDataUri(): string {
  const svg = readFileSync(join(process.cwd(), "public", "logo-sprinthelm.svg"), "utf8");
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export interface OgCardProps {
  /**
   * The line that does the work. Keep it under about 90 characters: beyond
   * that it wraps to four lines at 46px and collides with the kicker, and
   * next/og will not warn you, it will just render it overlapping.
   */
  headline: string;
  /** Small line beneath. Defaults to the brand descriptor plus the domain. */
  kicker?: string;
}

const DEFAULT_KICKER = "Delivery decision intelligence · sprinthelm.com";

export function renderOgCard({ headline, kicker }: OgCardProps): ImageResponse {
  const logo = logoDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 96px",
          background:
            "radial-gradient(circle at 82% 0%, #312e81 0%, #14161f 52%, #0f1117 100%)",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={132} height={132} alt="" />
          <div style={{ display: "flex", fontSize: 88, fontWeight: 800, letterSpacing: "-2px" }}>
            <span style={{ color: "#f2f3f7" }}>Sprint</span>
            <span style={{ color: "#f59e0b" }}>Helm</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 48,
            fontSize: 46,
            lineHeight: 1.25,
            fontWeight: 700,
            color: "#e6e8ef",
            maxWidth: 900,
          }}
        >
          {headline}
        </div>

        <div style={{ display: "flex", marginTop: 28, fontSize: 30, color: "#8b8fa3" }}>
          {kicker ?? DEFAULT_KICKER}
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
