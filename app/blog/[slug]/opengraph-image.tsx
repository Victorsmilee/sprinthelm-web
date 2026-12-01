import type { ImageResponse } from "next/og";
import { renderOgCard, OG_SIZE } from "@/lib/seo/og-card";
import { postBySlug, postSlugs } from "@/lib/blog-content";

// Next requires these to be literal static strings in a route segment, so they
// cannot be re-exported from the shared module.
export const runtime = "nodejs";
export const alt = "SprintHelm blog post";
export const size = OG_SIZE;
export const contentType = "image/png";

/** One card per post, baked at build time alongside the pages. */
export function generateStaticParams(): Array<{ slug: string }> {
  return postSlugs().map((slug) => ({ slug }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<ImageResponse> {
  const { slug } = await params;
  const post = postBySlug(slug);

  return renderOgCard({
    // The post's own title, so a shared link shows what it is rather than the
    // generic blog card. Falls back to the section card for an unknown slug,
    // which cannot happen via a page (dynamicParams is false) but can be
    // requested directly.
    headline: post?.title ?? "Thinking on sprint planning and delivery forecasting.",
    kicker: post ? `${post.category} · ${post.date}` : "Blog · sprinthelm.com/blog",
  });
}
