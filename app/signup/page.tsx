"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react"; // Check used in PERKS list
import { Button } from "@/components/ui/button";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { APP_URL, NEW_TAB } from "@/lib/site";

// APP_URL was a private copy of the same string that lib/site.ts now owns.

// This page is headed "Free forever", so every line here must be unlocked on
// Free in TIER_GATE_MAP. Two were not: monte_carlo_full is free:false and
// ai_executive_summary is free:false (cap 0). A signup page that lists the
// features you are about to be refused is the worst place to overpromise.
const PERKS = [
  "Backlog scoring across 6 weighted factors",
  "Complexity risk badges on every ticket",
  "Pressure Index as a colour band, so you see the squeeze coming",
  "ROI Calculator: sprint value, team cost, net profit or loss",
  "No payment card. No Jira connection required.",
];

/** Named so the page can say what Free does not include, rather than imply it does. */
const PRO_ONLY = "Full Monte Carlo simulation, AI executive summaries, Jira import and PRD extraction are on Pro.";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Reset on a blocked or delayed navigation. window.location.href does not
    // unmount this component if the browser blocks or delays the navigation
    // (an extension, an offline tab, a blocked popup), and nothing else ever
    // cleared this flag, so the button span forever with no way back.
    window.setTimeout(() => setLoading(false), 8000);
    // Redirect to app signup with email pre-filled
    window.location.href = `${APP_URL}/signup?email=${encodeURIComponent(email)}`;
  }

  return (
    <>
      <Nav />
      <main className="min-h-screen flex items-center justify-center section-padding">
        <div className="mx-auto max-w-content w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left, value prop */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-label font-semibold text-accent-fg uppercase tracking-widest mb-4">
                Free forever
              </span>
              <h1 className="text-h1 font-bold text-text-primary mb-4 text-balance">
                Delivery intelligence that gives you a real forecast before the sprint begins.
              </h1>
              <p className="text-text-secondary mb-8 leading-relaxed">
                SprintHelm shows you exactly where your sprint will break, 
                before it starts. No setup, no Jira connection required.
              </p>
              <ul className="flex flex-col gap-3">
                {PERKS.map((perk) => (
                  <li key={perk} className="flex items-start gap-3 text-sm text-text-secondary">
                    <Check size={16} className="text-success flex-shrink-0 mt-0.5" />
                    {perk}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-text-disabled leading-relaxed">
                {PRO_ONLY}
              </p>
            </motion.div>

            {/* Right, email form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="bg-bg-surface border border-border-subtle rounded-2xl p-8 md:p-10">
                <h2 className="text-xl font-bold text-text-primary mb-2">
                  Get started free
                </h2>
                <p className="text-text-secondary text-sm mb-6">
                  Enter your work email and we&apos;ll take you straight to the app.
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-1.5">
                      Work email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-bg-elevated border border-border-subtle rounded-lg px-4 py-2.5 text-sm text-text-primary placeholder:text-text-disabled focus:outline-none focus:border-accent transition-colors duration-200"
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full" disabled={loading}>
                    {loading ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <>
                        Start for free
                        <ArrowRight size={16} className="ml-2" />
                      </>
                    )}
                  </Button>
                </form>
                <p className="text-caption text-text-disabled mt-4 text-center">
                  No payment card. No Jira connection required. Nothing is charged on the Free plan.
                </p>

                <div className="mt-6 pt-6 border-t border-border-subtle">
                  <p className="text-xs text-text-disabled text-center mb-3">Or jump straight in</p>
                  <Button variant="secondary" size="md" className="w-full" asChild>
                    <a href={APP_URL} {...NEW_TAB}>
                      Open SprintHelm app
                    </a>
                  </Button>
                </div>
              </div>

              <p className="text-center text-caption text-text-disabled mt-4">
                Already have an account?{" "}
                <a href={`${APP_URL}/login`} {...NEW_TAB} className="text-accent-fg hover:underline">
                  Sign in
                </a>
              </p>
            </motion.div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
