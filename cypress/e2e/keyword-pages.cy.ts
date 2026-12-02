/**
 * The keyword-targeted pages exist, are reachable, and carry the markup that
 * makes them rankable.
 *
 * WHY THESE PAGES. An audit of the site's SEO found the infrastructure
 * complete — metadata, JSON-LD, sitemap, robots, OG cards — and the gap in
 * content: no landing page for the product category at all, and literally
 * zero mentions of "burndown" anywhere in the repo, despite "burndown charts
 * vs monte carlo" being a named target query.
 *
 * ON THE CATEGORY NAME. An SEO plan proposed targeting the phrase "delivery
 * decision intelligence". The "product has one name" block in
 * no-historical-learning.cy.ts lists that phrase as RETIRED in favour of
 * "Delivery & Portfolio Intelligence", and the first draft of this page
 * tripped exactly that assertion. Chasing search volume with a name the
 * product has moved away from would undo a deliberate decision, so the page
 * uses the canonical term and targets the descriptive queries instead.
 */

describe("the delivery & portfolio intelligence landing page", () => {
  beforeEach(() => cy.visit("/delivery-portfolio-intelligence"));

  it("renders with its own canonical and title", () => {
    cy.get("h1").should("contain.text", "Delivery & portfolio intelligence");
    cy.get('link[rel="canonical"]')
      .should("have.attr", "href", "https://sprinthelm.com/delivery-portfolio-intelligence");
    cy.title().should("include", "Delivery & Portfolio Intelligence");
  });

  it("emits FAQPage schema whose questions match the visible page", () => {
    // Google penalises schema that does not appear on the page, so the two
    // must agree rather than the schema being a separate, richer copy.
    cy.get('script[type="application/ld+json"]').then(($els) => {
      const blocks = [...$els].map((e) => JSON.parse(e.textContent || "{}"));
      const faq = blocks.find((b) => b["@type"] === "FAQPage");
      expect(faq, "FAQPage block").to.exist;
      const questions: string[] = faq.mainEntity.map((q: { name: string }) => q.name);
      expect(questions.length).to.be.greaterThan(4);
      cy.get("dt").then(($dts) => {
        const visible = [...$dts].map((d) => (d.textContent || "").trim());
        for (const q of questions) {
          expect(visible, `"${q}" must also be visible on the page`).to.include(q);
        }
      });
    });
  });

  it("cites PMI rather than asserting the statistic", () => {
    cy.contains("55% of projects completed on time").should("exist");
    cy.get('a[href*="pmi.org"]').should("exist");
  });

  it("is reachable from the footer, so it is not orphaned", () => {
    cy.visit("/");
    cy.get('footer a[href="/delivery-portfolio-intelligence"]').should("exist");
  });

  it("is in the sitemap", () => {
    cy.request("/sitemap.xml")
      .its("body")
      .should("contain", "/delivery-portfolio-intelligence");
  });

  it("offers a free CTA and the no-account demo", () => {
    cy.get('a[data-track-location="dpi_page"][href*="plan=free"]').should("exist");
    cy.get('a[data-track-location="dpi_page"][href="/demo"]').should("exist");
  });
});

describe("the burndown vs Monte Carlo comparison post", () => {
  const SLUG = "/blog/burndown-charts-vs-monte-carlo-simulation";

  it("renders as its own indexable page", () => {
    cy.visit(SLUG);
    cy.get("h1").should("contain.text", "Burndown charts vs Monte Carlo");
    cy.get('link[rel="canonical"]').should("have.attr", "href").and("include", SLUG);
  });

  it("actually contains the comparison, not just the title", () => {
    cy.visit(SLUG);
    cy.get("article").invoke("text").should((text: string) => {
      // The table is the part that earns the link, so assert its content.
      expect(text).to.contain("Are we behind today?");
      expect(text).to.contain("Will we finish by the date?");
      // And the honest framing: this is not a replacement argument.
      expect(text).to.contain("Use both");
    });
  });

  it("links onward to the category page and the methodology", () => {
    // Internal links are how a post that attracts links passes authority to
    // the page that converts.
    cy.visit(SLUG);
    cy.get('article a[href="/delivery-portfolio-intelligence"]').should("exist");
    cy.get('article a[href="/#methodology"]').should("exist");
  });

  it("is the newest post on the index", () => {
    cy.visit("/blog");
    cy.get('a[href^="/blog/"]').first().should("contain.text", "Burndown charts vs Monte Carlo");
  });
});
