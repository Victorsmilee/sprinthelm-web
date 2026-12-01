/**
 * Canonical site-level constants. One source of truth for the marketing
 * domain, brand name, operating entity and social profiles, so metadata,
 * sitemap, robots and JSON-LD can never disagree about who we are or where we
 * live.
 */

/** The marketing site origin — NOT app.sprinthelm.com (the product lives there). */
export const SITE_URL = "https://sprinthelm.com";

/**
 * The product origin. Every link that leaves this site for the app goes
 * through here.
 *
 * It was hardcoded in 21 places across 13 files, including one page that
 * declared its own private `const APP_URL` with the same value. A domain
 * change, or a staging preview, meant finding all of them; the project's own
 * standards have asked for a single constant since the repo was set up.
 */
export const APP_URL = "https://app.sprinthelm.com";

/** The app host without a scheme, for prose and for on-screen URL chrome. */
export const APP_HOST = "app.sprinthelm.com";

/**
 * Signup link for a plan. `plan` must be one the app resolves: anything other
 * than "pro" or "team" lands on Free (see app/signup/page.tsx in the product).
 */
export function appSignupUrl(plan: "free" | "pro" | "team"): string {
  return `${APP_URL}/signup?plan=${plan}`;
}

export const SITE_NAME = "SprintHelm";

/** The operating/contracting entity — matches the DPA, Privacy Policy and emails. */
export const LEGAL_ENTITY = "Eben EIO Global OÜ";

/** Public profiles, used for Organization `sameAs` (helps entity/knowledge-graph SEO). */
export const SOCIAL_LINKS = [
  "https://github.com/sprinthelm",
  "https://linkedin.com/company/sprinthelm",
  "https://twitter.com/sprinthelm",
] as const;
