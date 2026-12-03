/**
 * The blog index.
 *
 * This was a "use client" page holding seven posts in a module array and
 * opening them in a modal. That made every post unlinkable, unindexable and
 * impossible to give its own title, description or share card — see the header
 * of lib/blog-content.ts for the full account.
 *
 * It is now a server component whose cards are ordinary links to /blog/[slug].
 * No client state, no modal, nothing to hydrate: the index is static HTML and
 * so is every post.
 */

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { allPosts, CATEGORY_COLORS } from "@/lib/blog-content";

export const metadata = {
  title: "Blog, SprintHelm",
  description:
    "Thinking on sprint planning, delivery forecasting, and the information problems that cost engineering teams the most.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage(): React.JSX.Element {
  const posts = allPosts();

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-bg-primary">
        {/* Hero */}
        <section className="pt-32 pb-20 px-6 text-center border-b border-border-subtle">
          <div className="mx-auto max-w-2xl">
            <h1 className="text-h1 font-bold text-text-primary mb-4 leading-tight">Blog</h1>
            <p className="text-lg text-text-secondary">
              Thinking on sprint planning, delivery forecasting, and the information problems that cost engineering teams the most.
            </p>
          </div>
        </section>

        {/* Posts */}
        <section className="py-20 px-6">
          <div className="mx-auto max-w-content grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="w-full text-left block p-8 rounded-xl bg-bg-surface border border-border-subtle hover:border-border-active hover:-translate-y-0.5 transition-all duration-200 group cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className={`text-label font-semibold px-2.5 py-0.5 rounded border ${CATEGORY_COLORS[post.category]}`}>
                    {post.category}
                  </span>
                  <span className="text-caption text-text-disabled">{post.date}</span>
                  <span className="text-caption text-text-disabled ml-auto">{post.readTime}</span>
                </div>
                <h2 className="text-lg font-bold text-text-primary mb-3 group-hover:text-accent-fg transition-colors duration-200 text-balance">
                  {post.title}
                </h2>
                <p className="text-sm text-text-secondary leading-relaxed mb-4">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-fg opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  Read post <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <section className="pb-20 px-6 border-t border-border-subtle pt-16 text-center">
          <div className="mx-auto max-w-xl">
            <h2 className="text-h3 font-bold text-text-primary mb-3">New posts in your inbox</h2>
            {/*
              Was "We publish roughly twice a month." The newest post before
              December 2026 was dated March 2026 — nine months earlier — so the
              cadence claim was the single most visibly false sentence on the
              site: anyone could check it against the dates directly above.
              No schedule is honest; a schedule we do not keep is not.
            */}
            <p className="text-sm text-text-secondary mb-6">
              No fixed schedule. We write when we have something worth reading, and
              you will get an email when we do. No newsletters about newsletters.
            </p>
            <a
              href="mailto:hello@sprinthelm.com?subject=Blog updates"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-colors duration-200"
            >
              Subscribe via email
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
