"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { BrandMark, BrandWordmark } from "@/components/ui/BrandLogo";
import { LaunchBadge } from "@/components/ui/LaunchBadge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { APP_URL, appSignupUrl, NEW_TAB } from "@/lib/site";

/*
 * These labels must be the words the destination uses.
 *
 * They were not. The menu named six features — "Backlog Scoring", "Monte
 * Carlo Simulation", "AI Executive Summary", "Epic Forecasting", "Team
 * Benchmarking" — of which exactly one, Pressure Index, matched a card in the
 * section every one of them scrolls to. A visitor clicked "Monte Carlo
 * Simulation", landed on #features, and had to work out that it is the card
 * headed "Completion Probability". The Portfolio Simulator, meanwhile, was in
 * neither menu despite being the Team-tier flagship with its own section:
 * #88 fixed the footer and left the nav.
 *
 * Each label below is a features.tsx card title, except Portfolio Simulator,
 * which has its own section and its own anchor. Renaming a card means
 * renaming it here.
 */
const PRODUCT_LINKS = [
  { label: "Portfolio Simulator",     href: "/#portfolio" },
  { label: "Priority Score",          href: "/#features" },
  { label: "Completion Probability",  href: "/#features" },
  { label: "Pressure Index",          href: "/#features" },
  { label: "Stakeholder Briefing",    href: "/#features" },
  { label: "Delivery ROI Calculator", href: "/#features" },
  // Not built (Gate 6 G6-03). features.tsx calls it "Performance Benchmarks"
  // and the roadmap now uses the same name; this was "Team Benchmarking",
  // making three names for one thing that does not exist.
  { label: "Performance Benchmarks",  href: "/#features", soon: true },
];

const COMPANY_LINKS = [
  { label: "About",     href: "/about" },
  { label: "Our Story", href: "/ourstory" },
  { label: "Blog",      href: "/blog" },
  { label: "Careers",   href: "/careers" },
  { label: "Security",  href: "/security" },
  { label: "Contact",   href: "/contact" },
];

const NAV_LINKS = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Pricing",      href: "/#pricing" },
];

export function Nav() {
  const [scrolled, setScrolled]       = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-200",
        scrolled ? "nav-frosted" : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-content px-6 h-16 flex items-center justify-between">
        {/* Logo, with the launch badge tucked under the wordmark.
            Column rather than a row so the badge sits BELOW the mark; the
            header stays h-16 because both rows use leading-none and the badge
            is 10px. `pl-[36px]` lines the badge up with the wordmark's left
            edge rather than the icon's, so it reads as attached to the word
            "SprintHelm" and not floating under the logo square. */}
        <a href="/" className="flex flex-col justify-center gap-[7px] text-text-primary font-bold text-lg">
          <span className="flex items-center gap-2 leading-none">
            <BrandMark size={28} />
            <BrandWordmark />
          </span>
          {/* `pl-9` lines the badge up with the wordmark's left edge rather
              than the icon's, so it reads as attached to the word
              "SprintHelm" and not floating under the logo square. The gap is
              7px rather than 4: at 4 the badge crowded the wordmark's
              descenders. Both rows stay leading-none so the header holds at
              h-16 — a spec asserts that, because growing the nav shifts the
              hero down on every page. */}
          <LaunchBadge className="self-start pl-9" />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {/* Product dropdown */}
          <div className="relative">
            <button
              className="flex items-center gap-1 text-text-secondary hover:text-text-primary transition-colors duration-200 text-sm"
              onMouseEnter={() => setProductOpen(true)}
              onMouseLeave={() => setProductOpen(false)}
            >
              Product <ChevronDown size={14} className={cn("transition-transform duration-200", productOpen && "rotate-180")} />
            </button>
            <AnimatePresence>
              {productOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-full mt-2 w-56 rounded-lg bg-bg-surface border border-border-subtle shadow-elevated py-2"
                  onMouseEnter={() => setProductOpen(true)}
                  onMouseLeave={() => setProductOpen(false)}
                >
                  {PRODUCT_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="flex items-center justify-between px-4 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors duration-150"
                    >
                      {link.label}
                      {link.soon && (
                        <span className="text-label text-text-disabled bg-bg-elevated px-1.5 py-0.5 rounded">
                          Soon
                        </span>
                      )}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Company dropdown */}
          <div className="relative">
            <button
              className="flex items-center gap-1 text-text-secondary hover:text-text-primary transition-colors duration-200 text-sm"
              onMouseEnter={() => setCompanyOpen(true)}
              onMouseLeave={() => setCompanyOpen(false)}
            >
              Company <ChevronDown size={14} className={cn("transition-transform duration-200", companyOpen && "rotate-180")} />
            </button>
            <AnimatePresence>
              {companyOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-full mt-2 w-44 rounded-lg bg-bg-surface border border-border-subtle shadow-elevated py-2"
                  onMouseEnter={() => setCompanyOpen(true)}
                  onMouseLeave={() => setCompanyOpen(false)}
                >
                  {COMPANY_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="block px-4 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors duration-150"
                    >
                      {link.label}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a href={`${APP_URL}/login`} {...NEW_TAB} className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-200">
            Sign in
          </a>
          <Button size="sm" asChild>
            <a href={appSignupUrl("free")} {...NEW_TAB}>Start for free</a>
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-text-secondary hover:text-text-primary"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-bg-surface border-t border-border-subtle overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {/* Product links */}
              <p className="text-xs font-semibold text-text-disabled uppercase tracking-wider">Product</p>
              {PRODUCT_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-text-secondary hover:text-text-primary transition-colors duration-150 flex items-center justify-between pl-2"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                  {link.soon && (
                    <span className="text-label text-text-disabled">Soon</span>
                  )}
                </a>
              ))}
              <div className="border-t border-border-subtle" />

              {/* Company links */}
              <p className="text-xs font-semibold text-text-disabled uppercase tracking-wider">Company</p>
              {COMPANY_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-text-secondary hover:text-text-primary transition-colors duration-150 pl-2"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="border-t border-border-subtle" />

              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-text-secondary hover:text-text-primary transition-colors duration-150"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="border-t border-border-subtle" />
              <a href={`${APP_URL}/login`} {...NEW_TAB} className="text-text-secondary hover:text-text-primary transition-colors duration-150">
                Sign in
              </a>
              <Button size="lg" className="w-full" asChild>
                <a href={appSignupUrl("free")} {...NEW_TAB}>Start for free</a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
