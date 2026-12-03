/**
 * One post, at its own permanent URL.
 *
 * Statically generated for every slug in lib/blog-content.ts, with its own
 * title, description, canonical and Article structured data — none of which a
 * modal could have. An unknown slug 404s rather than rendering an empty shell,
 * so a mistyped or retired URL is honest about it.
 */

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { allPosts, postBySlug, postSlugs, CATEGORY_COLORS } from "@/lib/blog-content";

/** Every post is known at build time, so every post is a static file. */
export function generateStaticParams(): Array<{ slug: string }> {
  return postSlugs().map((slug) => ({ slug }));
}

/**
 * A slug outside generateStaticParams must 404, not be rendered on demand.
 * Posts are authored in a module, so there is no such thing as a new one at
 * runtime, and allowing dynamic params would let any URL under /blog/ render a
 * page shell that search engines would then index as a soft 404.
 */
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) return { title: "Post not found, SprintHelm" };

  return {
    title: `${post.title}, ${SITE_NAME}`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${post.slug}`,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<React.JSX.Element> {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) notFound();

  const others = allPosts().filter((p) => p.slug !== post.slug).slice(0, 3);

  /*
   * Article structured data. `datePublished` needs a date, and posts carry a
   * human month ("December 2026") rather than an ISO string — so the first of
   * that month is used, which is the honest reading of a month-precision date
   * rather than a fabricated day.
   */
  const published = monthToIso(post.date);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    ...(published ? { datePublished: published } : {}),
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-bg-primary">
        <article className="pt-32 pb-20 px-6">
          <div className="mx-auto max-w-prose">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors duration-150 mb-8"
            >
              <ArrowLeft size={14} /> All posts
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span
                className={`text-label font-semibold px-2.5 py-0.5 rounded border ${
                  CATEGORY_COLORS[post.category] ?? "text-text-secondary bg-bg-elevated border-border-subtle"
                }`}
              >
                {post.category}
              </span>
              <span className="text-caption text-text-disabled">{post.date}</span>
              <span className="text-caption text-text-disabled">{post.readTime}</span>
            </div>

            <h1 className="text-h1 font-bold text-text-primary leading-tight text-balance mb-5">
              {post.title}
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed mb-10 pb-10 border-b border-border-subtle">
              {post.excerpt}
            </p>

            {/*
              Authored HTML from lib/blog-content.ts — static strings in the
              repo, never user input, which is the condition under which this
              is safe. The same contract the doc and blog modals carried.
            */}
            <div
              className="prose prose-invert prose-sm max-w-none text-text-secondary leading-relaxed [&_h2]:text-text-primary [&_h2]:font-bold [&_h2]:text-lg [&_h2]:mt-10 [&_h2]:mb-3 [&_h3]:text-text-primary [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mb-2 [&_strong]:text-text-primary [&_strong]:font-semibold [&_a]:text-accent-fg [&_a]:underline [&_a]:underline-offset-2 [&_blockquote]:border-l-2 [&_blockquote]:border-accent/40 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-text-disabled [&_blockquote]:my-6 [&_code]:bg-bg-elevated [&_code]:text-accent-fg [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs [&_pre]:bg-bg-elevated [&_pre]:rounded-lg [&_pre]:p-4 [&_pre]:overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {others.length > 0 && (
              <nav className="mt-16 pt-10 border-t border-border-subtle" aria-label="More posts">
                <h2 className="text-sm font-semibold text-text-primary mb-5">More from the blog</h2>
                <ul className="space-y-4">
                  {others.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/blog/${p.slug}`}
                        className="group block rounded-lg border border-border-subtle bg-bg-surface p-5 hover:border-border-active transition-colors duration-150"
                      >
                        <span className="text-caption text-text-disabled">
                          {p.category} · {p.date} · {p.readTime}
                        </span>
                        <span className="mt-1 block text-base font-semibold text-text-primary group-hover:text-accent-fg transition-colors duration-150">
                          {p.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </article>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}

/**
 * "December 2026" to "2026-12-01".
 *
 * Returns null rather than guessing when the string is not a recognised
 * "Month YYYY": a wrong datePublished in structured data is worse than none,
 * because search engines will show it.
 */
function monthToIso(human: string): string | null {
  const MONTHS = [
    "january", "february", "march", "april", "may", "june",
    "july", "august", "september", "october", "november", "december",
  ];
  const match = /^([A-Za-z]+)\s+(\d{4})$/.exec(human.trim());
  if (!match) return null;
  const idx = MONTHS.indexOf(match[1].toLowerCase());
  if (idx === -1) return null;
  return `${match[2]}-${String(idx + 1).padStart(2, "0")}-01`;
}
