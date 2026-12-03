"use client";

import Reveal from "@/components/motion/Reveal";
import { ArrowRight, Layers, Scale, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { appSignupUrl, NEW_TAB } from "@/lib/site";

const PORTFOLIO_DEMO_URL = "/demo";

/**
 * Dedicated Portfolio section — the executive centerpiece of the homepage.
 * Sits between Problem (the pain) and HowItWorks (the sprint engine underneath):
 * the three questions every CTO gets asked, answered with traceable math.
 */

const QUESTIONS = [
  {
    icon: Layers,
    question: "“Can we take on one more project?”",
    answer:
      "Run every project against your one shared team. SprintHelm answers yes, no, or “yes, but not before Q3,” with the capacity math to back it in front of anyone.",
  },
  {
    icon: Scale,
    question: "“What breaks if leadership forces it in anyway?”",
    answer:
      "Price the override before the deadline is signed: which projects slip, how far, and what it costs in euros, defect rate and attrition risk. Not a feeling: a modelled number, from published delivery research rather than your own history.",
  },
  {
    icon: UserPlus,
    question: "“Do we need to hire, and when?”",
    answer:
      "Model headcount before the req is opened. Add an engineer six weeks in and watch the forecast move, turning “we need more people” into a case a CFO can approve.",
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="section-padding bg-bg-surface border-y border-border-subtle">
      <div className="mx-auto max-w-content">
        <Reveal className="text-center mb-16">
          <p className="text-label font-semibold text-accent-fg uppercase tracking-wider mb-3">
            Portfolio Simulator
          </p>
          <h2 className="text-h2 font-bold text-text-primary mb-4">
            One team. Every project.{" "}
            <span className="text-gradient-accent">The answer executives actually need.</span>
          </h2>
          <p className="text-text-secondary max-w-prose mx-auto">
            Most delivery tools tell you what already happened. SprintHelm simulates what
            happens next, across the whole portfolio, so the three hardest questions in
            engineering leadership get answers with math that traces.
          </p>
        </Reveal>

        <Reveal stagger className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {QUESTIONS.map((item) => (
            <div
              key={item.question}
              className="relative group p-6 rounded-xl bg-bg-primary border border-border-subtle hover:border-accent/50 transition-all duration-200 hover:-translate-y-1"
            >
              <div className="mb-4 inline-flex p-2.5 rounded-lg bg-accent/10 text-accent-fg">
                <item.icon size={20} />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                {item.question}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </Reveal>

        {/*
          Two CTAs, because this section sells a Team-only feature and the
          site's default CTA signs people up to Free. Someone persuaded by the
          Portfolio who clicked a generic "try for free" got the Free plan, on
          which the Portfolio Simulator is locked: the most interested visitor
          on the page was routed to the one plan that cannot do the thing they
          just read about. So the demo is the no-commitment path, and the trial
          CTA names Team rather than saying "free" and meaning something else.
        */}
        <Reveal className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild>
            <a
              href={PORTFOLIO_DEMO_URL}
              {...NEW_TAB}
              data-track="portfolio_demo_view"
              data-track-location="portfolio_section"
              className="flex items-center gap-2"
            >
              See it on sample data, no account
              <ArrowRight size={16} />
            </a>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <a
              href={appSignupUrl("team")}
              {...NEW_TAB}
              data-track="paid_trial_started"
              data-track-location="portfolio_section"
              data-track-plan="team"
              className="flex items-center gap-2"
            >
              Start 7-day Team trial
            </a>
          </Button>
        </Reveal>
        <Reveal>
          <p className="mx-auto max-w-3xl text-caption text-text-secondary text-center mt-4">
            The Portfolio Simulator is on Team and Enterprise. The demo needs no account;
            the trial takes a card and charges nothing for 7 days. The free plan covers the
            sprint planner, not the portfolio.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
