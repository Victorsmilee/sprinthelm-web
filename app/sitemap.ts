import type { MetadataRoute } from "next";
import { SITE_URL as BASE_URL } from "@/lib/site";
import { postSlugs } from "@/lib/blog-content";

type Route = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
};

const ROUTES: Route[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/ourstory", priority: 0.7, changeFrequency: "monthly" },
  // "weekly" was a promise to crawlers that the dates on the page disproved:
  // the newest post had been nine months old. Monthly matches how this is
  // actually written.
  { path: "/blog", priority: 0.8, changeFrequency: "monthly" },
  { path: "/careers", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
  { path: "/contact/enterprise", priority: 0.6, changeFrequency: "yearly" },
  { path: "/demo", priority: 0.9, changeFrequency: "monthly" },
  // Category landing page. Commercial intent, so it ranks alongside the
  // homepage rather than below the docs.
  { path: "/delivery-portfolio-intelligence", priority: 0.9, changeFrequency: "monthly" },
  { path: "/docs", priority: 0.9, changeFrequency: "weekly" },
  // Was absent since the page shipped in June, alongside having no inbound
  // link anywhere on the site: unreachable by a visitor AND invisible to a
  // crawler, which is as close to unpublished as a live route gets. It is now
  // linked from /docs' Jira article and from /support's Integrations column.
  { path: "/help/jira-integration", priority: 0.5, changeFrequency: "monthly" },
  { path: "/dpa", priority: 0.3, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/roadmap", priority: 0.7, changeFrequency: "weekly" },
  { path: "/security", priority: 0.6, changeFrequency: "monthly" },
  // Was missing: the page returned 200 and was linked from /security, so it
  // was public but unindexed, and invisible to every spec that walks this list.
  { path: "/security/controls", priority: 0.5, changeFrequency: "monthly" },
  { path: "/signup", priority: 0.9, changeFrequency: "monthly" },
  { path: "/support", priority: 0.6, changeFrequency: "monthly" },
  { path: "/survey", priority: 0.4, changeFrequency: "monthly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

/**
 * Every blog post, as its own entry.
 *
 * Until posts had routes, /blog was a single sitemap entry whose body was
 * seven teaser cards — so a crawler was told there was one page of content
 * where there were seven articles. Derived from lib/blog-content.ts rather
 * than listed here, because a hand-maintained list is how the next post goes
 * unindexed.
 */
function postRoutes(): Route[] {
  return postSlugs().map((slug) => ({
    path: `/blog/${slug}`,
    priority: 0.6,
    // A published post does not change again. Monthly is already generous.
    changeFrequency: "monthly" as const,
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [...ROUTES, ...postRoutes()].map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
