"use client";

import Reveal from "@/components/motion/Reveal";
import { Check, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { appSignupUrl, NEW_TAB } from "@/lib/site";

const CONTACT_SALES_HREF = "mailto:hello@sprinthelm.com";
/**
 * Signup URL for a given tier.
 *
 * The `?plan=` param is NOT decoration — app/signup/page.tsx reads it and
 * renders a plan-specific page (heading, trial badge, price line, the three
 * headline features). Without it the page falls back to `free`, so a customer
 * who clicked "Start 7-day free trial" on the Pro card landed on "Get started
 * free / Free forever / No credit card required" and had to work out for
 * themselves that they were in the wrong place. That was the state of the
 * live funnel until 2026-08-06.
 *
 * The app accepts exactly `pro` | `team`; anything else resolves to `free`.
 */
function signupHref(tier: string): string {
  const plan = tier.toLowerCase();
  const param = plan === "pro" || plan === "team" ? plan : "free";
  return appSignupUrl(param);
}

const TIERS = [
  {
    name: "Free",
    // "Run unlimited simulations" was the one false line left on this card:
    // monte_carlo_full is free:false, so Free gets the scoring engine and the
    // Pressure Index colour band, not the full simulation. The FAQ has said so
    // all along, which made the card and the FAQ disagree.
    tagline: "Plan one sprint at a time, as often as you like. No card, no expiry.",
    price: "€0",
    priceNote: "forever",
    popular: false,
    features: [
      "Backlog CSV (up to 15 tickets)",
      "Priority scoring engine (full access)",
      "Complexity risk badges (flags high-risk tickets)",
      "Capacity + overflow selection",
      "ROI Calculator (value + team cost + net profit/loss)",
      "Pressure Index (colour band only)",
      // Was "1 team workspace". No org/seat/workspace model exists anywhere in
      // the schema, which is exactly why the 2026-08-04 pass deleted the same
      // claim from the Team and Enterprise cards (see the comments below). It
      // survived here. Replaced with the Free cap that is actually enforced:
      // sprint_history free = 3.
      "3 saved sprint records",
      "Community support",
    ],
  },
  {
    name: "Pro",
    tagline: "Full access. Ship on time, every cycle.",
    price: "€9",
    listPrice: "€19",
    founding: true,
    priceNote: "per month, excl. VAT",
    popular: false,
    features: [
      "Unlimited backlog scoring",
      "Pressure Index (full score + history)",
      "Monte Carlo simulation (full access)",
      "Estimation risk scoring (adjusted effort + simulation impact)",
      "Sprint Health Check",
      // No seat model exists in the app (no org/invite/membership table).
      "Team Composition modelling by role and seniority",
      "Team Composition Change Scenarios",
      "AI Executive Summary (50 / month)",
      "Project Completion Forecaster",
      "PRD Template Generator (15 / month)",
      "PRD Upload & Ticket Extraction (20 / month)",
      // Jira is Pro+ in TIER_GATE_MAP (jira_integration.pro = true); the FAQ,
      // /docs and /help all say Pro+. Listing it only on Team under-sold Pro.
      "Jira integration (backlog import)",
      "PDF + TXT export",
      // "benchmark label" dropped: no benchmarking exists in the product.
      "Sprint ROI Calculator",
      // Support promise reworded to something one team can actually staff.
      "Email support, 48 to 72 hours",
    ],
  },
  {
    name: "Team",
    tagline: "Every project's delivery risk on one screen, including the Portfolio Simulator.",
    price: "€19.99",
    listPrice: "€49",
    founding: true,
    priceNote: "per month, excl. VAT",
    popular: true,
    features: [
      "Everything in Pro",
      "Portfolio Simulator (capacity + consequence across every project)",
      "AI Executive Summary (200 / month)",
      // PRD_MONTHLY_CAP in app/api/sprint/extract-prd/route.ts is a FLAT 20 for
      // every paid plan (PO decision 2026-07-03); only internal admin emails
      // bypass it. This said 100, which Terms §4 turned into a contract term we
      // could not meet. Corrected to the enforced number.
      "PRD Ticket Extraction (20 / month)",
      "Board-ready PDF report",
      // Jira moved to the Pro card (it is Pro+); Team inherits it via
      // "Everything in Pro". Still one-way backlog import only, never claim
      // bidirectional sync until it exists.
      "Priority email support",
    ],
    // Removed 2026-08-04 (launch truth pass) — purchasable copy with nothing
    // behind it. Each returns only when the feature ships:
    //   "Estimation risk across all teams in the Portfolio Simulator" — the
    //     Portfolio is single-team by design.
    //   "Up to 5 team workspaces (8 seats each)" — no org/seat/workspace model
    //     exists anywhere in the app's schema.
    //   "ROI Calculator (multi-sprint trend)" — not implemented.
    //   "Slack notifications" — not implemented.
    //   "Role-based access (admin / member)" — G3-04, not started.
    //   "live chat support" — no live-chat channel exists.
  },
  {
    name: "Enterprise",
    tagline: "Company-wide delivery decision intelligence with a named contact and a direct line to us.",
    price: "Custom",
    priceNote: "annual contract, from €12,000/yr",
    popular: false,
    features: [
      "Everything in Team",
      // "Unlimited ... extractions" was false: extract-prd enforces a flat 20
      // for every paid plan, Enterprise included. Only the AI summary quota is
      // uncapped here; extraction inherits Team's published 20.
      "Unlimited AI summaries",
      "Pressure Index webhook alerts",
      "Security questionnaires + signed DPA",
      "Dedicated support contact",
    ],
    // Removed 2026-08-04 (launch truth pass). This card sits next to a payment
    // decision, so it lists only what we can hand over today. Roadmap and
    // compliance commitments belong on /security with dates against them:
    //   "SOC 2 Type II compliance + audit logs" — not certified (G9-01 not
    //     started). Claiming a certification we do not hold is a legal
    //     exposure, not a copy nit.
    //   "SSO / SAML + full RBAC" — not built.
    //   "All integrations (Linear, GitHub, Azure DevOps)" — only Jira exists,
    //     and it is already a Team line.
    //   "AI Benchmarking & Intelligence" — does not exist.
    //   "BYOK" — not built.
    //   "Branded board-ready PDF report" / "Estimation risk breakdown in board
    //     PDF" — lib/boardPdf.ts has no branding and no such breakdown.
    //   "Custom scoring weight configuration" — real, but every plan already
    //     has it, so it was never an Enterprise differentiator.
    //   "Unlimited team workspaces" — no workspace model.
    //   "SLA-backed support (4h P1/P2)" — implies an on-call rota we do not
    //     staff. Softened to a named contact, which we can honour.
  },
];

type Feature = string | { label: string; locked: boolean };

function FeatureRow({ feature }: { feature: Feature }) {
  const locked = typeof feature === "object" && feature.locked;
  const label  = typeof feature === "string" ? feature : feature.label;

  return (
    <li className="flex items-start gap-2.5 text-sm">
      {locked ? (
        <Minus size={16} className="text-text-disabled flex-shrink-0 mt-0.5" />
      ) : (
        <Check size={16} className="text-success flex-shrink-0 mt-0.5" />
      )}
      <span className={locked ? "text-text-disabled line-through" : "text-text-secondary"}>
        {label}
      </span>
    </li>
  );
}

export function Pricing(): React.JSX.Element {
  return (
    <section id="pricing" className="section-padding">
      <div className="mx-auto max-w-content">
        <Reveal className="text-center mb-12">
          <h2 className="text-h2 font-bold text-text-primary mb-4">
            Simple plans. Start free.
          </h2>
          <p className="text-text-secondary max-w-prose mx-auto">
            Free needs no card and never expires. The paid plans start with a 7-day
            trial, which does take a card up front. Cancel any time before it
            ends and you won&apos;t be charged. The Portfolio Simulator ships with Team and Enterprise.
          </p>
        </Reveal>

        <Reveal stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                "relative flex flex-col p-6 rounded-xl border transition-all duration-200",
                tier.popular
                  ? "bg-bg-surface border-accent shadow-glow"
                  : "bg-bg-surface border-border-subtle hover:border-border-active"
              )}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-accent text-white text-label font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-base font-bold text-text-primary mb-1">{tier.name}</h3>
                <p className="text-caption text-text-secondary mb-4">{tier.tagline}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-text-primary">{tier.price}</span>
                  {"listPrice" in tier && tier.listPrice && (
                    <span className="text-lg text-text-disabled line-through" aria-label={`Regular price ${tier.listPrice} per month`}>
                      {tier.listPrice}
                    </span>
                  )}
                </div>
                <p className="text-caption text-text-disabled mt-1">{tier.priceNote}</p>
                {"founding" in tier && tier.founding && (
                  <p className="text-caption text-accent-fg mt-1.5 font-medium">
                    Founding Member price, first 100 customers. Locked for 12 months.
                  </p>
                )}
              </div>

              <Button
                variant={tier.popular ? "primary" : "secondary"}
                size="md"
                className="w-full mb-6"
                asChild
              >
                {tier.name === "Enterprise" ? (
                  <a
                    href={CONTACT_SALES_HREF}
                    data-track="contact_sales"
                    data-track-location="pricing"
                  >
                    Contact sales
                  </a>
                ) : (
                  <a
                    href={signupHref(tier.name)}
                    {...NEW_TAB}
                    // Free is an acquisition event; Pro/Team start a paid
                    // trial, which is the number that actually matters.
                    data-track={tier.name === "Free" ? "signup_started" : "paid_trial_started"}
                    data-track-location="pricing"
                    data-track-plan={tier.name.toLowerCase()}
                  >
                    {/*
                      The word "free" does NOT appear on a paid-trial button.
                      "Start 7-day free trial" was true in the sense Stripe
                      means it and false in the sense a visitor reads it: the
                      trial takes a card on day zero. Every other CTA on this
                      site says "free" to mean the Free plan, which never does.
                      One word carrying both meanings is how a visitor ends up
                      on a card form they did not expect, so the paid buttons
                      now name the plan and the Free button names the absence
                      of a card.
                    */}
                    {tier.name === "Free"
                      ? "Start free, no card"
                      : `Start 7-day ${tier.name} trial`}
                  </a>
                )}
              </Button>

              <ul className="flex flex-col gap-3 flex-1">
                {tier.features.map((feature, j) => (
                  <FeatureRow key={j} feature={feature} />
                ))}
              </ul>
            </div>
          ))}
        </Reveal>

        <div className="mx-auto max-w-2xl mt-10 p-5 rounded-xl border border-border-active bg-bg-surface text-center">
          <p className="text-sm text-text-secondary leading-relaxed">
            <span className="font-semibold text-text-primary">Free is free forever, no card needed.</span>{" "}
            Paid plans start with a{" "}
            <span className="font-semibold text-text-primary">7-day free trial</span>: we take your card
            but charge nothing for the first 7 days, and cancel is one click.
          </p>
          <p className="text-sm text-text-secondary mt-2">
            Questions?{" "}
            <a href={CONTACT_SALES_HREF} className="text-accent-fg font-medium underline hover:text-text-primary transition-colors">
              hello@sprinthelm.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
