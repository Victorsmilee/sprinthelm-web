"use client";

import Reveal from "@/components/motion/Reveal";

/**
 * "How your work gets in" — the five backlog entry paths, and portfolio entry.
 *
 * WHY THIS EXISTS. The site never said how you give SprintHelm your data.
 * HowItWorks step 1 said "Paste your backlog or connect Jira", which names two
 * of five routes and puts Jira on equal footing with everything else, so a
 * reader could reasonably conclude a Jira connection is how this is meant to
 * work. It is not: four of the five need no integration at all, and the
 * portfolio can be built entirely by hand.
 *
 * That gap is also the hole in the 60-second clarity rule. Of the five
 * questions a visitor should be able to answer — what is it, who is it for,
 * what problem does it solve, HOW DO I GIVE IT MY DATA, what do I get — the
 * fourth had no answer anywhere on the marketing site.
 *
 * ACCURACY. Every row is a real tab in components/planner/BacklogEntrySelector
 * and a real component in components/planner/entry-paths/. Plan availability
 * is read from TIER_GATE_MAP: prd_extraction, prd_generation and
 * jira_integration are false on free and true from pro; manual entry and
 * CSV/JSON are available on Free within its 15-ticket limit. If a gate moves,
 * move the label with it.
 */

interface Path {
  name: string;
  plan: string;
  body: string;
}

const BACKLOG_PATHS: Path[] = [
  {
    name: "Type them in",
    plan: "Free",
    body: "Add tickets one at a time with an estimate and a few scores. Fastest way to try a real sprint: no file, no export, no connection.",
  },
  {
    name: "Upload CSV or JSON",
    plan: "Free",
    body: "Export from whatever you already use and drop the file in. Free covers up to 15 tickets; paid plans lift the limit.",
  },
  {
    name: "Extract from a PRD",
    plan: "Pro and above",
    body: "Paste a requirements document and SprintHelm proposes the tickets. You review and edit them before anything is scored, because they are a suggestion, not a backlog.",
  },
  {
    name: "Generate a PRD",
    plan: "Pro and above",
    body: "Going the other way: describe the work and get a structured document back, then turn it into tickets. For the initiative that exists only as a conversation.",
  },
  {
    name: "Import from Jira",
    plan: "Pro and above",
    body: "Pull an active sprint from a connected workspace. One-way: SprintHelm reads your issues and writes nothing back. Imported tickets arrive unscored, so you set the scores before simulating.",
  },
];

function TierPill({ plan }: { plan: string }): React.JSX.Element {
  const free = plan === "Free";
  return (
    <span
      className={
        "shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider " +
        (free
          ? "border-success/40 bg-success/10 text-success"
          : "border-[#fbbf24]/40 bg-[#fbbf24]/10 text-[#fbbf24]")
      }
    >
      {plan}
    </span>
  );
}

export function EntryPaths() {
  return (
    <section id="entry-paths" className="section-padding">
      <div className="mx-auto max-w-content">
        <Reveal className="text-center mb-4">
          <h2 className="text-h2 font-bold text-text-primary mb-4">
            How your work gets in.
          </h2>
          <p className="text-text-secondary max-w-prose mx-auto">
            Five ways to give SprintHelm a backlog. Four of them need no integration at
            all, so you can run a real forecast before you decide whether to connect
            anything.
          </p>
        </Reveal>

        <Reveal stagger className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          {BACKLOG_PATHS.map((p) => (
            <div
              key={p.name}
              className="group relative overflow-hidden rounded-xl border border-border-subtle bg-gradient-to-b from-bg-elevated to-bg-surface p-5 min-w-0 transition-colors duration-200 hover:border-border-active"
            >
              {/* Hairline that picks up the brand gradient on hover — enough
                  to make the card feel handled without adding chrome that
                  competes with the copy. */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 mb-2">
                <h3 className="text-base font-semibold text-text-primary">{p.name}</h3>
                <TierPill plan={p.plan} />
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </Reveal>

        <Reveal>
          {/* The portfolio block is lifted out of the grid's visual weight on
              purpose: it is the Team tier, and it was the dimmest card on the
              section while being the one with a price attached. */}
          <div className="mt-6 rounded-xl border border-accent/30 bg-gradient-to-br from-accent/[0.12] via-bg-elevated to-bg-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 mb-2">
              <h3 className="text-base font-semibold text-text-primary">
                The portfolio works the same way, and also starts empty.
              </h3>
              <TierPill plan="Team" />
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              Add projects by hand, set out the team and the capacity behind them, and
              model the competing commitments. A Jira import can save you typing the
              backlog in, but it is a shortcut rather than a requirement, and you still
              decide how the imported work maps to projects and teams.
            </p>
            {/* This is the section's load-bearing honesty claim — the one
                sentence that stops a reader assuming the Jira import makes
                the engine learn. It was the faintest text on the page. */}
            <p className="mt-4 border-l-2 border-accent/50 pl-4 text-sm leading-relaxed text-text-secondary">
              Whichever route you take, the forecast runs on what you supplied and what
              you configured. Importing from Jira does not teach the engine anything
              about how your team has delivered in the past.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
