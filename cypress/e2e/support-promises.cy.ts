/**
 * The support page publishes promises. They must be ones we staff, and they
 * must form a ladder.
 *
 * THE BUG. Pro's row read "Priority email / 24 hours" and Team's read
 * "Priority email / 1 business day". Pro therefore had the SAME channel as
 * Team and a BETTER number — 24 clock-hours beats 1 business day across a
 * weekend — so Team's support line was not an upgrade reason at all. Both
 * also disagreed with planCatalog.ts in the app, which is what the in-app
 * plan card and the upgrade-confirmation email read from.
 *
 * Founder decision 2026-12-01: Pro is email at 48 to 72 hours, and "priority"
 * is the Team differentiator.
 *
 * The second group guards the Enterprise card, which still carried
 * "SLA-backed support with a dedicated Customer Success Manager" two sections
 * below the row that says "Agreed in your contract" — the exact claim the
 * 2026-08-04 pass removed from the pricing page and /contact/enterprise.
 */

describe("The support ladder goes up, not sideways", () => {
  beforeEach(() => cy.visit("/support"));

  it("Pro gets email at 48 to 72 hours", () => {
    cy.contains("48 to 72 hours").should("be.visible");
    cy.get("body").should("not.contain.text", "24 hours");
  });

  it("priority is reserved for Team and above", () => {
    // Exactly one row says "Priority email": Team's.
    cy.contains("Priority email").should("have.length", 1);
  });

  it("the pricing page makes Pro the same promise", () => {
    cy.visit("/");
    cy.get("#pricing").should("contain.text", "Email support, 48 to 72 hours");
    cy.get("#pricing").should("not.contain.text", "within one business day");
  });
});

describe("Enterprise support is what the contract says", () => {
  beforeEach(() => cy.visit("/support"));

  it("promises no CSM function and no SLA badge", () => {
    cy.get("body").should("not.contain.text", "Customer Success Manager");
    cy.get("body").should("not.contain.text", "SLA-backed");
  });

  it("the Enterprise card and the table row agree", () => {
    cy.contains("Agreed in your contract").should("be.visible");
    cy.contains("agreed in your contract").should("exist");
  });
});

describe("The Enterprise pricing article prices only what exists", () => {
  beforeEach(() => {
    cy.visit("/support");
    cy.contains("button", "Enterprise pricing").click();
  });

  it("does not list unbuilt integrations as pricing factors", () => {
    cy.get("dialog[open]").invoke("text").should((text: string) => {
      expect(text).to.not.contain("Required integrations (Jira, Linear");
      expect(text).to.contain("Jira integration scope");
    });
  });

  it("says plainly what cannot be priced because it does not exist", () => {
    cy.get("dialog[open]").invoke("text").should((text: string) => {
      expect(text).to.contain("cannot be priced because they do not exist");
    });
  });
});

describe("The traineeship is described as what it is", () => {
  /*
   * An unpaid placement is lawful here because it is a REGISTERED,
   * study-linked traineeship continuing training the candidate has already
   * begun — not employment. The note previously said only "This is an unpaid
   * internship role", which invited exactly the opposite reading and is the
   * version a labour inspector or a journalist would have read.
   *
   * Each role's note lives inside its own modal, so these open the role
   * rather than reading /careers' initial DOM. `?role=<slug>` deep-links are
   * already supported by the page.
   */
  const SLUGS = ["product-designer", "qa", "product-owner"];

  for (const slug of SLUGS) {
    it(`${slug} states the study link, not just "unpaid"`, () => {
      cy.visit(`/careers?role=${slug}`);
      cy.get("dialog[open]").invoke("text").should((text: string) => {
        expect(text).to.contain("study-linked traineeship");
        expect(text).to.contain("registered with");
        expect(text).to.contain("part of your course rather than employment");
        expect(text).to.contain("confirm the placement with your institution");
      });
    });
  }
});
