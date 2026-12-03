"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroPortfolioAnimation } from "@/components/sections/hero-portfolio-animation";
import { appSignupUrl, NEW_TAB } from "@/lib/site";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0, 0, 0.2, 1], delay },
});

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center pt-16 overflow-hidden bg-grid"
    >
      {/* Radial glow */}
      {/*
        `bg-radial-gradient` was here for a class that exists in neither
        tailwind.config.ts nor globals.css, so it compiled to nothing. The
        inline style below is what actually draws the glow; the class was a
        no-op that read like the source of the effect.
      */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(92,107,192,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full mx-auto max-w-content px-6 pt-16 pb-16">

        {/* Badge — centered above split columns */}
        <motion.div {...fadeUp(0)} className="flex justify-center mb-8">
          <span className="inline-flex items-center gap-2 text-sm text-accent-fg bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Delivery & Portfolio Intelligence
          </span>
        </motion.div>

        {/* gap-10 at lg, not gap-16. Both columns cap their own width, so the
            wider gutter was adding to a void down the middle rather than
            separating anything. */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-center">

          {/* ── Left: copy ── */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 0.7, ease: [0, 0, 0.2, 1], delay: 0.1 }}
              className="text-display font-bold text-text-primary text-balance mb-6 leading-tight"
            >
              Can your team deliver the product roadmap?
              {/* block, not inline: the two halves are a question and its
                  answer, and letting them share a line reads as one run-on
                  sentence. Previously they only broke apart because the
                  column was narrow enough to force it, which is not a
                  guarantee at any other width. */}
              <span className="block text-gradient-accent">
                Know before you commit to it.
              </span>
            </motion.h1>

            {/* Subheadline — three paragraphs, not one block. Sixty words at
                this measure is a wall, and the three ideas are distinct: who
                it is for, what it does, what it is not.

                max-w-xl, not max-w-lg: the column is ~664px wide at
                max-w-content, so the old 512px cap left part of the gap
                between the columns empty for no reason. */}
            <motion.div {...fadeUp(0.2)} className="text-lg text-text-secondary max-w-xl mb-10 space-y-4">
              <p>
                SprintHelm is built for the people accountable for the roadmap: Heads of Product and Engineering, Delivery Leads, Product Managers, and, in seed and Series A companies, usually the founder.
              </p>
              <p>
                SprintHelm runs every project against the team you actually have and shows what ships, what slips, and what it costs when leadership forces one more in.
              </p>
              <p className="text-balance">
                Not a dashboard of the past. A forecast you can commit to, backed by maths your CFO can trace.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div {...fadeUp(0.3)} className="flex flex-col sm:flex-row items-center lg:items-start gap-4 mb-4">
              <Button size="xl" asChild>
                <a href={appSignupUrl("free")} {...NEW_TAB} data-track="signup_started" data-track-location="hero" className="flex items-center gap-2">
                  Forecast your product roadmap free
                  <ArrowRight size={18} />
                </a>
              </Button>
              <Button size="xl" variant="secondary" asChild>
                {/* Internal route now, so no target/rel: the demo is on this
                    site and runs in the browser. Tracking kept from #82. */}
                <a
                  href="/demo"
                  {...NEW_TAB}
                  data-track="portfolio_demo_view"
                  data-track-location="hero"
                  className="flex items-center gap-2"
                >
                  <Play size={16} />
                  See a live portfolio in 60s
                </a>
              </Button>
            </motion.div>

            {/* Trust caption */}
            <motion.p {...fadeUp(0.35)} className="text-caption text-text-disabled">
              Start for free, no payment cards required. No Jira connection required. See a worked forecast before you sign up.
            </motion.p>

          </div>

          {/* ── Right: ROI animation ── */}
          {/* Dropped below centre on large screens: dead-centre put the card's
              top edge level with the headline and its bottom well above the
              CTAs, which read as two unrelated blocks. The offset staggers it
              against the copy so the eye travels headline -> card -> CTA. */}
          <div className="flex items-center justify-center lg:mt-20">
            <HeroPortfolioAnimation />
          </div>

        </div>
      </div>
    </section>
  );
}
