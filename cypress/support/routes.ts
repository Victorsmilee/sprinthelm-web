/**
 * Route discovery for specs that must cover "every page", not "every page
 * someone remembered to list".
 *
 * WHY THIS EXISTS. Two specs were written with a hardcoded array of routes,
 * which is the exact failure they were built to prevent: a test whose coverage
 * silently stops growing. A new page with a mislabelled CTA or a broken share
 * card would have passed, because the array never mentioned it.
 *
 * The sitemap is the right source of truth, and not by convenience. Every
 * public page has to appear in app/sitemap.ts anyway or search engines never
 * see it, so the list is already maintained for a reason nobody forgets. A
 * page missing from it is a bug in its own right, which means a route these
 * helpers skip is a route that also needs fixing.
 *
 * Paths come back relative, because the sitemap emits absolute URLs on the
 * production origin and Cypress runs against localhost.
 */

/** Every public path, read from /sitemap.xml at run time. */
export function sitemapPaths(): Cypress.Chainable<string[]> {
  return cy.request("/sitemap.xml").then((res) => {
    const locs = String(res.body).match(/<loc>([^<]+)<\/loc>/g) || [];
    const paths = locs
      .map((l) => l.replace(/<\/?loc>/g, "").trim())
      .map((url) => {
        try {
          return new URL(url).pathname;
        } catch {
          return url;
        }
      })
      .filter((p) => p.startsWith("/"));

    const unique = [...new Set(paths)];
    // A sitemap that comes back empty would turn every "for each page" test
    // into a silent no-pass, which looks identical to success in CI.
    expect(unique.length, "sitemap returned routes").to.be.greaterThan(5);
    return unique;
  });
}

/**
 * The Open Graph image URL a page actually declares, as a path on this origin.
 * This is what Slack, LinkedIn and X fetch, so it is the only URL worth
 * testing; reading it from the page also means a route with its own card and
 * a route inheriting the root one are both covered without naming either.
 */
export function declaredOgImagePath(pagePath: string): Cypress.Chainable<string | null> {
  return cy.request(pagePath).then((res) => {
    const m = String(res.body).match(
      /<meta[^>]+property="og:image"[^>]+content="([^"]+)"/i,
    );
    let out: string | null = null;
    if (m) {
      try {
        const u = new URL(m[1]);
        out = u.pathname + u.search;
      } catch {
        out = m[1];
      }
    }
    // cy.wrap keeps the return type a single Chainable<string | null>; a bare
    // return from .then() unions with the Response overload and will not type.
    return cy.wrap(out, { log: false });
  });
}
