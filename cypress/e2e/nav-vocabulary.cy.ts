/**
 * Menu labels must be the words the destination uses, and every product
 * surface must be reachable without a hover.
 *
 * THE BUG. The nav and footer Product columns named six features — "Backlog
 * Scoring", "Monte Carlo Simulation", "AI Executive Summary", "Epic
 * Forecasting", "Team Benchmarking" — of which exactly ONE (Pressure Index)
 * matched a card in the #features section every one of them scrolls to. A
 * visitor clicking "Monte Carlo Simulation" landed on a section whose
 * corresponding card is headed "Completion Probability" and had to work out
 * for themselves that those are the same thing.
 *
 * The Portfolio Simulator — the Team-tier flagship, with its own homepage
 * section and the capability the pricing page uses to justify the Team plan —
 * was in neither menu. #88 fixed the footer and left the nav.
 *
 * And the unbuilt benchmarking feature had three names across three pages:
 * "Team Benchmarking" (menus), "Performance Benchmarks" (features section),
 * "AI Benchmarking" + "Team Benchmarking" (roadmap, twice).
 */

/** Card titles in components/sections/features.tsx, in order. */
const FEATURE_CARDS = [
  "Portfolio Simulator",
  "Quarterly View",
  "Priority Score",
  "Completion Probability",
  "Pressure Index",
  "Stakeholder Briefing",
  "Estimation Risk",
  "Delivery ROI Calculator",
  "Performance Benchmarks",
];

describe("menu labels name real cards", () => {
  beforeEach(() => cy.visit("/"));

  it("every nav Product label is a features card title", () => {
    cy.get("header").contains("Product").trigger("mouseover");
    cy.get('header a[href="/#features"], header a[href="/#portfolio"]').then(($as) => {
      const labels = [...$as]
        .map((a) => (a.textContent || "").replace(/\s*Soon\s*$/i, "").trim())
        .filter(Boolean);
      expect(labels.length, "nav product links").to.be.greaterThan(0);
      const strays = labels.filter((l) => !FEATURE_CARDS.includes(l));
      expect(strays, `labels with no matching card: ${JSON.stringify(strays)}`).to.deep.equal([]);
    });
  });

  it("every footer Product label is a features card title", () => {
    cy.get('footer a[href="/#features"], footer a[href="/#portfolio"]').then(($as) => {
      const labels = [...$as]
        .map((a) => (a.textContent || "").replace(/\s*Soon\s*$/i, "").trim())
        .filter(Boolean);
      expect(labels.length, "footer product links").to.be.greaterThan(0);
      const strays = labels.filter((l) => !FEATURE_CARDS.includes(l));
      expect(strays, `labels with no matching card: ${JSON.stringify(strays)}`).to.deep.equal([]);
    });
  });

  it("the retired vocabulary is gone from both menus", () => {
    const retired = ["Backlog Scoring", "Monte Carlo Simulation", "AI Executive Summary", "Epic Forecasting", "Team Benchmarking"];
    cy.get("header").contains("Product").trigger("mouseover");
    for (const label of retired) {
      cy.get("header").should("not.contain.text", label);
      cy.get("footer").should("not.contain.text", label);
    }
  });
});

describe("the flagship is reachable from every page", () => {
  it("the nav Product menu links to the Portfolio Simulator", () => {
    cy.visit("/");
    cy.get("header").contains("Product").trigger("mouseover");
    cy.get("header").contains("a", "Portfolio Simulator").should("have.attr", "href", "/#portfolio");
  });
});

describe("the footer Company column matches the nav's", () => {
  it("both list Our Story", () => {
    cy.visit("/");
    // The nav dropdown had six company links and the footer five since
    // /ourstory shipped: the founder story was reachable only from a hover.
    cy.get('footer a[href="/ourstory"]').should("exist");
    cy.get("header").contains("Company").trigger("mouseover");
    cy.get('header a[href="/ourstory"]').should("exist");
  });
});

describe("the Jira troubleshooting guide is no longer orphaned", () => {
  it("is linked from /support", () => {
    cy.visit("/support");
    cy.get('a[href="/help/jira-integration"]').should("exist").click();
    cy.url().should("include", "/help/jira-integration");
    cy.contains("Last updated: 1 December 2026").should("exist");
  });

  it("is linked from the /docs Jira article", () => {
    cy.visit("/docs");
    cy.contains("button", "Jira integration (Pro+)").click();
    cy.get("dialog[open]").find('a[href="/help/jira-integration"]').should("exist");
  });

  it("is in the sitemap, so a crawler can see it", () => {
    cy.request("/sitemap.xml").its("body").should("contain", "/help/jira-integration");
  });
});

describe("the Jira docs do not promise write-back", () => {
  it("states the integration is one-way", () => {
    // PR #85 removed the fake API and most of the write-back claims; this
    // article kept "push priority scores back as custom fields" in its opening
    // sentence AND a whole section on how to do it. That is the bidirectional
    // sync the roadmap lists as Planned and the pricing page refuses to claim.
    cy.visit("/docs");
    cy.contains("button", "Jira integration (Pro+)").click();
    cy.get("dialog[open]").invoke("text").should((text: string) => {
      expect(text).to.contain("never writes to it");
      expect(text).to.not.contain("push priority scores back as custom fields");
      expect(text).to.not.contain("Pushing priority scores back to Jira");
    });
  });
});
