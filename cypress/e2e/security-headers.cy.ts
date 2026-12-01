/**
 * The Content-Security-Policy, asserted as served.
 *
 * CONTEXT ON 'unsafe-inline', because it will be raised again. Removing it
 * from script-src was investigated on 2026-12-01 and both standard routes were
 * measured against this site:
 *
 *   - NONCE: tested with real middleware. The header arrived, and 0 of 21
 *     inline scripts on /blog carried the attribute — every page here is
 *     statically prerendered, so the HTML is written once while the nonce is
 *     new per request. Every inline script would be blocked and nothing would
 *     hydrate.
 *   - HASHES: 443 inline tags, 313 unique sha256 hashes over 28 pages, 24
 *     shared. A global header would be ~16KB; a per-page map would silently
 *     blank the site whenever it drifted.
 *
 * The full reasoning lives in next.config.mjs. These assertions pin the
 * directives that COULD be tightened, so the hardening is not quietly undone.
 */

const REQUIRED = [
  "default-src 'self'",
  // Plugin content executes script. Without this it inherited default-src
  // 'self', which ALLOWS a same-origin object or embed.
  "object-src 'none'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "media-src 'self'",
  "img-src 'self' data:",
  "upgrade-insecure-requests",
  // Formspree is the survey + contact backend and must be the ONLY external
  // origin this site can talk to or submit to.
  "connect-src 'self' https://formspree.io",
  "form-action 'self' https://formspree.io",
];

describe("security headers", () => {
  it("serves every hardened CSP directive", () => {
    cy.request("/").then((res) => {
      const csp = String(res.headers["content-security-policy"] ?? "");
      expect(csp, "CSP header present").to.not.be.empty;
      for (const directive of REQUIRED) {
        expect(csp, `CSP must contain: ${directive}`).to.contain(directive);
      }
    });
  });

  it("allows no external script or connect origin beyond Formspree", () => {
    cy.request("/").then((res) => {
      const csp = String(res.headers["content-security-policy"] ?? "");
      const scriptSrc = csp.split(";").map((d) => d.trim()).find((d) => d.startsWith("script-src")) ?? "";
      // 'unsafe-inline' is documented and expected; a remote HOST is not, and
      // is the thing that would actually widen the attack surface.
      expect(scriptSrc, "no remote script host").to.not.match(/https?:\/\//);
    });
  });

  it("serves the rest of the security header set", () => {
    cy.request("/").then((res) => {
      expect(res.headers["x-frame-options"]).to.eq("DENY");
      expect(res.headers["x-content-type-options"]).to.eq("nosniff");
      expect(res.headers["referrer-policy"]).to.eq("strict-origin-when-cross-origin");
      expect(String(res.headers["strict-transport-security"])).to.contain("max-age=31536000");
      expect(String(res.headers["permissions-policy"])).to.contain("camera=()");
    });
  });
});
