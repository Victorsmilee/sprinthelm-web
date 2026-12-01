/** @type {import('next').NextConfig} */

// React 19's dev build uses eval() for debugging aids (e.g. reconstructing
// cross-environment stack traces). It never uses eval() in production, so we
// allow 'unsafe-eval' in the dev CSP only — the production policy below is
// unchanged.
const isDev = process.env.NODE_ENV !== "production";
const scriptSrc = isDev
  ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
  : "script-src 'self' 'unsafe-inline'";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // ── Why 'unsafe-inline' is still here, with the measurements ──────
      //
      // This was raised as "the marketing site should use a nonce like the app
      // does". It was investigated on 2026-12-01 and BOTH standard routes were
      // measured against this site. Neither works, for the same underlying
      // reason: every page here is statically prerendered at build time, and
      // Next bakes its RSC streaming payload into that HTML as inline
      // <script> tags.
      //
      //   NONCE. A nonce must be minted per request and appear BOTH in the
      //   header and on each inline tag. Tested with real middleware setting
      //   `script-src 'self' 'nonce-…' 'strict-dynamic'`: the header arrived
      //   correctly and 0 of 21 inline scripts on /blog carried the attribute,
      //   because the HTML was written once at build time and the nonce is
      //   new on every request. Every inline script would be blocked and no
      //   page would hydrate. The app repo can use a nonce precisely because
      //   it is auth-gated and dynamically rendered; this site is not.
      //
      //   HASHES. The inline payloads ARE fixed at build time, so they can be
      //   hashed. Measured across the built output: 443 inline script tags,
      //   313 UNIQUE sha256 hashes over 28 pages, only 24 of them shared. A
      //   single global header would carry ~16KB of hashes on every response;
      //   per-page headers would need a generated 28-rule map rebuilt on every
      //   content change, and when it drifted the failure mode is every page
      //   silently blank. That is a worse risk than the one it removes.
      //
      // Making every page dynamic to earn a nonce would trade the CDN for a
      // policy improvement that does not match this site's actual threat
      // model: there is no user-generated content anywhere. Every
      // dangerouslySetInnerHTML block (docs, support, blog) renders authored
      // static strings from this repo, and the two forms POST outward without
      // rendering anything back.
      //
      // So the policy is hardened everywhere it CAN be, below, and this
      // directive is documented rather than quietly left alone. Revisit if the
      // site ever renders anything a visitor supplied.
      //
      // 'unsafe-eval' is dev-only (see scriptSrc above).
      scriptSrc,
      // Tailwind and Next both emit inline style attributes; same build-time
      // constraint as scripts, and style injection is not script execution.
      "style-src 'self' 'unsafe-inline'",
      // Plugin content executes script and is a real XSS vector. Without this
      // it fell back to default-src 'self', which ALLOWS a same-origin object
      // or embed. Nothing on this site uses either.
      "object-src 'none'",
      // No page embeds an iframe. Stated rather than inherited, so adding one
      // is a deliberate CSP edit.
      "frame-src 'none'",
      "worker-src 'self'",
      "manifest-src 'self'",
      "media-src 'self'",
      // All images are local (/public) or the origin-generated OG card; there
      // are no remote image hosts, so scope img-src to self + data: (inline
      // SVGs) rather than a blanket https: (Security audit M1).
      "img-src 'self' data:",
      "font-src 'self' data:",
      // formspree.io is the survey backend (see components/survey/SurveyForm.tsx).
      "connect-src 'self' https://formspree.io",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self' https://formspree.io",
      // Nothing here is served over http, but this turns a stray http:// in a
      // future edit into an upgraded request rather than mixed content.
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

const nextConfig = {
  images: {
    remotePatterns: [],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
