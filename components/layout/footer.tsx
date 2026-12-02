import { InstagramIcon, LinkedinIcon } from "@/components/ui/social-icons";
import { BrandMark, BrandWordmark } from "@/components/ui/BrandLogo";
import { SOCIAL_LINKS, NEW_TAB } from "@/lib/site";

const PRODUCT_LINKS = [
  // The Portfolio Simulator leads this column because it is the Team-tier
  // flagship and the thing this site argues hardest for, yet it was the one
  // product surface missing from the footer entirely: five smaller features
  // were listed and the headline one was not. It gets its own anchor rather
  // than pointing at /#features, because it has a section of its own.
  //
  // The rest now use the features.tsx card titles verbatim — see the comment
  // on nav.tsx's copy of this list for why. Keep the two in step.
  { label: "Portfolio Simulator",     href: "/#portfolio" },
  { label: "Priority Score",          href: "/#features" },
  { label: "Completion Probability",  href: "/#features" },
  { label: "Pressure Index",          href: "/#features" },
  { label: "Stakeholder Briefing",    href: "/#features" },
  { label: "Delivery ROI Calculator", href: "/#features" },
  // Not built (G6-03). One name across menus, features section and roadmap.
  { label: "Performance Benchmarks",  href: "/#features", soon: true },
  // Was "/#demo", the homepage section, because the /demo route did not exist
  // on main yet and a footer link 404ing on every page is worse than a shallow
  // one. It shipped in #84, so this is now the real page.
  // The demo is a tool used alongside the pitch, so it opens in its own
  // tab like the app CTAs do. `newTab` is read by the renderer below.
  { label: "See it on sample data",  href: "/demo", newTab: true },
  // An unlinked page is an unranked page: internal links are how authority
  // reaches it, and /help/jira-integration spent six months proving the
  // opposite. Sits under Product because it explains what the product is.
  { label: "What is delivery intelligence?", href: "/delivery-portfolio-intelligence" },
  { label: "Pricing",                href: "/#pricing" },
  { label: "Roadmap",                href: "/roadmap" },
];

const COMPANY_LINKS = [
  { label: "About",    href: "/about" },
  // The nav's Company dropdown has had six links and the footer five since
  // /ourstory shipped. The founder story is the page that does the most work
  // on a site with no logos and no customer quotes, and it was reachable only
  // from a hover menu.
  { label: "Our Story", href: "/ourstory" },
  { label: "Blog",     href: "/blog" },
  { label: "Careers",  href: "/careers" },
  { label: "Security", href: "/security" },
  { label: "Contact",  href: "/contact" },
];

const SUPPORT_LINKS = [
  { label: "Documentation",              href: "/docs" },
  { label: "Help Centre",               href: "/support" },
  { label: "Privacy Policy",            href: "/privacy" },
  { label: "Terms of Service",          href: "/terms" },
  { label: "Data Processing Agreement", href: "/dpa", enterprise: true },
];

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-primary">
      <div className="mx-auto max-w-content px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Column 1 — Brand */}
          <div className="flex flex-col gap-4">
            <a href="/" className="flex items-center gap-2 text-text-primary font-bold text-lg">
              <BrandMark size={28} />
              <BrandWordmark />
            </a>
            <p className="text-caption text-text-secondary leading-relaxed">
              Built for engineering teams who refuse to plan blind.
            </p>
            <div className="flex items-center gap-3 mt-2">
              {/*
                GitHub and X were here and are not our accounts — both 404'd,
                from the one place a visitor checks to see whether a company is
                real. Driven off SOCIAL_LINKS now so the footer and the
                Organization `sameAs` cannot disagree about which profiles
                exist.
              */}
              {SOCIAL_LINKS.map(({ href, label, icon }) => {
                const Icon = icon === "instagram" ? InstagramIcon : LinkedinIcon;
                return (
                  <a
                    key={href}
                    href={href}
                    {...NEW_TAB}
                    aria-label={`SprintHelm on ${label}`}
                    className="text-text-disabled hover:text-text-secondary transition-colors duration-200"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2 — Product */}
          <div>
            <h4 className="text-label text-text-secondary uppercase tracking-wider mb-4">Product</h4>
            <ul className="flex flex-col gap-3">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...("newTab" in link && link.newTab ? NEW_TAB : {})}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-150 flex items-center gap-2"
                  >
                    {link.label}
                    {link.soon && (
                      <span className="text-label text-text-disabled bg-bg-elevated px-1.5 py-0.5 rounded">
                        Soon
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Company */}
          <div>
            <h4 className="text-label text-text-secondary uppercase tracking-wider mb-4">Company</h4>
            <ul className="flex flex-col gap-3">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Support & Legal */}
          <div>
            <h4 className="text-label text-text-secondary uppercase tracking-wider mb-4">Support &amp; Legal</h4>
            <ul className="flex flex-col gap-3">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-150 flex items-center gap-2"
                  >
                    {link.label}
                    {link.enterprise && (
                      <span className="text-label text-text-disabled bg-bg-elevated px-1.5 py-0.5 rounded">
                        Enterprise
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border-subtle mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-caption text-text-disabled">
            © 2026 SprintHelm
          </p>
          <p className="text-caption text-text-disabled">
            Developed and operated by Eben EIO Global OÜ
          </p>
        </div>
      </div>
    </footer>
  );
}
