"use client";

import Reveal from "@/components/motion/Reveal";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { appSignupUrl, NEW_TAB } from "@/lib/site";

export function Cta() {
  return (
    <section id="cta" className="section-padding">
      <div className="mx-auto max-w-content">
        <Reveal>
          <div
            className="relative rounded-2xl border border-border-active bg-bg-surface overflow-hidden p-12 md:p-16 text-center"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(92,107,192,0.1) 0%, transparent 70%), #1A1D27",
            }}
          >
          <h2 className="text-h2 font-bold text-text-primary mb-4 text-balance">
            Stop placing six-figure delivery bets on intuition.
          </h2>
          <p className="text-text-secondary max-w-prose mx-auto mb-8">
            Start for free, no payment cards required. Upgrade when the forecast saves your first deadline.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="xl" asChild>
              <a href={appSignupUrl("free")} {...NEW_TAB} data-track="signup_started" data-track-location="footer_cta" className="flex items-center gap-2">
                Run your first forecast, free
                <ArrowRight size={18} />
              </a>
            </Button>
            <Button size="xl" variant="ghost" asChild>
              <a
                href="/demo"
                {...NEW_TAB}
                data-track="portfolio_demo_view"
                data-track-location="footer_cta"
              >
                See a live portfolio in 60s
              </a>
            </Button>
          </div>
          <p className="text-caption text-text-disabled mt-6">
            No payment card. No Jira connection required. See a worked forecast before you sign up.
          </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
