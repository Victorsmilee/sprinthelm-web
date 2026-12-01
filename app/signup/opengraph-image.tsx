import type { ImageResponse } from "next/og";
import { renderOgCard, OG_SIZE } from "@/lib/seo/og-card";

// Next requires `runtime` and `contentType` to be literal static strings in a
// route segment, so they cannot be re-exported from the shared module.
//
// This card also fixes a missing one. A layout that declares its own
// `openGraph` block REPLACES the parent's entirely, including the image Next
// injects from the root opengraph-image file. This route does that, so before
// this file it declared no og:image at all and shared links rendered with no
// card. Adding the file puts the image back into its openGraph.
export const runtime = "nodejs";
export const alt = "Sign up for SprintHelm";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function OpengraphImage(): Promise<ImageResponse> {
  return renderOgCard({
    headline: "A real forecast before the sprint begins. No setup, no Jira connection required.",
    kicker: "Get started · sprinthelm.com/signup",
  });
}
