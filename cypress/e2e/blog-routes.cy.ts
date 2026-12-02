/**
 * Every post must have a URL of its own.
 *
 * THE BUG. Posts lived in a "use client" page and opened in a modal, so each
 * one was:
 *   - unlinkable: there was no URL for "the Monte Carlo post", so it could not
 *     be shared, cited or sent to a customer
 *   - unindexable: a crawler saw ONE page, /blog, whose body was seven teaser
 *     cards; the post bodies were in the JS bundle, not in any document
 *   - un-metadata-able: no per-post title, description, canonical or OG card
 *
 * Meanwhile the site had invested in structured data, canonicals and per-page
 * OG images (#73, #89) and declared /blog in the sitemap — so the one surface
 * built to attract search traffic was the one with nothing indexable behind it.
 */

/** Slugs are PERMANENT URLs. A change here is a broken inbound link. */
const SLUGS = [
  "does-sprinthelm-replace-jira",
  "what-is-the-pressure-index",
  "burndown-charts-vs-monte-carlo-simulation",
  "we-audited-our-own-marketing-site",
  "why-45-percent-of-launches-miss-their-date",
  "monte-carlo-in-plain-english",
  "the-stakeholder-briefing-problem",
  "estimation-risk-hiding-in-your-backlog",
  "how-to-run-a-what-if-analysis",
  "pressure-index-one-sprint-health-signal",
];

describe("the index links to real pages, not a modal", () => {
  beforeEach(() => cy.visit("/blog"));

  it("renders a card per post, each an anchor to its own route", () => {
    cy.get('a[href^="/blog/"]').should("have.length.at.least", SLUGS.length);
  });

  it("opens a post by navigation, not by dialog", () => {
    cy.contains("a", "We audited our own marketing site").click();
    cy.url().should("include", "/blog/we-audited-our-own-marketing-site");
    // The modal is gone; a post is a page.
    cy.get("dialog[open]").should("not.exist");
  });
});

describe("each post is a real, self-describing page", () => {
  for (const slug of SLUGS) {
    it(`/blog/${slug} renders with its own title and canonical`, () => {
      cy.visit(`/blog/${slug}`);
      cy.get("h1").should("not.be.empty");
      // The body must be in the document, which is the whole point.
      cy.get("article").should("exist");
      cy.get('link[rel="canonical"]')
        .should("have.attr", "href")
        .and("include", `/blog/${slug}`);
      cy.title().should("include", "SprintHelm");
    });
  }

  it("carries Article structured data with a publish date", () => {
    cy.visit(`/blog/${SLUGS[0]}`);
    cy.get('script[type="application/ld+json"]').then(($scripts) => {
      const blocks = [...$scripts].map((s) => JSON.parse(s.textContent || "{}"));
      const article = blocks.find((b) => b["@type"] === "Article");
      expect(article, "an Article block").to.exist;
      expect(article.headline).to.be.a("string").and.not.be.empty;
      // Posts carry a month, so the first of that month is used rather than a
      // fabricated day. A wrong date in structured data gets displayed.
      expect(article.datePublished).to.match(/^\d{4}-\d{2}-01$/);
      expect(article.mainEntityOfPage).to.include(`/blog/${SLUGS[0]}`);
    });
  });

  it("offers its own share card rather than the generic blog one", () => {
    cy.request(`/blog/${SLUGS[0]}/opengraph-image`).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.headers["content-type"]).to.include("image/png");
    });
  });

  it("links back to the index and on to other posts", () => {
    cy.visit(`/blog/${SLUGS[0]}`);
    cy.contains("a", "All posts").should("have.attr", "href", "/blog");
    cy.get('nav[aria-label="More posts"] a[href^="/blog/"]').should(
      "have.length.at.least",
      1,
    );
  });
});

describe("unknown slugs 404 rather than rendering an empty shell", () => {
  it("a made-up slug is a 404", () => {
    // dynamicParams is false, so anything outside generateStaticParams must
    // 404. Rendering a shell would get indexed as a soft 404.
    cy.request({ url: "/blog/no-such-post", failOnStatusCode: false })
      .its("status")
      .should("eq", 404);
  });
});

describe("the sitemap lists every post", () => {
  it("one entry per slug, so a crawler finds all seven", () => {
    cy.request("/sitemap.xml").its("body").should((body: string) => {
      for (const slug of SLUGS) {
        expect(body, `sitemap must list ${slug}`).to.contain(`/blog/${slug}`);
      }
    });
  });
});
