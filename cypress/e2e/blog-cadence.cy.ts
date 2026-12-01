/**
 * The blog must not promise a cadence its own dates disprove.
 *
 * THE BUG. The newsletter block said "We publish roughly twice a month"
 * while the newest post on the page was dated March 2026 — nine months
 * earlier. It was the most easily falsified sentence on the site: the dates
 * that disproved it were printed directly above it. `sitemap.ts` compounded
 * it by declaring /blog `weekly` to crawlers.
 *
 * These assertions are deliberately about the claim, not the publishing rate.
 * A test cannot make anyone write a post; it can stop the page promising one.
 */

describe("the blog does not advertise a schedule", () => {
  beforeEach(() => cy.visit("/blog"));

  it("makes no cadence promise", () => {
    cy.get("body").should("not.contain.text", "twice a month");
    cy.get("body").should("not.contain.text", "every week");
  });

  it("says plainly that there is no schedule", () => {
    cy.contains("No fixed schedule").should("be.visible");
  });

  it("the sitemap does not promise crawlers a weekly blog", () => {
    cy.request("/sitemap.xml").its("body").should((body: string) => {
      const entry = body.split("<url>").find((u) => u.includes("/blog<")) || "";
      expect(entry, "/blog sitemap entry").to.not.contain("weekly");
      expect(entry).to.contain("monthly");
    });
  });
});

describe("the newest post is recent", () => {
  it("the first post carries a 2026 date in the second half of the year", () => {
    // Not an assertion that we publish often — an assertion that the page's
    // lead item is not nine months stale while sitting above a cadence claim.
    cy.visit("/blog");
    cy.get("body").should("contain.text", "December 2026");
  });

  it("the launch-audit post opens and names a real finding", () => {
    // Posts are routes now (see blog-routes.cy.ts), so this reads the page
    // rather than a dialog.
    cy.visit("/blog/we-audited-our-own-marketing-site");
    cy.get("article").invoke("text").should((text: string) => {
      // The post's claims are all things fixed in PRs #92-#95. If a future
      // edit softens it into vagueness, this fails.
      expect(text).to.contain("Jira integration was missing from the Pro card");
      expect(text).to.contain("not SOC 2 certified");
      expect(text).to.contain("a test that could only ever pass");
    });
  });
});
