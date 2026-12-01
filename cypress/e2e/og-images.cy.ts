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
 */

const ROUTES = [
  "/",
  "/about",
  "/ourstory",
  "/roadmap",
  "/security",
  "/docs",
  "/careers",
  "/privacy",
];

describe("every page's Open Graph card renders", () => {
  for (const route of ROUTES) {
    const url = `${route === "/" ? "" : route}/opengraph-image`;
    it(`${route} serves a real PNG`, () => {
      // encoding: "binary" gives res.body as a latin1 string, so the bytes can
      // be checked directly. Do NOT assert on content-length: next/og streams
      // the response and sends no such header, which is how the first version
      // of this test failed on all eight routes at once.
      cy.request({ url, encoding: "binary" }).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.headers["content-type"]).to.contain("image/png");

        const body = res.body as string;

        // The PNG magic number. A next/og failure can still answer 200 with an
        // error body, and a content-type header is only a claim — these eight
        // bytes are the thing that makes it actually an image.
        expect(body.charCodeAt(0), "PNG signature byte 0").to.eq(0x89);
        expect(body.slice(1, 4), "PNG signature").to.eq("PNG");

        // And that it carries a rendered card rather than a near-empty canvas.
        expect(body.length, "PNG byte length").to.be.greaterThan(10000);
      });
    });
  }
});

/*
 * Deliberately NOT tested here: that each card's headline differs from the
 * homepage's. The headline is baked into a PNG, so asserting it would mean
 * OCR or hashing the bytes, and a hash breaks on every harmless brand tweak —
 * a test that cries wolf gets deleted, and then nothing is covered. The
 * headlines are instead sourced from each page's own copy and reviewed in the
 * diff. What a test CAN hold is that the endpoint exists and returns a real
 * image, which is the failure mode that is otherwise invisible.
 */
