"use client";

import Reveal from "@/components/motion/Reveal";

/**
 * "How the forecast works" — the methodology section.
 *
 * WHY. HowItWorks tells the three-step story (score, simulate, decide). It does
 * not answer the question a CTO asks thirty seconds later: where does 68% come
 * from, and why should I believe it? Without an answer, a probability reads as
 * a rounded guess with a decimal point, and the whole product is judged as
 * marketing. The defence against that is not more confident language, it is
 * publishing the arithmetic.
 *
 * HONESTY RULES. Every number here was read out of the shipped code and is
 * cited to its module in the comments below, so a reader can be told where to
 * look and an editor can check it:
 *
 *   - six priority factors, each 1/6 by default, renormalised after any edit
 *       lib/api.ts  (UNIFORM_WEIGHTS, normaliseWeights)
 *   - complexity weights 0.40 / 0.30 / 0.15 / 0.15, effort normalised against
 *     13 (the top Fibonacci estimate), bands at 0.30 and 0.60
 *       lib/complexityEngine.ts
 *   - capacity baselines 6 / 10 / 14 points for junior / mid / senior
 *       lib/team/composition.ts  (INDUSTRY_DEFAULT_BASELINES)
 *   - 20% sprint buffer, so 80% of base capacity is committable
 *       lib/sprintBuffer.ts  (SPRINT_BUFFER_FACTOR)
 *
 *   - 1,000 Monte Carlo runs per forecast
 *       confirmed by the product owner on 2026-12-01. This one is NOT readable
 *       from either repository on this site's side: the simulation lives in the
 *       Python engine. It was left out of the first version of this section for
 *       exactly that reason, and added once confirmed. If the engine's run count
 *       ever changes, this section, the FAQ and the three other pages that state
 *       it all have to change together.
 *
 * STILL NOT STATED: the sampling distribution, which is also engine-side and
 * has not been confirmed. The copy describes the variation qualitatively.
 */

const STEPS: { n: string; title: string; body: string; detail: string }[] = [
  {
    n: "01",
    title: "Six factors, not one number",
    body: "Each ticket is scored on revenue impact, incident risk, tech debt, customer experience, strategic alignment and deadline sensitivity.",
    detail:
      "All six carry equal weight by default, one sixth each. Change any of them and the set is renormalised to sum to one, so a weighting is always a statement about relative priority rather than a way to inflate a total.",
  },
  {
    n: "02",
    title: "Complexity is estimated separately from priority",
    body: "What a ticket is worth and how likely it is to overrun are different questions, so they are scored separately.",
    detail:
      "Tech debt carries the most weight at 40%, then raw size at 30%, with work type and incident history at 15% each. Size is measured against 13, the largest estimate on the Fibonacci scale. Anything above 0.30 is flagged medium risk and above 0.60 high.",
  },
  {
    n: "03",
    title: "Capacity comes from who is actually on the team",
    body: "Not a velocity average. A team is a set of roles and seniorities, and each cell contributes its own baseline.",
    detail:
      "Industry defaults are 6 points per sprint for a junior, 10 for a mid and 14 for a senior, and you can override them for your own team. Baselines are versioned, so an old plan replays against the numbers it was made with instead of silently changing.",
  },
  {
    n: "04",
    title: "The plan is simulated, not calculated",
    body: "The plan is run 1,000 times. Each run varies how long the work takes, in the way real work varies, and the forecast is the distribution of those runs rather than any single one.",
    detail:
      "This is why the output is a probability and not a date. A 68% completion probability means roughly 680 of those 1,000 runs finished the committed scope in time, which is a statement about risk you can argue with, not a prediction you can only accept or reject.",
  },
  {
    n: "05",
    title: "A fifth of capacity is held back",
    body: "Only 80% of base capacity is offered for commitment.",
    detail:
      "The missing 20% is the buffer. Incidents, interrupts and the meeting nobody scheduled are not noise to be modelled away, they are the normal condition of a delivery team. A plan that commits 100% of capacity has already failed.",
  },
];

export function Methodology() {
  return (
    <section
      id="methodology"
      className="section-padding bg-bg-surface border-y border-border-subtle"
    >
      <div className="mx-auto max-w-content">
        <Reveal className="text-center mb-4">
          <h2 className="text-h2 font-bold text-text-primary mb-4">
            Where the number comes from.
          </h2>
          <p className="text-text-secondary max-w-prose mx-auto">
            A forecast you cannot interrogate is just a confident guess. So here is the
            arithmetic, in the order the engine applies it. If you disagree with a weight,
            you can change it.
          </p>
        </Reveal>

        <Reveal stagger className="mt-12 flex flex-col gap-4">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="rounded-xl border border-border-subtle bg-bg-elevated p-6 sm:p-7"
            >
              <div className="flex flex-col sm:flex-row sm:gap-6">
                <span
                  aria-hidden="true"
                  className="text-h3 font-bold text-accent/40 tabular-nums leading-none mb-3 sm:mb-0 shrink-0"
                >
                  {s.n}
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-text-primary mb-2">
                    {s.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{s.body}</p>
                  <p className="text-text-disabled text-sm leading-relaxed mt-2">
                    {s.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal>
          <p className="text-center text-caption text-text-disabled mt-8 max-w-prose mx-auto">
            Two things this does not do. It does not learn your team&apos;s history and
            quietly adjust itself, so every forecast is reproducible from the inputs you can
            see. And it does not give you a date, because the honest answer to &ldquo;when
            will this ship&rdquo; is a probability and a scope, not a day in a calendar.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
