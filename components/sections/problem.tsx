"use client";

import Reveal from "@/components/motion/Reveal";
import { AlertTriangle, Users, TrendingDown } from "lucide-react";

const PROBLEMS = [
  {
    icon: TrendingDown,
    // €500k was unsourced and unlabelled. The stake is real and worth naming,
    // so this shows its working instead of asserting a number: five people, a
    // quarter, fully loaded. Illustrative by construction, and said so.
    title: "A quarter of roadmap is a six-figure bet, placed on spreadsheet intuition.",
    body: "Take a team of five at a fully loaded cost: a quarter of their time is comfortably over €200k, and the revenue riding on what they ship is usually a multiple of that. Illustrative, not a measurement of your team. The point is the size of the bet, not the number. Every commitment you make, from a single project to a whole quarter, is a bet on incomplete information. There is no simulation layer between the ask and the yes. Months later: missed dates, an incident, a conversation nobody wanted.",
  },
  {
    icon: Users,
    title: "Leadership adds projects faster than anyone can model the impact.",
    body: "The board asks for one more initiative. Nobody can say what slips, what it costs, or whether the team survives it. So everyone says yes. The portfolio says no.",
  },
  {
    icon: AlertTriangle,
    // Was "45% of product launches miss their target date. 20% miss revenue
    // targets. … (PMI 2025)". PMI has published no 2025 Pulse, the 20% figure
    // was in no source we could produce, and PMI counts projects rather than
    // product launches. The 45% is real and is the inverse of PMI's "55%
    // completed on time"; the second sentence is now PMI's scope-creep figure
    // from the same table instead of an invented revenue number.
    title: "45% of projects are not delivered on time. A third hit scope creep on the way.",
    body: "Those are PMI's global figures, barely moved in three years: 51% on time in 2019, 55% in 2021. This is the industry's baseline, not an exceptional bad year. (PMI, Pulse of the Profession 2021)",
  },
];

export function Problem() {
  return (
    <section id="problem" className="section-padding">
      <div className="mx-auto max-w-content">
        <Reveal className="text-center mb-16">
          <h2 className="text-h2 font-bold text-text-primary mb-4">
            The Velocity Trap is real.{" "}
            <span className="text-danger">
              And it is costing your organisation money.
            </span>
          </h2>
          <p className="text-text-secondary max-w-prose mx-auto">
            These are not execution failures. They are information failures.
          </p>
        </Reveal>

        <Reveal stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROBLEMS.map((problem) => (
            <div
              key={problem.title}
              className="relative group p-6 rounded-xl bg-bg-surface border border-border-subtle hover:border-border-active transition-all duration-200 hover:-translate-y-1 overflow-hidden"
            >
              {/* Static danger accent down the left edge. */}
              <div className="absolute left-0 top-0 h-full w-0.5 bg-danger" />

              <div className="mb-4 inline-flex p-2.5 rounded-lg bg-danger/10 text-danger">
                <problem.icon size={20} />
              </div>

              <h3 className="text-lg font-semibold text-text-primary mb-3">
                {problem.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {problem.body}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
