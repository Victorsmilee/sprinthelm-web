import { sitemapPaths } from "../support/routes";
/**
 * SEO — structured data, canonical, and Open Graph.
 *
 * Guards the technical-SEO foundation: JSON-LD schema emission, an absolute
 * canonical, and an absolute OG image (the latter two only resolve because
 * `metadataBase` is set). These are invisible in the UI, so without a test they
 * regress silently the next time metadata is touched.
 */

type LdBlock = { "@type"?: string; mainEntity?: unknown[] };

function parseLdBlocks(els: JQuery<HTMLElement>): LdBlock[] {
  return [...els]
    .map((el) => {
      try {
        return JSON.parse(el.textContent || "null") as LdBlock;
      } catch {
        return null;
      }
    })
    .filter((b): b is LdBlock => b !== null);
}

describe("SEO — homepage structured data & metadata", () => {
  beforeEach(() => cy.visit("/"));

  it("emits Organization, WebSite, SoftwareApplication and FAQPage JSON-LD", () => {
    cy.get('script[type="application/ld+json"]').then((els) => {
      const types = parseLdBlocks(els).map((b) => b["@type"]);
      expect(types).to.include.members([
        "Organization",
        "WebSite",
        "SoftwareApplication",
        "FAQPage",
      ]);
    });
  });

  it("FAQPage markup carries the real questions (not an empty stub)", () => {
    cy.get('script[type="application/ld+json"]').then((els) => {
      const faq = parseLdBlocks(els).find((b) => b["@type"] === "FAQPage");
      expect(faq, "FAQPage block exists").to.not.be.undefined;
      expect(faq?.mainEntity?.length ?? 0).to.be.greaterThan(6);
    });
  });

  it("has an absolute canonical on the marketing origin", () => {
    // Root canonical renders as the bare origin (no trailing slash), deeper
    // pages add a path — so match the origin without requiring a following "/".
    cy.get('link[rel="canonical"]')
      .should("have.attr", "href")
      .and("match", /^https:\/\/sprinthelm\.com(\/|$)/);
  });

  it("every page canonicalises to ITSELF, not to the homepage", () => {
    /*
     * THE BUG THIS EXISTS FOR, and the reason the test above was not enough.
     *
     * app/layout.tsx sets `alternates: { canonical: "/" }`. Next INHERITS
     * metadata, so every page that did not override it emitted
     * <link rel="canonical" href="https://sprinthelm.com"> — telling Google
     * that /docs, /support, /roadmap, /security, /pricing and every other
     * subpage was a duplicate of the home page and should not be indexed
     * separately.
     *
     * That is the most damaging SEO defect a site can ship: it does not look
     * broken, nothing errors, and it quietly suppresses every page but one.
     * It shipped alongside the PR that ADDED canonicals, and the assertion
     * above passed throughout, because it only ever loaded "/".
     *
     * Read from the sitemap so a new page cannot be added without one.
     */
    const offenders: string[] = [];

    sitemapPaths().each((route: string) => {
      cy.visit(route);
      cy.get('link[rel="canonical"]')
        .should("have.attr", "href")
        .then((href) => {
          const expected =
            route === "/" ? "https://sprinthelm.com" : `https://sprinthelm.com${route}`;
          if (String(href) !== expected) {
            offenders.push(`${route} → ${href} (expected ${expected})`);
          }
        });
    });

    cy.then(() => {
      expect(
        offenders,
        "pages whose canonical points somewhere else: " + JSON.stringify(offenders, null, 2),
      ).to.deep.equal([]);
    });
  });

  it("no two pages share a title or description", () => {
    // Duplicate titles across pages is the other half of the same problem:
    // Google folds near-identical results together. Titles and descriptions
    // are already per-page, so this pins them that way.
    const titles = new Map<string, string>();
    const descriptions = new Map<string, string>();

    sitemapPaths().each((route: string) => {
      cy.visit(route);
      cy.title().then((title) => {
        titles.set(route, title);
      });
      cy.get('meta[name="description"]')
        .should("have.attr", "content")
        .then((content) => {
          descriptions.set(route, String(content));
        });
    });

    cy.then(() => {
      for (const [label, map] of [
        ["title", titles],
        ["description", descriptions],
      ] as const) {
        const seen = new Map<string, string[]>();
        for (const [route, value] of map) {
          seen.set(value, [...(seen.get(value) ?? []), route]);
        }
        const dupes = [...seen.entries()].filter(([, routes]) => routes.length > 1);
        expect(dupes, `routes sharing a ${label}: ` + JSON.stringify(dupes)).to.deep.equal([]);
      }
    });
  });

  it("has an absolute Open Graph image", () => {
    cy.get('meta[property="og:image"]')
      .first()
      .should("have.attr", "content")
      .and("match", /^https:\/\/sprinthelm\.com\//);
  });
});

describe("the sitemap's lastmod is trustworthy or absent", () => {
  /*
   * THE BUG THIS EXISTS FOR. Every URL shared one timestamp — `new Date()` at
   * build time — so a deploy that changed one word of pricing copy told Google
   * that the Terms, the DPA and every blog post had all been modified at the
   * same instant. Google ignores lastmod it finds unreliable, and an
   * unreliable value can discredit the whole file, so a field that is wrong on
   * every row is worse than an absent one.
   *
   * Posts now carry their real publication date; everything else omits it.
   */
  it("does not stamp every URL with the same instant", () => {
    cy.request("/sitemap.xml").its("body").should((body: string) => {
      const stamps = (String(body).match(/<lastmod>([^<]+)<\/lastmod>/g) || []).map((s) =>
        s.replace(/<\/?lastmod>/g, ""),
      );
      if (stamps.length === 0) return; // omitting it entirely is also valid
      const unique = new Set(stamps);
      expect(
        unique.size,
        `every lastmod is identical (${[...unique][0]}), which reads as a build artefact`,
      ).to.be.greaterThan(1);
    });
  });

  it("carries no lastmod dated in the future", () => {
    // A future date is the other way to get the field distrusted.
    cy.request("/sitemap.xml").its("body").should((body: string) => {
      const stamps = (String(body).match(/<lastmod>([^<]+)<\/lastmod>/g) || []).map((s) =>
        s.replace(/<\/?lastmod>/g, ""),
      );
      const tomorrow = Date.now() + 86_400_000;
      const future = stamps.filter((s) => new Date(s).getTime() > tomorrow);
      expect(future, `lastmod values in the future: ${JSON.stringify(future)}`).to.deep.equal([]);
    });
  });

  it("gives every blog post a real lastmod", () => {
    // Posts are the one set of URLs whose date we genuinely know, so they must
    // carry it — otherwise the field is absent everywhere and we have lost a
    // true signal rather than removed a false one.
    cy.request("/sitemap.xml").its("body").should((body: string) => {
      const urls = String(body).split("<url>").filter((b) => b.includes("/blog/"));
      const postBlocks = urls.filter((b) => !b.includes("<loc>https://sprinthelm.com/blog</loc>"));
      expect(postBlocks.length, "blog post entries").to.be.greaterThan(5);
      for (const block of postBlocks) {
        expect(block, "post entry must carry a lastmod").to.contain("<lastmod>");
      }
    });
  });
});
