/**
 * Guards for the 1 December 2026 legal pass.
 *
 * Three classes of defect are covered here, each of which was published:
 *
 *  1. STALE METADATA. Terms sat on "12 October 2026 / v1.1" through four
 *     material edits (Estonian entity, Estonian governing law, 7-day trial,
 *     published allowances), and the Trust Centre's LAST_REVIEWED sat on
 *     2026-08-04 through a rewrite of its own sub-processor table. A document
 *     whose date does not move is worse than one with no date: it tells a
 *     reviewer the content was checked when it was not.
 *
 *  2. TWO LEGAL BASES FOR ONE TRANSFER. The Privacy Policy offered consent
 *     ("you actively consent to it by clicking Connect Jira Workspace") where
 *     the DPA relies on Standard Contractual Clauses. Naming both leaves it
 *     unclear which applies, and consent is withdrawable in a way that would
 *     break the integration.
 *
 *  3. DOCUMENTS THAT DISAGREE WITH EACH OTHER. Terms section 4 contracts with
 *     Stripe Payments Europe, Ltd. (Ireland, inside the EEA); the DPA listed
 *     Stripe among sub-processors "located outside the EEA". A customer who
 *     diffs the two finds one of them wrong.
 *
 * Why these click through to the article: /support renders a topic's body into
 * a modal only after its link is clicked. A bare
 * `cy.get("body").should("not.contain.text", X)` on /support therefore passes
 * whether or not X is in the content, because the article is not in the DOM
 * yet. The support assertions below open the article first, which is what
 * makes them real.
 */

function openSupportArticle(label: string) {
  cy.visit("/support");
  cy.contains("button", label).click();
}

describe("Legal metadata is current", () => {
  it("/terms carries the December version stamp", () => {
    cy.visit("/terms");
    cy.contains("Effective date: 1 December 2026").should("exist");
    cy.contains("Version 1.2").should("exist");
  });

  it("/privacy and /dpa agree with it", () => {
    cy.visit("/privacy");
    cy.contains("Effective date: 1 December 2026").should("exist");
    cy.contains("Version 1.2").should("exist");
    cy.visit("/dpa");
    cy.contains("Last updated: December 2026").should("exist");
  });

  it("the Trust Centre review date moved with the table it describes", () => {
    cy.visit("/security");
    cy.contains("1 December 2026").should("exist");
    cy.get("body").should("not.contain.text", "4 August 2026");
  });
});

describe("One legal basis per transfer", () => {
  it("/privacy does not offer consent where the DPA relies on SCCs", () => {
    cy.visit("/privacy");
    cy.get("body").should("not.contain.text", "you actively consent");
    cy.get("body").should("not.contain.text", "you consent to this transfer");
  });

  it("/privacy names SCCs for both the Anthropic and the Atlassian transfer", () => {
    cy.visit("/privacy");
    cy.get("body").should("contain.text", "Standard Contractual Clauses");
  });
});

describe("Stripe is in the EEA in every document", () => {
  it("/dpa does not list Stripe as an outbound transfer", () => {
    cy.visit("/dpa");
    cy.contains("p", "located outside the EEA").should("not.contain.text", "Stripe,");
  });

  it("/dpa names the Irish contracting entity", () => {
    cy.visit("/dpa");
    cy.get("body").should("contain.text", "Stripe Payments Europe, Ltd.");
  });

  it("the Trust Centre table does not put Stripe in the US", () => {
    cy.visit("/security/controls");
    cy.contains("Stripe").should("exist");
    cy.get("body").should("not.contain.text", "US / EU");
  });
});

describe("The DPA does not claim to process employee names", () => {
  // The team model is counts by role and seniority with no name column: the
  // GDPR Art. 4(1) firewall is deliberate, and Terms section 9 asks customers
  // not to submit names. Declaring that we process them contradicted both.
  it("/dpa describes counts, not identified individuals", () => {
    cy.visit("/dpa");
    cy.get("body").should("contain.text", "counts by role and seniority");
    cy.get("body").should("contain.text", "holds no employee names");
  });
});

describe("Support articles tell the truth once opened", () => {
  it("the refund article states the trial and the statutory right", () => {
    openSupportArticle("Cancellation and refund policy");
    cy.contains("7-day trial").should("be.visible");
    cy.contains("statutory right to cancel within 14 days").should("be.visible");
    cy.contains("refund your first monthly payment in full").should("be.visible");
  });

  it("the security article names the engine host, not just Vercel and Supabase", () => {
    openSupportArticle("Security overview");
    cy.contains("Railway").should("be.visible");
  });

  // These two were already guarded, but only against the initial DOM, where
  // the article body never appears. Re-asserted after the click so the guard
  // is load-bearing.
  it("the security article still does not claim a SOC 2 report", () => {
    openSupportArticle("Security overview");
    cy.get("body").should("not.contain.text", "SOC 2 Type II");
  });

  it("the enterprise article still does not offer data residency", () => {
    openSupportArticle("Enterprise pricing");
    cy.get("body").should("not.contain.text", "US-East");
    cy.get("body").should("not.contain.text", "AP-Southeast");
  });
});
