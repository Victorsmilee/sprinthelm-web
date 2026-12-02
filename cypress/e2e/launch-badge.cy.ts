/**
 * The "Launching soon" badge under the wordmark.
 *
 * ON THE WORDING, because it is a claim like any other on this site.
 * Checkout is blocked on every paid plan today — `price_mismatch` 500,
 * because the Stripe Prices still point at the old USD values (see the app
 * repo's EUR-FLIP-RUNBOOK). So nobody can buy Pro or Team, and "launching
 * soon" is true of the paid product.
 *
 * It is deliberately not "coming soon" or "in beta": the free sprint planner
 * works right now with no card, and every page says so. A badge implying the
 * whole product is unavailable would contradict its own CTAs.
 *
 * WHEN THE EUR FLIP SHIPS AND CHECKOUT WORKS, the badge comes out and this
 * spec goes with it. A permanent "launching soon" is the kind of thing that
 * sits on a site for two years and quietly tells every visitor the product is
 * not ready.
 */

describe("the launch badge", () => {
  it("appears under the wordmark in the header", () => {
    cy.visit("/");
    cy.get("header").find('[data-testid="launch-badge"]').should("be.visible");
    cy.get('[data-testid="launch-badge"]').should("contain.text", "Launching soon");
  });

  it("is part of the logo link, so it travels with the brand on every page", () => {
    for (const route of ["/", "/docs", "/roadmap", "/blog"]) {
      cy.visit(route);
      cy.get('header a[href="/"]').find('[data-testid="launch-badge"]').should("exist");
    }
  });

  it("does not break the header's height at desktop or mobile", () => {
    // The badge is a second row inside a fixed h-16 header. Both rows use
    // leading-none to fit; if that regresses the nav grows and the hero
    // shifts down on every page.
    cy.visit("/");
    cy.get("header > div").invoke("outerHeight").should("be.lte", 64);
    cy.viewport(390, 700);
    cy.get("header > div").invoke("outerHeight").should("be.lte", 64);
  });

  it("still reads as a link to the homepage, not a separate control", () => {
    // It sits inside the logo anchor. If it ever became its own <a> or
    // <button>, a screen-reader user would meet a control that does nothing.
    cy.visit("/");
    cy.get('[data-testid="launch-badge"]').within(() => {
      cy.get("a, button").should("not.exist");
    });
  });
});
