import type { ImageResponse } from "next/og";
import { renderOgCard, OG_SIZE } from "@/lib/seo/og-card";

// Next requires `runtime` and `contentType` to be literal static strings in a
// route segment, so they cannot be re-exported from the shared module — only
// the card's layout is shared, via renderOgCard.
export const runtime = "nodejs";
export const alt = "SprintHelm security overview";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function OpengraphImage(): Promise<ImageResponse> {
  return renderOgCard({
    headline: "TLS 1.3 in transit, AES-256 at rest, and a plain answer on SOC 2: not yet.",
    kicker: "Security · sprinthelm.com/security",
  });
}
