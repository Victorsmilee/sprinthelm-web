import { sitemapPaths } from "../support/routes";

/**
 * "How your work gets in" — the five backlog entry paths.
 *
 * THE GAP THIS CLOSES. The marketing site never said how you give SprintHelm
 * your data. Of the five questions a visitor should be able to answer inside a
 * minute — what is it, who is it for, what problem does it solve, how do I
 * give it my data, what do I get — the fourth had no answer on any page.
 *
 * It also quietly oversold the Jira integration. HowItWorks step 1 read "Paste
 * your backlog or connect Jira", naming two of five routes and putting Jira
 * level with everything else, so a reader could reasonably conclude the
 * integration is how this is meant to work. Four of the five need no
 * integration at all.
 *
 * Every assertion below mirrors something in the app: the tabs in
 * components/planner/BacklogEntrySelector and the gates in TIER_GATE_MAP. If a
 * path is renamed or a gate moves, this should go red and the copy should
 * follow the product, not the other way round.
 */

describe("the site says how your work gets in", () => {
  beforeEach(() => cy.visit("/"));

  it("is on the homepage", () => {
    cy.get("#entry-paths").should("exist");
  });

  it("names all five backlog entry paths", () => {
    // BacklogEntrySelector has exactly these tabs. Four is the number the
    // planning document assumed; PRD extract and PRD generate are separate
    // paths doing opposite things, so the site lists both.
    cy.get("#entry-paths").within(() => {
      for (const p of [
        "Type them in",
        "Upload CSV or JSON",
        "Extract from a PRD",
        "Generate a PRD",
        "Import from Jira",
      ]) {
        cy.contains(p).should("exist");
      }
    });
  });

  it("states the plan each path needs", () => {
    // TIER_GATE_MAP: prd_extraction, prd_generation and jira_integration are
    // false on free, true from pro. Manual entry and CSV are on Free.
    cy.get("#entry-paths").should("contain.text", "Free");
    cy.get("#entry-paths").should("contain.text", "Pro and above");
  });

  it("does not present Jira as the way in", () => {
    cy.get("#entry-paths").should("contain.text", "need no integration at all");
  });

  it("says the Jira import is one-way", () => {
    // Phase 1 ships a read-only import and AGENTS.md forbids claiming
    // bidirectional sync. The site has to say so where someone evaluates it.
    cy.get("#entry-paths").should("contain.text", "writes nothing back");
  });

  it("says the portfolio can be built without Jira", () => {
    cy.get("#entry-paths").should("contain.text", "starts empty");
  });

  it("repeats that importing does not teach the engine anything", () => {
    // The nearest place a reader might infer historical learning is a page
    // about connecting their real tool, so the limitation is restated here.
    cy.get("#entry-paths").should("contain.text", "does not teach the engine");
  });

  it("HowItWorks step 1 names the real routes, not just two of them", () => {
    cy.contains("Type your tickets in, upload a CSV, extract them from a PRD").should("exist");
  });
});

describe("the 60-second clarity rule", () => {
  /*
   * Not a performance promise — that claim was removed, since nothing measured
   * it. This is the standard from the positioning document: a first-time
   * visitor should be able to answer five questions from the homepage alone.
   * Each assertion below is one of them. Q4 is the one that had no answer
   * anywhere until the entry-paths section shipped.
   */
  beforeEach(() => cy.visit("/"));

  it("Q1: what is it", () => {
    cy.title().should("contain", "Delivery & Portfolio Intelligence");
  });

  it("Q2: who is it for", () => {
    // Named by who carries the decision, then the titles that carry it. At
    // seed and Series A that is usually the founder, which the problem
    // section already implied ("between seed and Series C") while the
    // audience line said only "engineering leaders", in a meta description.
    cy.get("#hero").should("contain.text", "accountable for the roadmap");
    cy.get("#hero").should("contain.text", "Heads of Product and Engineering");
    cy.get("#hero").should("contain.text", "Product Managers");
    cy.get("#hero").should("contain.text", "the founder");
  });

  it("Q3: what problem does it solve", () => {
    cy.get("#problem").should("exist");
  });

  it("Q4: how do I give it my data", () => {
    cy.get("#entry-paths").should("exist");
  });

  it("Q5: what do I get", () => {
    cy.get("#features").should("exist");
    cy.get("#methodology").should("exist");
  });

  it("makes no unmeasured speed promise while doing it", () => {
    sitemapPaths().each((route: string) => {
      cy.request(route).then((res) => {
        expect(String(res.body), `${route} promises an unmeasured time`).to.not.contain(
          "Results in under 60 seconds",
        );
      });
    });
  });
});
