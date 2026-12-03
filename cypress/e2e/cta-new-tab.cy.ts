/**
 * Every CTA that leaves this page opens in a new tab, with a safe `rel`.
 *
 * WHY. All of them hand off to app.sprinthelm.com — signup, sign-in, the trial
 * buttons, the anonymous portfolio demo. Replacing the tab a visitor is
 * reading with a signup form loses their place on a page that is still making
 * the argument.
 *
 * WHY THE rel MATTERS. `target="_blank"` without `noopener` hands the opened
 * page a live `window.opener` pointing back here, which is reverse tabnabbing:
 * the opened page can navigate its opener somewhere else. Browsers now imply
 * noopener for `_blank`, but older ones do not and the explicit form is what
 * makes the intent reviewable.
 *
 * Read from the sitemap so a new page cannot ship a CTA that swallows the tab.
 */

import { sitemapPaths } from "../support/routes";

/** Links that leave the marketing page: the app, or the standalone demo. */
const LEAVES_PAGE = /^https:\/\/app\.sprinthelm\.com|^\/demo$/;

describe("outbound CTAs open in a new tab", () => {
  it("every app-bound and /demo link across the site carries target and rel", () => {
    const offenders: string[] = [];

    sitemapPaths().each((route: string) => {
      cy.visit(route);
      cy.get("a[href]").then(($as) => {
        for (const a of [...$as]) {
          const href = a.getAttribute("href") || "";
          if (!LEAVES_PAGE.test(href)) continue;
          const target = a.getAttribute("target");
          const rel = a.getAttribute("rel") || "";
          const label = (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 40);
          if (target !== "_blank") {
            offenders.push(`${route} :: "${label}" → ${href} has no target=_blank`);
          } else if (!rel.includes("noopener")) {
            offenders.push(`${route} :: "${label}" → ${href} missing rel=noopener`);
          }
        }
      });
    });

    cy.then(() => {
      expect(offenders, "CTAs that swallow the tab:\n" + offenders.join("\n")).to.deep.equal([]);
    });
  });

  it("the named CTAs specifically", () => {
    // The ones the founder listed, asserted by label so a rename that drops
    // the attributes is caught by name rather than by count.
    cy.visit("/");
    const NAMED = [
      "Start for free",
      "Sign in",
      "Forecast your product roadmap free",
      "Start free, no card",
      "Start 7-day Pro trial",
      "Start 7-day Team trial",
    ];
    for (const label of NAMED) {
      cy.contains("a", label).should("have.attr", "target", "_blank");
      cy.contains("a", label).should("have.attr", "rel").and("include", "noopener");
    }
  });

  it("in-page anchors and internal pages still open in the same tab", () => {
    // A new tab for "Pricing" or "Roadmap" would be hostile, not helpful.
    cy.visit("/");
    cy.get('a[href^="/#"], a[href="/roadmap"], a[href="/blog"]').each(($a) => {
      expect($a.attr("target"), `${$a.attr("href")} must stay in-tab`).to.not.eq("_blank");
    });
  });
});

describe("the homepage title targets a query, and the H1 stays the hook", () => {
  beforeEach(() => cy.visit("/"));

  it("the title leads with the search phrase and keeps the brand phrase intact", () => {
    cy.title().should("eq", "Roadmap Forecasting | Delivery & Portfolio Intelligence");
  });

  it("keeps the canonical category phrase contiguous", () => {
    // entry-paths.cy.ts and no-historical-learning.cy.ts both assert this
    // phrase appears in the title verbatim. The first draft of this change
    // reshuffled it to "Delivery Forecasting & Portfolio Intelligence" and
    // broke both — the phrase is a tested positioning decision, not copy.
    cy.title().should("contain", "Delivery & Portfolio Intelligence");
  });

  it("the title fits inside Google's truncation window", () => {
    // ~60 characters is where the desktop SERP cuts. A title that truncates
    // loses the brand, which is the half that is not doing the ranking.
    cy.title().should((t) => {
      expect(t.length, `title is ${t.length} chars`).to.be.at.most(60);
    });
  });

  it("the H1 is still the hook, not the keyword string", () => {
    cy.get("#hero h1").should("contain.text", "Can your team deliver the product roadmap?");
  });
});
