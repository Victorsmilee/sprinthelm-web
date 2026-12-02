/**
 * The "Founding member pricing" badge under the wordmark.
 *
 * IT SAID "LAUNCHING SOON" FIRST, on the belief that checkout was blocked for
 * the paid plans. It is not — both Pro and Team reach Stripe, and the runbook
 * claiming otherwise is stale. With the premise gone the wording had no
 * justification and a real cost: the site takes campaign traffic now, and the
 * first thing under the logo was telling cold visitors to come back later.
 *
 * THE CLAIM IT MAKES INSTEAD IS CONTRACTUAL, not invented urgency. Terms
 * section 4: the price "is available to the first 100 paying customers and is
 * held for 12 months from the start of your first paid subscription", and the
 * pricing cards show it against struck-through list prices.
 *
 * WHICH MEANS IT EXPIRES. When the hundredth paying customer signs up, or the
 * promotion ends, this badge becomes false and comes out together with the
 * listPrice values on the pricing cards. The last assertion below ties the two
 * together so the badge cannot outlive the offer silently.
 */

describe("the launch badge", () => {
  it("appears under the wordmark in the header", () => {
    cy.visit("/");
    cy.get("header").find('[data-testid="launch-badge"]').should("be.visible");
    cy.get('[data-testid="launch-badge"]').should("contain.text", "Founding member pricing");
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

  it("only claims founding pricing while the pricing page still offers it", () => {
    /*
     * The badge and the offer must live and die together. If the struck-through
     * list prices come off the pricing cards because the promotion ended, a
     * badge still advertising it is a false scarcity claim — the exact thing
     * this site's content standards exist to prevent.
     */
    cy.visit("/");
    cy.get("#pricing").invoke("text").should((pricing: string) => {
      const promotionRunning = pricing.includes("€19") && pricing.includes("€49");
      expect(
        promotionRunning,
        "Founding pricing badge is in the nav, so the pricing cards must still show the list prices it refers to",
      ).to.be.true;
    });
  });
});
