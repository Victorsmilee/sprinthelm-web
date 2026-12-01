/**
 * "Free" must never mean "card required".
 *
 * THE BUG THIS EXISTS FOR. The site used one word for two different offers:
 *
 *   - the Free plan: no card, never expires, sprint planner only
 *   - the 7-day trial on Pro/Team: takes a card on day zero, charges on day 7
 *
 * Every CTA said "free". "Try for free" went to the Free plan; "Start 7-day
 * free trial" went to a card form. Both are defensible in isolation and
 * together they taught visitors that "free" on this site is unreliable, which
 * is the one thing a pricing page cannot afford.
 *
 * Worse, it mis-routed the most interested people: the Portfolio Simulator is
 * Team-only, so anyone persuaded by the portfolio section or the /demo page
 * who clicked a generic free CTA landed on the single plan where that feature
 * is locked.
 *
 * Two invariants, asserted against the rendered DOM rather than the source,
 * because the label and the href are written in different places and it is
 * their COMBINATION that misleads.
 */

import { sitemapPaths } from "../support/routes";

/** Paid trials. app/signup/page.tsx resolves anything else to the Free plan. */
const PAID = /[?&]plan=(pro|team)\b/;

/** Words a visitor reads as "this costs nothing and takes nothing from me". */
const SAYS_FREE = /\bfree\b|no card|no credit card|no payment card/i;

type Cta = { text: string; href: string };

function ctas(): Cypress.Chainable<Cta[]> {
  return cy.get("a[href]").then(($as) =>
    [...$as]
      .map((a) => ({
        text: (a.innerText || a.textContent || "").replace(/\s+/g, " ").trim(),
        href: a.getAttribute("href") || "",
      }))
      .filter((c) => /signup/.test(c.href)),
  );
}

describe("no CTA promises free and delivers a card form", () => {
  /*
   * Every public page, read from /sitemap.xml at run time rather than from a
   * list kept here. The first version of this spec named five routes, which
   * made it the thing it was written to prevent: coverage that stops growing.
   * A new page with a mislabelled CTA would have passed because the array did
   * not mention it. Any public page must be in the sitemap anyway or search
   * engines never see it, so the list is maintained for a reason nobody
   * forgets.
   */
  it("every signup CTA whose label says \"free\" goes to the Free plan", () => {
    const offenders: Array<Cta & { route: string }> = [];
    let seen = 0;

    sitemapPaths().each((route: string) => {
      cy.visit(route);
      ctas().then((list) => {
        seen += list.length;
        list
          .filter((c) => SAYS_FREE.test(c.text) && PAID.test(c.href))
          .forEach((c) => offenders.push({ ...c, route }));
      });
    });

    cy.then(() => {
      expect(seen, "found signup CTAs across the site").to.be.greaterThan(0);
      expect(
        offenders,
        'these say "free" but start a card-required trial: ' + JSON.stringify(offenders),
      ).to.deep.equal([]);
    });
  });

  it("no paid-trial CTA uses the word \"free\" in its label", () => {
    const offenders: Array<Cta & { route: string }> = [];

    sitemapPaths().each((route: string) => {
      cy.visit(route);
      ctas().then((list) => {
        list
          .filter((c) => PAID.test(c.href) && /\bfree\b/i.test(c.text))
          .forEach((c) => offenders.push({ ...c, route }));
      });
    });

    cy.then(() => {
      expect(
        offenders,
        "paid-trial buttons must name the plan, not say \"free\": " + JSON.stringify(offenders),
      ).to.deep.equal([]);
    });
  });
});

describe("the Team-only Portfolio is not sold through a Free CTA", () => {
  it("the portfolio section offers both the no-account demo and a named Team trial", () => {
    cy.visit("/");
    cy.get('a[data-track-location="portfolio_section"]').then(($as) => {
      const hrefs = [...$as].map((a) => a.getAttribute("href") || "");
      // The demo needs no account; the trial is explicitly Team.
      expect(hrefs.some((h) => h === "/demo"), "demo CTA present").to.be.true;
      expect(hrefs.some((h) => /plan=team/.test(h)), "Team trial CTA present").to.be.true;
      // And crucially NOT the Free plan, where portfolio_view is locked.
      expect(hrefs.some((h) => /plan=free/.test(h)), "no Free CTA here").to.be.false;
    });
  });

  it("the /demo page routes the portfolio ask to Team and the planner ask to Free", () => {
    cy.visit("/demo");
    cy.get('a[data-track-location="demo_page"][href*="plan=team"]').should("exist");
    cy.get('a[data-track-location="demo_page"][href*="plan=free"]')
      .should("exist")
      // The free option must say what is free: the planner, not this page.
      .and("contain.text", "sprint planner");
  });

  it("states that the free plan does not include the portfolio", () => {
    cy.visit("/demo");
    cy.contains("sprint planner is genuinely free").should("exist");
  });
});

describe("the pricing table separates the two offers", () => {
  beforeEach(() => cy.visit("/"));

  it("the Free card promises no card; the paid cards name their plan", () => {
    cy.contains("a", "Start free, no card").should("have.attr", "href").and("include", "plan=free");
    cy.contains("a", "Start 7-day Pro trial").should("have.attr", "href").and("include", "plan=pro");
    cy.contains("a", "Start 7-day Team trial").should("have.attr", "href").and("include", "plan=team");
  });

  it("says in prose that the paid trial takes a card and Free does not", () => {
    cy.contains("Free needs no card and never expires").should("exist");
    cy.contains("does take a card up front").should("exist");
  });
});
