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
 * (That methodology sentence was retired on 2026-12-03 and replaced with a
 * plain roadmap line. It is quoted here only as the historical record of the
 * contradiction this file was written for.)
 *
 * Both could not be true. The methodology section was the accurate one: capacity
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

import { sitemapPaths } from "../support/routes";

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

/*
 * 2026-12-03. This block used to pin two exact sentences in the methodology
 * section: "does not learn your team" and "reproducible from the inputs you
 * can see". The founder retired both; the section now frames learning as
 * roadmap instead of denying it at length.
 *
 * The protection did not go with them. The scan above is the real guard, and
 * it is unchanged: no public page may claim the engine uses observed history.
 * What changed is that this block no longer pins ONE phrasing of the point —
 * pinning prose is how a test starts blocking an edit it was never meant to
 * have an opinion about.
 *
 * It now asserts the property that has to hold: where the section does
 * mention learning, it is in the FUTURE tense. That is what keeps the page
 * honest while the capability is unbuilt, and it is what must be revisited
 * when calibration actually ships.
 */
describe("the methodology section frames learning as roadmap, not capability", () => {
  beforeEach(() => cy.visit("/"));

  it("says learning from delivery history is on the roadmap", () => {
    cy.get("#methodology").should("contain.text", "on our roadmap");
  });

  it("does not present that learning as something it already does", () => {
    // Present-tense forms of the same claim, scoped to the one section that
    // is allowed to raise the subject at all.
    const PRESENT_TENSE = [
      "learns from your",
      "learns your team",
      "adjusts to your team",
      "adapts to your team",
      "improves as you use it",
      "gets smarter",
    ];
    cy.get("#methodology").then(($el) => {
      const text = $el.text().toLowerCase();
      const found = PRESENT_TENSE.filter((c) => text.includes(c));
      expect(found, `methodology claims learning already works: ${found.join(", ")}`)
        .to.deep.equal([]);
    });
  });

  it("the comparison section agrees with it", () => {
    // Must match components/sections/comparison.tsx. "Interrogate" is the verb
    // the methodology section uses, and the point of this assertion is that
    // both sections say the same thing in the same words. If the row is
    // reworded again, reword it here too rather than loosening the match.
    cy.contains("A forecast you can interrogate, with every input on screen").should("exist");
  });
});

/*
 * One category term, not three.
 *
 * The site used "Delivery Decision Intelligence", "Portfolio Delivery
 * Forecasting" and "AI Delivery & Portfolio Intelligence" in the three places
 * a visitor meets first: the browser tab, the hero badge and the share card.
 * Three names for one product reads as three products, or as a company that
 * has not decided what it sells. "Delivery & Portfolio Intelligence" is the
 * canonical term, chosen 2026-12-01. It replaced the same day's earlier pick,
 * "Delivery Decision Intelligence", which is therefore retired below — a term
 * we stopped using is exactly what this guard exists to catch.
 *
 * This guards the positioning slots, not every sentence. Prose may still say
 * "forecast", "sprint planning" or "portfolio planning" — those describe what
 * the product DOES and are deliberately distinct, per the terminology table in
 * docs/POSITIONING-AND-HISTORICAL-DATA-PLAN.md.
 */
describe("the product has one name", () => {
  const CANONICAL = "Delivery & Portfolio Intelligence";

  const RETIRED = [
    "Portfolio Delivery Forecasting",
    "AI Delivery & Portfolio Intelligence",
    "AI-powered delivery intelligence",
    "Delivery Decision Intelligence",
  ];

  /*
   * React escapes `&` to `&amp;` in rendered text, so a raw-HTML `includes()`
   * of a term containing an ampersand never matches what is actually on the
   * page. Decoding first is what makes the "AI Delivery & Portfolio
   * Intelligence" entry above able to fire at all — before this, that entry
   * was dead and would have passed on a page that used the term.
   *
   * Only the entities that can appear inside these terms are decoded; this is
   * a targeted fix, not a general HTML parser.
   */
  const decodeEntities = (html: string): string =>
    html.replace(/&amp;/g, "&").replace(/&#x26;/gi, "&").replace(/&#38;/g, "&");

  it("the homepage leads with the canonical term", () => {
    cy.visit("/");
    cy.title().should("contain", CANONICAL);
    cy.get("#hero").should("contain.text", CANONICAL);
  });

  it("no retired category term survives on any public page", () => {
    const offenders: string[] = [];
    sitemapPaths().each((route: string) => {
      cy.request(route).then((res) => {
        const html = decodeEntities(String(res.body));
        RETIRED.forEach((term) => {
          if (html.includes(term)) offenders.push(`${route} :: ${term}`);
        });
      });
    });
    cy.then(() => {
      expect(offenders, offenders.join("; ")).to.deep.equal([]);
    });
  });
});
