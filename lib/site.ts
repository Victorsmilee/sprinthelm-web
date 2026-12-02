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

/**
 * Public profiles, used for Organization `sameAs` (helps entity/knowledge-graph
 * SEO) and rendered as the footer icons.
 *
 * ONLY PROFILES THAT EXIST BELONG HERE. github.com/sprinthelm and
 * twitter.com/sprinthelm were listed and are not ours. In `sameAs` that is not
 * a dead link, it is a structured-data claim: the site was formally telling
 * Google "these accounts are this organisation", which is both wrong and the
 * kind of thing that costs entity trust rather than earning it. The footer
 * icons pointed at them too, so a visitor checking us out got a 404 from the
 * one place a brand should be easiest to verify.
 *
 * Add one back only when the account exists and we control it.
 */
export const SOCIAL_LINKS = [
  { href: "https://linkedin.com/company/sprinthelm", label: "LinkedIn", icon: "linkedin" },
  { href: "https://instagram.com/sprinthelm_", label: "Instagram", icon: "instagram" },
] as const;

/** Just the URLs, for Organization `sameAs`. */
export const SOCIAL_URLS: readonly string[] = SOCIAL_LINKS.map((s) => s.href);

/**
 * Spread onto any link that LEAVES this site, so the marketing page stays open
 * behind it.
 *
 * WHY. Every CTA here hands off to app.sprinthelm.com: signup, sign-in, the
 * trial buttons, the anonymous portfolio demo. Replacing the tab a visitor is
 * reading with a signup form loses their place, and losing their place on a
 * page that is still making the argument is how a half-convinced reader leaves
 * for good. The /demo route is on this domain but is treated the same way,
 * because it is a tool someone uses alongside the pitch rather than after it.
 *
 * `rel` is not optional. `target="_blank"` without `noopener` hands the opened
 * page a live `window.opener` reference to this one, which is reverse
 * tabnabbing: the new page can navigate its opener somewhere else. Modern
 * browsers imply noopener for `_blank`, but stating it covers older ones and
 * makes the intent reviewable. `noreferrer` additionally withholds the
 * referrer header.
 *
 * ACCESSIBILITY NOTE. WCAG 2.2 SC 3.2.5 prefers that a new window be
 * announced. The usual fix is a visually hidden "(opens in a new tab)" inside
 * the link, which changes the link's accessible name and its innerText — and
 * several specs here match CTAs on their exact label text. If that warning is
 * wanted, it needs to land together with those spec updates rather than
 * silently shifting every label.
 */
export const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" } as const;
