"use client";

import Reveal from "@/components/motion/Reveal";
import { Check, X } from "lucide-react";

/**
 * Traditional planning vs SprintHelm.
 *
 * People buy a change in how they work, not a feature list. This section shows
 * that change as a before/after. Every "With SprintHelm" row maps to a shipped
 * capability, so nothing here overclaims:
 *   - inspectable forecasts        -> Monte Carlo over the inputs you supply,
 *                                     with every assumption visible. NOT over
 *                                     delivery history: the engine does not
 *                                     learn from a team's past, and the
 *                                     methodology section says so in as many
 *                                     words. This row claimed the opposite
 *                                     until 2026-12-01.
 *   - shared-capacity modelling    -> Portfolio Simulator (projects vs one team)
 *   - simulate added work          -> what-if scenarios
 *   - probabilistic forecasts      -> completion probability
 *   - forecast-informed summaries  -> AI executive summary
 */

const ROWS: { before: string; after: string }[] = [
  {
    before: "Roadmap commitments based on estimates and gut feel",
    after: "A forecast you can interrogate, with every input on screen",
  },
  {
    before: "Projects weighed one at a time",
    after: "Every project modelled against one shared team's capacity",
  },
  {
    before: "New initiatives added without knowing the impact",
    after: "Simulate the effect of one more project before you commit",
  },
  {
    before: "A single delivery date, presented as certainty",
    after: "A probability of hitting the date, with the risk made explicit",
  },
  {
    before: "Stakeholder updates assembled by hand",
    after: "An executive summary written from the forecast in seconds",
  },
];

export function Comparison() {
  return (
    <section className="section-padding bg-bg-surface border-y border-border-subtle">
      <div className="mx-auto max-w-content">
        <Reveal className="text-center mb-12">
          <h2 className="text-h2 font-bold text-text-primary mb-4">
            The same planning meeting, with the guesswork removed.
          </h2>
          <p className="text-text-secondary max-w-prose mx-auto">
            SprintHelm does not add another process. It changes what you walk into the room knowing.
          </p>
        </Reveal>

        <Reveal className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-border-subtle">
          {/* Column headers */}
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="px-6 py-4 bg-bg-primary border-b border-border-subtle">
              <span className="text-sm font-semibold text-text-disabled uppercase tracking-wider">
                Traditional planning
              </span>
            </div>
            <div className="px-6 py-4 bg-accent/10 border-b border-accent/20">
              <span className="text-sm font-semibold text-accent-fg uppercase tracking-wider">
                With SprintHelm
              </span>
            </div>
          </div>

          {/* Rows */}
          {ROWS.map((row, i) => (
            <div
              key={i}
              className={`grid grid-cols-1 md:grid-cols-2 ${
                i < ROWS.length - 1 ? "border-b border-border-subtle" : ""
              }`}
            >
              <div className="flex items-start gap-3 px-6 py-5 bg-bg-primary">
                {/* X, not a dash. The right column uses a green tick, so a neutral
                    grey dash read as "not applicable" rather than "this is the
                    thing that is wrong with it". Red X against green check is
                    the pairing a reader already knows. */}
                <X size={18} className="text-danger flex-shrink-0 mt-0.5" />
                <span className="text-sm text-text-secondary leading-relaxed">{row.before}</span>
              </div>
              <div className="flex items-start gap-3 px-6 py-5 bg-bg-surface">
                <Check size={18} className="text-success flex-shrink-0 mt-0.5" />
                <span className="text-sm text-text-primary leading-relaxed">{row.after}</span>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
