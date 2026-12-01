/**
 * Truth guards for claims that are legal/trust exposures if they regress.
 *
 * Each assertion here exists because the claim was once published and was
 * false. They are cheap negative assertions, so a future copy edit that
 * reintroduces one fails CI instead of reaching a customer.
 */

describe("Truth claims — compliance", () => {
  it("/support does not claim a SOC 2 Type II report", () => {
    cy.visit("/support");
    cy.get("body").should("not.contain.text", "SOC 2 Type II");
  });

  it("/support does not offer data residency we do not have", () => {
    cy.visit("/support");
    cy.get("body").should("not.contain.text", "US-East");
    cy.get("body").should("not.contain.text", "AP-Southeast");
  });
});

describe("Truth claims — data retention", () => {
  // Jira is Pro+ and the import persists delivery_ticket rows, so "not
  // persisted on Free AND Pro" was a false security representation.
  it("the FAQ does not claim Pro data is never persisted", () => {
    cy.visit("/");
    cy.get("body").should("not.contain.text", "in-memory on Free/Pro");
  });
});
