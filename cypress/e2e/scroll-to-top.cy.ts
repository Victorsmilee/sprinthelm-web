/**
 * Back-to-top button.
 *
 * Worth a spec because the button has two code paths, and Cypress only ever
 * exercises one of them: components/motion/motionEnv treats an automated
 * browser as reduced-motion, so Lenis is NOT mounted here and the native
 * fallback is what runs. The Lenis path is covered by reading the component,
 * not by this file — which is the honest statement of what this proves.
 */

describe("scroll to top", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("is hidden at the top of the page, and not reachable by keyboard", () => {
    // Faded out is not enough: an opacity-0 button is still focusable and
    // still announced, so a keyboard user would tab into nothing visible.
    cy.get('[data-testid="scroll-to-top"]')
      .should("have.attr", "aria-hidden", "true")
      .and("have.attr", "tabindex", "-1");
  });

  it("appears once you have scrolled past the hero", () => {
    cy.scrollTo(0, 1400);
    cy.get('[data-testid="scroll-to-top"]')
      .should("have.attr", "aria-hidden", "false")
      .and("have.attr", "tabindex", "0")
      .and("be.visible");
  });

  it("returns the page to the top when clicked", () => {
    cy.scrollTo(0, 1400);
    cy.get('[data-testid="scroll-to-top"]').click();
    cy.window().its("scrollY").should("be.lessThan", 50);
  });

  it("carries an accessible name", () => {
    cy.scrollTo(0, 1400);
    cy.get('[data-testid="scroll-to-top"]').should(
      "have.attr",
      "aria-label",
      "Scroll back to top",
    );
  });

  it("hides again when you return to the top", () => {
    cy.scrollTo(0, 1400);
    cy.get('[data-testid="scroll-to-top"]').should("have.attr", "aria-hidden", "false");
    cy.scrollTo(0, 0);
    cy.get('[data-testid="scroll-to-top"]').should("have.attr", "aria-hidden", "true");
  });
});
