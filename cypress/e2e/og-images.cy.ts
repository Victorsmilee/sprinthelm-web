/**
 * Per-page Open Graph cards.
 *
 * THE BUG THIS EXISTS FOR. There was one share card for the whole site, so
 * posting the founder story, the roadmap or the security page all produced the
 * same "Your sprint plan looks fine" preview. The preview never matched the
 * link, which is the only job a share card has.
 *
 * These are checked by request rather than by reading the source, because an
 * Open Graph card can fail in a way nothing else notices: next/og renders at
 * request time, so a bad import or a missing font throws a 500 that no page
 * visit and no typecheck will ever surface. The card is only ever fetched by
 * Slack, LinkedIn and X, and they fail silently.
 *
 * Every headline is also sourced from its own page's copy, so a card cannot
 * promise something the page does not say.
 *
 * ROUTES ARE DISCOVERED, NOT LISTED. The first version of this spec carried an
 * array of eight paths, which meant a new page shipping with a broken card
 * would pass. It now walks /sitemap.xml and, for each page, reads the og:image
 * the page itself declares and fetches that. Reading the declared URL is also
 * more correct than guessing one: it is exactly what Slack, LinkedIn and X
 * fetch, and it covers a page with its own card and a page inheriting the root
 * card without naming either.
 */

import { sitemapPaths, declaredOgImagePath } from "../support/routes";


describe("every page declares a share card that renders", () => {
  it("each public page's declared og:image returns a real PNG", () => {
    const failures: string[] = [];
    let checked = 0;

    sitemapPaths().each((route: string) => {
      declaredOgImagePath(route).then((ogPath) => {
        if (!ogPath) {
          failures.push(`${route}: declares no og:image`);
          return;
        }
        // encoding: "binary" gives res.body as a latin1 string, so the bytes
        // can be checked directly. Do NOT assert on content-length: next/og
        // streams the response and sends no such header, which is how an
        // earlier version of this test failed on every route at once.
        cy.request({ url: ogPath, encoding: "binary", failOnStatusCode: false }).then((res) => {
          checked += 1;
          const body = res.body as string;
          if (res.status !== 200) {
            failures.push(`${route}: ${ogPath} -> HTTP ${res.status}`);
            return;
          }
          if (!String(res.headers["content-type"] ?? "").includes("image/png")) {
            failures.push(`${route}: ${ogPath} -> ${res.headers["content-type"]}`);
            return;
          }
          // The PNG magic number. A next/og failure can still answer 200, and
          // a content-type header is only a claim; these bytes are what makes
          // the response actually an image.
          if (body.charCodeAt(0) !== 0x89 || body.slice(1, 4) !== "PNG") {
            failures.push(`${route}: ${ogPath} -> not a PNG`);
            return;
          }
          if (body.length <= 10000) {
            failures.push(`${route}: ${ogPath} -> only ${body.length} bytes`);
          }
        });
      });
    });

    cy.then(() => {
      expect(checked, "share cards fetched").to.be.greaterThan(0);
      expect(failures, failures.join("; ")).to.deep.equal([]);
    });
  });
});

/*
 * Deliberately NOT tested here: that each card's headline differs from the
 * homepage's. The headline is baked into a PNG, so asserting it would mean
 * OCR or hashing the bytes, and a hash breaks on every harmless brand tweak —
 * a test that cries wolf gets deleted, and then nothing is covered. The
 * headlines are instead sourced from each page's own copy and reviewed in the
 * diff. What a test CAN hold is that every page declares a card and that the
 * card is a real image, which is the failure mode that is otherwise invisible.
 */
