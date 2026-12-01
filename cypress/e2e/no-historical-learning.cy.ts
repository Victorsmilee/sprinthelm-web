/**
 * The site must not claim the engine learns from delivery history.
 *
 * THE BUG THIS EXISTS FOR. On 2026-12-01 the homepage said both of these, in
 * two sections a few hundred pixels apart:
 *
 *   comparison  "Forecasts informed by your real delivery data"
 *   methodology "It does not learn your team's history and quietly adjust
 *                itself, so every forecast is reproducible from the inputs
 *                you can see."
 *
 * Both cannot be true. The methodology section is the accurate one: capacity
 * comes from role and seniority baselines the customer configures, and the
 * simulation runs on the backlog and team supplied for that plan. Nothing
 * reads a team's past.
 *
 * This is the most expensive kind of wrong claim, because the people most
 * likely to notice are exactly the buyers being pitched: a delivery lead who
 * reads "informed by your real delivery data", connects Jira and finds the
 * forecast unchanged has been told something untrue about the core of the
 * product.
 *
 * Historical calibration IS the next major initiative. When it ships, this
 * spec should be rewritten to assert the new, true claim — not deleted so the
 * old one can come back ahead of the capability.
 */

/** Phrases that assert the engine uses observed history. */
const CLAIMS_HISTORY = [
  "real delivery data",
  "actual delivery data",
  "real delivery patterns",
  "actual delivery patterns",
  "historical delivery data",
  "learns from your",
  "learns your team",
  "informed by your delivery history",
];

const HISTORY_CLAIM_PAGES = ["/", "/about", "/ourstory", "/docs", "/demo"];

describe("no page claims the engine learns from delivery history", () => {
  for (const page of HISTORY_CLAIM_PAGES) {
    it(`${page} makes no historical-learning claim`, () => {
      cy.visit(page);
      cy.get("body").then(($b) => {
        const text = $b.text().toLowerCase();
        const found = CLAIMS_HISTORY.filter((c) => text.includes(c.toLowerCase()));
        expect(found, `${page} claims historical learning: ${found.join(", ")}`).to.deep.equal([]);
      });
    });
  }
});

describe("the methodology section still says so explicitly", () => {
  beforeEach(() => cy.visit("/"));

  it("states that the engine does not learn from history", () => {
    // If this disappears, the guard above is the only thing left saying it,
    // and a visitor is told nothing either way.
    cy.get("#methodology").should("contain.text", "does not learn your team");
  });

  it("states that a forecast is reproducible from visible inputs", () => {
    cy.get("#methodology").should("contain.text", "reproducible from the inputs you can see");
  });

  it("the comparison section agrees with it", () => {
    cy.contains("A forecast built from assumptions you can see and change").should("exist");
  });
});
