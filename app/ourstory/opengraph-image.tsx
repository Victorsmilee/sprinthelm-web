import type { ImageResponse } from "next/og";
import { renderOgCard, OG_SIZE } from "@/lib/seo/og-card";

// Next requires `runtime` and `contentType` to be literal static strings in a
// route segment, so they cannot be re-exported from the shared module — only
// the card's layout is shared, via renderOgCard.
export const runtime = "nodejs";
export const alt = "SprintHelm, our story";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function OpengraphImage(): Promise<ImageResponse> {
  return renderOgCard({
    headline: "We were tired of committing to plans we secretly knew wouldn’t hold.",
    kicker: "Our story · sprinthelm.com/ourstory",
  });
}
