/**
 * "Where the number comes from" — the methodology section.
 *
 * WHY A TEST. Every figure in this section was read out of the shipped engine
 * (lib/api.ts, lib/complexityEngine.ts, lib/team/composition.ts,
 * lib/sprintBuffer.ts in the app repo). That makes them the most dangerous
 * numbers on the site: they are precise, they look authoritative, and they live
 * in a different repository from the code they describe, so nothing stops them
 * drifting silently when a weight changes.
 *
 * This spec cannot read the engine. What it can do is pin the published claims
 * so that changing one is a deliberate act with a red test attached, rather
 * than something that happens by neglect.
 *
 * If a constant in the app changes, THIS SPEC SHOULD GO RED and the copy should
 * be corrected to match. Do not relax an assertion to make it pass.
 */

describe("methodology section", () => {
  beforeEach(() => cy.visit("/"));

  it("is on the homepage", () => {
    cy.get("#methodology").should("exist");
    cy.contains("Where the number comes from").should("be.visible");
  });

  it("names all six priority factors", () => {
    // lib/api.ts UNIFORM_WEIGHTS — six keys, 1/6 each.
    cy.get("#methodology").within(() => {
      for (const f of [
        "revenue impact",
        "incident risk",
        "tech debt",
        "customer experience",
        "strategic alignment",
        "deadline sensitivity",
      ]) {
        cy.contains(f).should("exist");
      }
      cy.contains("one sixth each").should("exist");
    });
  });

  it("publishes the complexity weights and bands", () => {
    // lib/complexityEngine.ts: 0.40 tech debt, 0.30 effort, 0.15 type,
    // 0.15 incident; normaliser 13; bands 0.30 / 0.60.
    cy.get("#methodology").within(() => {
      cy.contains("40%").should("exist");
      cy.contains("30%").should("exist");
      cy.contains("15% each").should("exist");
      cy.contains("13").should("exist");
      cy.contains("0.30").should("exist");
      cy.contains("0.60").should("exist");
    });
  });

  it("publishes the capacity baselines", () => {
    // lib/team/composition.ts INDUSTRY_DEFAULT_BASELINES: 6 / 10 / 14.
    cy.get("#methodology").within(() => {
      cy.contains("6 points per sprint for a junior").should("exist");
      cy.contains("10 for a mid").should("exist");
      cy.contains("14 for a senior").should("exist");
    });
  });

  it("publishes the sprint buffer", () => {
    // lib/sprintBuffer.ts SPRINT_BUFFER_FACTOR = 0.80.
    cy.get("#methodology").within(() => {
      cy.contains("80% of base capacity").should("exist");
      cy.contains("20%").should("exist");
    });
  });

  it("describes the output as a probability rather than a date", () => {
    cy.get("#methodology").within(() => {
      cy.contains("probability and not a date").should("exist");
      // Reworded 2026-12-03 from "does not give you a date". The claim is
      // unchanged — the section still refuses to promise a delivery date —
      // only the sentence carrying it was rewritten. Asserting the claim,
      // not a particular phrasing of it, is the point.
      cy.contains("does not promise a fixed delivery date").should("exist");
    });
  });

  it("states the confirmed Monte Carlo run count", () => {
    // Confirmed by the product owner on 2026-12-01. This test previously
    // asserted the OPPOSITE — that the section must not contain "1,000" —
    // because the figure is engine-side and could not be verified from either
    // repository. It was inverted deliberately when the figure was confirmed,
    // which is the point: the number changed status, so the test changed with
    // it rather than being quietly relaxed.
    cy.get("#methodology").within(() => {
      cy.contains("run 1,000 times").should("exist");
      cy.contains("680 of those 1,000 runs").should("exist");
    });
  });
});
