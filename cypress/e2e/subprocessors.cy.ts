/**
 * Every third party we actually call must be disclosed, and the Privacy Policy
 * must not contradict what ships.
 *
 * THE TWO BUGS THIS EXISTS FOR.
 *
 * 1. Railway was never disclosed. The simulation engine runs there, and five
 *    app routes proxy to it (plan, whatif, ai-summary, extract-prd,
 *    generate-prd), so a customer's ticket titles, descriptions and estimates
 *    pass through it on every run and it is the component that calls the AI
 *    provider. Every other processor was listed in the DPA and the Privacy
 *    Policy; the one handling the actual backlog was not.
 *
 * 2. Vercel Web Analytics shipped while section 9 still read "There is no
 *    analytics, no tracking and no advertising technology on it" AND carried a
 *    promise to update that section before introducing analytics. The code and
 *    the policy were changed in different pull requests and nothing connected
 *    them, which is precisely the failure mode a test can close.
 *
 * So this spec asserts the DISCLOSURE, not the implementation. If someone adds
 * a processor and forgets the policy, this goes red.
 */

const PROCESSORS = [
  "Supabase",
  "Vercel",
  "Railway",
  "Stripe",
  "Anthropic",
  "Resend",
  "Upstash",
  "Sentry",
  "Atlassian",
  "Formspree",
];

describe("Privacy Policy discloses every processor we call", () => {
  beforeEach(() => cy.visit("/privacy"));

  for (const name of PROCESSORS) {
    it(`names ${name}`, () => {
      cy.get("body").should("contain.text", name);
    });
  }

  it("says what Railway receives, not merely that it exists", () => {
    // A bare name in a list is not a disclosure. Railway sees the backlog.
    cy.contains("Hosts the simulation engine").should("exist");
    cy.contains("ticket titles").should("exist");
  });
});

describe("the cookie and analytics section matches what ships", () => {
  beforeEach(() => cy.visit("/privacy"));

  it("no longer claims the site runs no analytics", () => {
    // The exact sentence that became false when @vercel/analytics shipped.
    cy.get("body").should(
      "not.contain.text",
      "There is no analytics, no tracking and no advertising technology on it",
    );
  });

  it("names the analytics tool and says it is cookieless", () => {
    cy.contains("Vercel Web Analytics").should("exist");
    cy.contains("It is cookieless and").should("exist");
  });

  it("still states the site sets no cookies, which remains true", () => {
    cy.contains("This marketing website sets no cookies at all").should("exist");
  });

  it("declares a lawful basis for the analytics it now runs", () => {
    cy.contains("Measuring how the marketing site is used").should("exist");
    cy.contains("Legitimate interests (Art. 6(1)(f))").should("exist");
  });
});

describe("the DPA sub-processor list matches the Privacy Policy", () => {
  beforeEach(() => cy.visit("/dpa"));

  for (const name of ["Railway", "Formspree", "Upstash", "Resend", "Sentry", "Atlassian"]) {
    it(`lists ${name} as a sub-processor`, () => {
      cy.get("body").should("contain.text", name);
    });
  }

  it("covers the non-EEA sub-processors in the transfer mechanism", () => {
    // Naming a processor but omitting it from the SCC paragraph leaves the
    // transfer basis undeclared, which is the half-done version of this fix.
    cy.contains("Standard Contractual Clauses").should("exist");
    cy.get("body").should("contain.text", "Formspree (United States)");
  });

  it("does NOT list Railway as an outbound transfer", () => {
    // Railway was in this paragraph until its region was established. It is
    // EU West (Amsterdam), so an EEA-to-EEA transfer needs no transfer
    // mechanism, and naming one here would imply the data leaves the EEA when
    // it does not. This assertion is the inverse of the one it replaces, and
    // was changed because the fact changed, not to make the suite pass.
    cy.get("body").then(($b) => {
      const text = $b.text();
      const scc = text.slice(
        Math.max(0, text.indexOf("Where sub-processors are located outside the EEA")),
      );
      const paragraph = scc.slice(0, scc.indexOf("transfer mechanism") + 20);
      expect(paragraph, "SCC paragraph must not name Railway").to.not.contain("Railway");
    });
  });

  it("states the engine's region where it lists the engine", () => {
    cy.contains("Railway, EU West region, Amsterdam, Netherlands").should("exist");
  });
});

describe("legal documents carry a version that moves with material change", () => {
  it("the Privacy Policy shows an effective date and a version", () => {
    cy.visit("/privacy");
    cy.contains("Effective date:").should("exist");
    cy.contains("Version 1.2").should("exist");
  });

  it("the DPA shows its last-updated date", () => {
    cy.visit("/dpa");
    cy.contains("Last updated: December 2026").should("exist");
  });
});

describe("the EU data claim names where processing happens", () => {
  beforeEach(() => cy.visit("/security"));

  it("claims the EU for stored AND processed data", () => {
    // This spec asserted the opposite between 09:00 and 11:00 on 2026-12-01,
    // while the engine's region was unknown: it required the combined claim to
    // be ABSENT. Railway was then confirmed EU West (Amsterdam), single
    // replica, so the claim is evidenced and the assertion is inverted back on
    // purpose rather than quietly dropped.
    cy.contains("All customer data is stored and processed in the EU").should("exist");
  });

  it("names the engine in the claim, not only in the internal evidence field", () => {
    // /security renders control.claim and nothing else. An earlier version of
    // this test asserted on the evidence string and would have failed in CI,
    // because no visitor ever sees it.
    cy.contains("in transit through the simulation engine").should("exist");
  });

  it("lists every sub-processor the DPA and Privacy Policy list", () => {
    // This table is what a security reviewer reads. It listed six while the two
    // legal documents listed eleven.
    for (const name of [
      "Supabase",
      "Railway",
      "Vercel",
      "Upstash",
      "Sentry",
      "Stripe",
      "Anthropic",
      "Resend",
      "Formspree",
      "Google",
      "Atlassian",
    ]) {
      cy.contains(name).should("exist");
    }
  });

  it("gives Railway its confirmed region", () => {
    cy.contains("EU (West, Amsterdam)").should("exist");
  });
});
