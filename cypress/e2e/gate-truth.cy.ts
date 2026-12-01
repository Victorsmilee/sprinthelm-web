/**
 * Published plan claims must match lib/tier-gates.ts in the app.
 *
 * Each assertion below replaces a claim that contradicted TIER_GATE_MAP or a
 * constant in the app repo. These are the ones a customer discovers by paying
 * and then being refused, which is the most expensive way to find out:
 *
 *   /docs + /support  "Pro: maximum 200 tickets"      MAX_TICKETS_PER_SPRINT = 500
 *   /docs             "CSV export on all plans"       csv_export free:false
 *   /docs + /support  "scoring weights: Enterprise"   no scoring_weights key exists
 *   /#pricing Free    "Run unlimited simulations"     monte_carlo_full free:false
 *   /#pricing Free    "1 team workspace"              no workspace model in the schema
 *   /signup Free      "AI executive summary"          ai_executive_summary free:false
 *   /signup Free      "Monte Carlo simulation"        monte_carlo_full free:false
 *   /roadmap Planned  "Pressure Index webhook"        G5-04 shipped, Enterprise-gated
 *
 * Both /docs and /support put an article body in a modal, so a body-text
 * assertion must open the article first or it passes against a DOM that never
 * held the text.
 */

function openDoc(label: string) {
  cy.visit("/docs");
  cy.contains("button", label).click();
  return cy.get("dialog[open]");
}

/**
 * Assert against the opened article's text rather than viewport visibility.
 * These articles are long and sit in an `overflow-y-auto` pane inside a native
 * <dialog>, so Cypress reports text below the fold as not visible even though
 * it is rendered. `contain.text` on `dialog[open]` still proves the body was
 * loaded by the click, which is the property these guards need.
 */
function docText(label: string) {
  return openDoc(label).invoke("text");
}

describe("Plan caps match the app's constants", () => {
  it("/docs states the 500-ticket cap, not the old 200", () => {
    docText("Backlog import formats (CSV, JSON)").should((text: string) => {
      expect(text).to.contain("500 tickets per sprint");
      expect(text).to.not.contain("maximum 200 tickets");
    });
  });

  it("/support states the 500-ticket cap", () => {
    cy.visit("/support");
    cy.contains("button", "How to import your backlog (CSV / JSON)").click();
    cy.get("dialog[open]").invoke("text").should((text: string) => {
      expect(text).to.contain("up to 500 tickets");
      expect(text).to.not.contain("up to 200 tickets");
    });
  });
});

describe("Gated features are described as gated", () => {
  it("/docs puts CSV export on Pro and above", () => {
    docText("CSV export format reference").should((text: string) => {
      expect(text).to.contain("Pro and above");
      expect(text).to.not.contain("available on all plans");
    });
  });

  it("/docs does not sell ungated scoring weights as Enterprise-only", () => {
    docText("Priority scoring").should((text: string) => {
      expect(text).to.contain("Every plan can adjust scoring weights");
      expect(text).to.not.contain("Enterprise plan users can adjust");
    });
  });
});

describe("The Free plan card promises only what Free unlocks", () => {
  beforeEach(() => cy.visit("/"));

  it("does not claim unlimited simulations", () => {
    // monte_carlo_full is free:false — the FAQ said so while the card denied it.
    cy.get("#pricing").should("not.contain.text", "Run unlimited simulations");
  });

  it("does not invent a workspace unit", () => {
    cy.get("#pricing").should("not.contain.text", "team workspace");
  });

  it("agrees with the FAQ about the full simulation", () => {
    cy.get("#pricing").contains("Plan one sprint at a time").should("exist");
  });
});

describe("The signup page lists only unlocked features", () => {
  beforeEach(() => cy.visit("/signup"));

  it("does not offer AI summaries on a Free-forever page", () => {
    cy.get("body").should("not.contain.text", "AI executive summary in plain English");
  });

  it("does not offer the full Monte Carlo on Free", () => {
    cy.get("body").should("not.contain.text", "Monte Carlo simulation, probability, not guesswork");
  });

  it("says plainly what is on Pro instead", () => {
    cy.contains("are on Pro").should("be.visible");
  });
});

describe("The roadmap agrees with what ships", () => {
  beforeEach(() => cy.visit("/roadmap"));

  it("lists Pressure Index webhook alerts as shipped", () => {
    // G5-04: WebhookAlertsPanel + lib/webhookAlert.ts + the webhook-alert route.
    // Sold on the pricing page and documented in /docs with setup steps.
    // The column header and its list are siblings inside one card div.
    cy.contains("span", "Shipped")
      .closest("div.rounded-xl")
      .should("contain.text", "Pressure Index webhook alerts");
  });

  it("does not also list it as planned", () => {
    cy.get("body").should("not.contain.text", "Pressure Index webhook notifications");
  });

  it("gives the unbuilt benchmarking feature exactly one name", () => {
    cy.get("body").should("not.contain.text", "AI Benchmarking");
    cy.get("body").should("not.contain.text", "Team Benchmarking, side-by-side");
    cy.contains("Performance Benchmarks").should("exist");
  });
});
