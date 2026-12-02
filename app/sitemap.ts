import type { MetadataRoute } from "next";
import { SITE_URL as BASE_URL } from "@/lib/site";
import { allPosts } from "@/lib/blog-content";

type Route = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  /** Omitted unless we know a real date for this URL — see sitemap() below. */
  lastModified?: Date | null;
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
  return allPosts().map((post) => ({
    path: `/blog/${post.slug}`,
    priority: 0.6,
    // A published post does not change again. Monthly is already generous.
    changeFrequency: "monthly" as const,
    // The post's OWN publication date — a real one. See the note below.
    lastModified: monthToIso(post.date),
  }));
}

/**
 * "December 2026" to a Date, or null when the string is not a recognised
 * "Month YYYY".
 *
 * Posts carry a human month, so the first of that month is the honest
 * reading. Returning null rather than guessing matters: a wrong lastmod is
 * worse than none, because Google learns to distrust the whole file.
 */
function monthToIso(human: string): Date | null {
  const MONTHS = [
    "january", "february", "march", "april", "may", "june",
    "july", "august", "september", "october", "november", "december",
  ];
  const match = /^([A-Za-z]+)\s+(\d{4})$/.exec(human.trim());
  if (!match) return null;
  const idx = MONTHS.indexOf(match[1].toLowerCase());
  if (idx === -1) return null;
  return new Date(Date.UTC(Number(match[2]), idx, 1));
}

/**
 * WHY MOST ROUTES CARRY NO `lastmod`.
 *
 * Every URL in this file used to share one timestamp: `new Date()` at build
 * time. So a deploy that changed one word of the pricing copy told Google that
 * the Terms, the DPA, every blog post and every other page had all been
 * modified at the same instant — which is obviously false, and the pattern is
 * recognisable as a build artefact.
 *
 * Google's own guidance is that it ignores `lastmod` when the value proves
 * unreliable, and an unreliable value can discredit the whole sitemap. A field
 * that is wrong on every row is worse than an absent one.
 *
 * So: blog posts carry their real publication date, because that is a date we
 * actually know. Everything else omits `lastmod` rather than inventing one.
 * Next's MetadataRoute.Sitemap leaves the element out entirely when
 * `lastModified` is undefined.
 *
 * If per-page accuracy is wanted later, the honest source is each file's last
 * commit date (`git log -1 --format=%cI -- <path>`) resolved at build time —
 * deliberately not done here, because it makes the sitemap depend on git
 * history being present in the build environment, and a shallow clone would
 * silently reintroduce the same wrong-for-everything behaviour.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [...ROUTES, ...postRoutes()].map(({ path, priority, changeFrequency, lastModified }) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency,
    priority,
    ...(lastModified ? { lastModified } : {}),
  }));
}
