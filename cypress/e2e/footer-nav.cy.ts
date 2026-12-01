/**
 * Footer product navigation must include the product we argue hardest for.
 *
 * THE BUG THIS EXISTS FOR. The footer's Product column listed Backlog Scoring,
 * Monte Carlo Simulation, Pressure Index, AI Executive Summary and Epic
 * Forecasting — and omitted the Portfolio Simulator, which is the Team-tier
 * flagship, has its own homepage section, and is the single capability the
 * pricing page uses to justify the Team plan. Five smaller features were
 * discoverable from every page on the site; the headline one was not.
 *
 * Every anchor here is asserted to resolve to a real section, because a footer
 * link to a missing id is a silent no-op: the page simply does not move, and
 * nothing errors.
 */

describe("footer product navigation", () => {
  beforeEach(() => cy.visit("/"));

  it("links to the Portfolio Simulator", () => {
    cy.get("footer").contains("a", "Portfolio Simulator").should("have.attr", "href", "/#portfolio");
  });

  it("links to the interactive demo page", () => {
    // Was the /#demo homepage section while the /demo route lived on an
    // unmerged branch. Now the real page.
    cy.get("footer").contains("a", "See it on sample data").should("have.attr", "href", "/demo");
  });

  it("every footer link to an internal page resolves, not just the anchors", () => {
    // The anchor test below only covers hrefs starting "/#". A footer link to
    // a route that does not exist returns a 404 on every page of the site and
    // nothing in the UI reveals it, so request each one.
    cy.get('footer a[href^="/"]:not([href^="/#"])').then(($as) => {
      const hrefs = [...new Set([...$as].map((a) => a.getAttribute("href") || ""))];
      expect(hrefs.length, "found internal footer links").to.be.greaterThan(0);
      for (const href of hrefs) {
        cy.request(href).its("status").should("eq", 200);
      }
    });
  });

  it("every footer anchor into the homepage points at a section that exists", () => {
    // A dangling #anchor does not error — the page just refuses to scroll —
    // so this is the only thing that catches a typo or a renamed section.
    cy.get('footer a[href^="/#"]').then(($as) => {
      const ids = [...new Set([...$as].map((a) => (a.getAttribute("href") || "").slice(2)))];
      expect(ids.length, "found homepage anchors in the footer").to.be.greaterThan(0);
      for (const id of ids) {
        cy.get(`#${id}`).should("exist");
      }
    });
  });

  it("does not advertise the benchmarking feature as shipped", () => {
    // G6-03 is unbuilt; the entry carries a "soon" marker and must keep it.
    //
    // Renamed 2026-12-01 from "Team Benchmarking". The same unbuilt feature
    // was called "Team Benchmarking" in the menus, "Performance Benchmarks"
    // in the features section and BOTH "AI Benchmarking" and "Team
    // Benchmarking" on the roadmap — three names for one thing that does not
    // exist. This asserts the marker, which is what the test is really for,
    // rather than pinning one of the three names.
    cy.get("footer").contains("Performance Benchmarks").should("exist");
    cy.get("footer").contains("Performance Benchmarks").parent().should("contain.text", "Soon");
  });
});
