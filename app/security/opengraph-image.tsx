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
  // EU residency is on this card. It was deliberately left off while the
  // simulation engine's region was unestablished, because this image gets
  // reposted without the page around it and an unevidenced residency claim is
  // the last thing to print on one. Railway is confirmed EU West (Amsterdam),
  // single replica, so the claim holds for processing as well as storage, and
  // matches what /security and the DPA now say.
  return renderOgCard({
    headline: "Your roadmap stays in the EU. TLS 1.3, AES-256 at rest, and no SOC 2 yet.",
    kicker: "Security · sprinthelm.com/security",
  });
}
