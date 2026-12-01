/**
 * Every statistic on this site must be traceable to a source we can show.
 *
 * THE BUG. The homepage stat bar carried three figures credited to "PMI /
 * State of Product Leadership, 2025" — a report that is not PMI's, and a year
 * PMI has published no Pulse of the Profession for. Of the three, only 45%
 * was traceable to PMI at all. "78% of PMs say stakeholder alignment is their
 * #1 challenge" and "20% miss revenue targets entirely" could not be sourced
 * from anywhere. The problem section repeated the same pair as "(PMI 2025)",
 * and the blog credited the 45% to the Standish Group instead — so one real
 * number had two different attributions on one site.
 *
 * All three figures now come from one table: Figure 2, "Better Project
 * Outcomes", PMI Pulse of the Profession 2021, p.4. Global means for the
 * preceding 12 months:
 *
 *            Met goals  Within budget  On time  Scope creep  Deemed failures
 *   2019        68%          57%         51%        37%           15%
 *   2020        69%          59%         53%        35%           12% (13%)
 *   2021        73%          62%         55%        34%           12%
 *
 * A forecasting product that cites numbers it cannot produce is doing the
 * exact thing it sells against, which is why these are assertions and not a
 * style preference.
 */

const UNSOURCEABLE = [
  "State of Product Leadership",
  "PMI 2025",
  "Standish",
  "miss revenue targets entirely",
  "stakeholder alignment is their #1 challenge",
];

describe("no unsourced or misattributed figures", () => {
  it("the homepage carries none of the retired claims", () => {
    cy.visit("/");
    for (const phrase of UNSOURCEABLE) {
      cy.get("body").should("not.contain.text", phrase);
    }
  });

  it("the blog no longer credits PMI's figure to the Standish Group", () => {
    cy.visit("/blog");
    cy.contains("Why 45% of product launches").click();
    cy.get("dialog[open]").invoke("text").should((text: string) => {
      expect(text).to.contain("Pulse of the Profession 2021");
      // The correction is acknowledged in the post rather than silently made.
      expect(text).to.contain("we had cited the wrong organisation");
    });
  });
});

describe("the citation names the report, the figure and the year", () => {
  beforeEach(() => cy.visit("/"));

  it("credits PMI Pulse of the Profession 2021 and links the PDF", () => {
    cy.contains("Pulse of the Profession 2021")
      .should("have.attr", "href")
      .and("include", "pmi.org");
  });

  it("states the underlying figures, not just the source", () => {
    // 45% is 100 minus PMI's 55% on time, so the footnote has to show the
    // number PMI actually printed or the arithmetic is unverifiable.
    cy.get("body").should("contain.text", "55% of projects completed on time");
    cy.get("body").should("contain.text", "34% experienced scope");
    cy.get("body").should("contain.text", "12% deemed failures");
  });

  it("separates our own measurement from PMI's", () => {
    cy.get("body").should("contain.text", "The fourth is");
    cy.get("body").should("contain.text", "measured on the demo backlog");
  });
});

describe("modelled numbers are labelled as modelled", () => {
  it("the archetype section says so before giving any figure", () => {
    cy.visit("/blog");
    cy.contains("Why 45% of product launches").click();
    cy.get("dialog[open]").invoke("text").should((text: string) => {
      expect(text).to.contain("These are modelled outputs, not observed outcomes");
      expect(text).to.contain("no customer data is involved");
      // The invented precision is gone: 51% / 44% / 31% read as measured.
      expect(text).to.not.contain("Miss rate: 51%");
      expect(text).to.not.contain("Miss rate: 44%");
      expect(text).to.not.contain("Miss rate: 31%");
      expect(text).to.contain("Modelled shortfall");
    });
  });
});

describe("billing options we do not offer are not advertised", () => {
  it("/support does not sell annual billing at a discount", () => {
    // planCatalog.ts has monthlyPriceCents only, and lib/stripe.ts maps one
    // price env var per plan. There is no annual price to discount.
    cy.visit("/support");
    cy.contains("button", "How to upgrade your plan").click();
    cy.get("dialog[open]").invoke("text").should((text: string) => {
      expect(text).to.not.contain("20% discount");
      expect(text).to.contain("no annual billing option today");
    });
  });
});
