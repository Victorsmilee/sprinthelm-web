/**
 * /demo — the interactive portfolio demonstration.
 *
 * This exists because the demo CTAs used to point at app.sprinthelm.com/portfolio,
 * which gates on auth: an anonymous visitor clicking "see a live portfolio"
 * landed on a login screen while the copy promised no account. These tests pin
 * the fix: the demo is on this origin, needs no account, and actually computes.
 */

describe("/demo — interactive portfolio demonstration", () => {
  beforeEach(() => cy.visit("/demo"));

  it("renders the sample portfolio with a completion probability each", () => {
    cy.contains("CRM Refactor").should("be.visible");
    cy.contains("Search 2.0").should("be.visible");
    cy.contains("Payments compliance").should("be.visible");
    cy.contains("One shared team").should("be.visible");
  });

  it("adding the forced project drops the last commitment's probability", () => {
    // Before: the portfolio fits (under capacity).
    cy.contains("88%").should("exist");

    cy.contains("Leadership adds one more project").click();

    // After: over capacity, and compliance is the one that pays for it.
    cy.contains("113%").should("exist");
    cy.contains("Payments compliance is what pays for it").should("be.visible");
    cy.contains("Mobile App (new ask)").should("be.visible");
  });

  it("can be reset back to the original portfolio", () => {
    cy.contains("Leadership adds one more project").click();
    cy.contains("Reset the portfolio").click();
    cy.contains("Leadership adds one more project").should("be.visible");
  });

  it("labels itself a demonstration and disclaims customer results", () => {
    cy.contains("Demonstration using a sample portfolio").should("be.visible");
    // This used to assert the body did NOT contain "customer results", which
    // was wrong in the most instructive way: the page's own disclaimer is
    // "These are computed figures, not customer results", so the honest
    // sentence tripped the check written to enforce honesty. Assert the
    // disclaimer is PRESENT, which is the thing actually worth guarding.
    cy.contains("not customer results").should("be.visible");
  });

  it("is reachable with no account and says which plan the Portfolio is on", () => {
    cy.get('a[href*="/signup"]').should("exist");
    cy.contains("which is on the Team plan").should("be.visible");
  });
});

describe("demo CTAs no longer dead-end on the gated app", () => {
  it("the homepage hero demo CTA points at /demo", () => {
    cy.visit("/");
    cy.get("#hero").find('a[href="/demo"]').should("exist");
  });

  it("the /demo page's link into the real app carries the demo param", () => {
    // /demo offers a second rung: the real Portfolio Simulator in the app.
    // That route is only anonymous-reachable WITH ?source=website — without it
    // middleware redirects to /login, which is the dead end this whole page
    // exists to remove. So the param is the assertion, not a detail.
    cy.visit("/demo");
    cy.get('a[href*="app.sprinthelm.com/portfolio"]')
      .should("have.attr", "href")
      .and("include", "source=website");
  });

  it("no marketing CTA points at the auth-gated portfolio route", () => {
    cy.visit("/");
    cy.get('a[href*="app.sprinthelm.com/portfolio"]').should("not.exist");
  });
});
