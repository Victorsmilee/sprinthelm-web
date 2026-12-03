"use client";

import { useMemo, useState } from "react";
import { ArrowRight, RotateCcw, Plus } from "lucide-react";
import {
  forecastPortfolio,
  BASE_PROJECTS,
  FORCED_PROJECT,
  SPRINT_CAPACITY_PTS,
  HORIZON_SPRINTS,
  TOTAL_CAPACITY_PTS,
  type ProjectForecast,
} from "@/lib/demo/portfolioSim";
import { APP_URL, appSignupUrl, NEW_TAB } from "@/lib/site";

/**
 * The interactive portfolio demonstration.
 *
 * Runs the Monte Carlo in the browser on a labelled SAMPLE portfolio. No
 * account, no backend, no customer data. The figures are computed live, which
 * is why this is a demonstration rather than a screenshot of invented results.
 *
 * The point it makes: the new project is added at the TOP, because that is how
 * "can you just fit this in" actually arrives. Everything already committed
 * queues behind it, and the cost lands on whatever was last in line.
 */

function band(p: number): { label: string; cls: string } {
  if (p >= 85) return { label: "On track", cls: "text-success" };
  if (p >= 60) return { label: "At risk", cls: "text-warning" };
  return { label: "Will slip", cls: "text-danger" };
}

function Row({ p, before }: { p: ProjectForecast; before?: number }) {
  const b = band(p.probability);
  const delta = before !== undefined ? p.probability - before : null;
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-border-subtle last:border-b-0">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-text-primary truncate">{p.name}</p>
        <p className="text-caption text-text-disabled">{p.effortPts} pts</p>
      </div>
      <div className="flex items-center gap-4 flex-shrink-0">
        {/* "was 81%" rather than a delta: "pts" already means story points on
            this row, so "-59 pts" read as effort, not probability. */}
        {delta !== null && delta !== 0 && (
          <span className={`text-caption font-semibold ${delta < 0 ? "text-danger" : "text-success"}`}>
            was {before}%
          </span>
        )}
        <span className={`text-caption font-semibold ${b.cls}`}>{b.label}</span>
        <span className="text-base font-bold text-text-primary tabular-nums w-14 text-right">
          {p.probability}%
        </span>
      </div>
    </div>
  );
}

export function PortfolioDemo(): React.JSX.Element {
  const [forced, setForced] = useState(false);

  const before = useMemo(() => forecastPortfolio(BASE_PROJECTS), []);
  const after = useMemo(() => forecastPortfolio([FORCED_PROJECT, ...BASE_PROJECTS]), []);
  const current = forced ? after : before;

  const beforeById = useMemo(
    () => Object.fromEntries(before.projects.map((p) => [p.id, p.probability])),
    [before],
  );

  const over = current.loadPct > 100;

  return (
    <div className="mx-auto max-w-3xl">
      {/* Capacity */}
      <div className="rounded-t-xl border border-border-subtle bg-bg-surface px-5 py-4">
        <div className="flex items-center justify-between gap-4 mb-3">
          <div>
            <p className="text-sm font-semibold text-text-primary">One shared team</p>
            <p className="text-caption text-text-disabled">
              {SPRINT_CAPACITY_PTS} pts per sprint · {HORIZON_SPRINTS} sprints · {TOTAL_CAPACITY_PTS} pts capacity
            </p>
          </div>
          <div className="text-right">
            <p className={`text-xl font-bold tabular-nums ${over ? "text-danger" : "text-success"}`}>
              {current.loadPct}%
            </p>
            <p className="text-caption text-text-disabled">{current.demandPts} pts committed</p>
          </div>
        </div>
        <div className="h-2 w-full rounded-full bg-bg-primary overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${over ? "bg-danger" : "bg-success"}`}
            style={{ width: `${Math.min(current.loadPct, 100)}%` }}
          />
        </div>
      </div>

      {/* Projects */}
      <div className="border-x border-border-subtle bg-bg-primary">
        {current.projects.map((p) => (
          <Row key={p.id} p={p} before={forced ? beforeById[p.id] : undefined} />
        ))}
      </div>

      {/* Control */}
      <div className="rounded-b-xl border border-border-subtle bg-bg-surface px-5 py-5">
        {!forced ? (
          <>
            <button
              type="button"
              onClick={() => setForced(true)}
              data-track="demo_add_project"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-colors duration-200"
            >
              <Plus size={16} />
              Leadership adds one more project
            </button>
            <p className="text-caption text-text-disabled mt-3">
              Nothing else is removed, and no deadline moves. Exactly how the ask usually arrives.
            </p>
          </>
        ) : (
          <>
            <p className="text-sm text-text-primary font-semibold mb-2">
              The new project lands. Payments compliance is what pays for it.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              The team is now committed to {current.demandPts} pts against {current.capacityPts} pts of
              capacity, so something has to give. Because the new work went in at the top, the cost falls
              on whatever was last in line: the compliance project drops from{" "}
              <span className="text-text-primary font-semibold">{beforeById["payments"]}%</span> to{" "}
              <span className="text-danger font-semibold">
                {current.projects.find((p) => p.id === "payments")?.probability}%
              </span>
              . That is the number worth having before you say yes, not after.
            </p>
            <button
              type="button"
              onClick={() => setForced(false)}
              className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              <RotateCcw size={14} />
              Reset the portfolio
            </button>
          </>
        )}
      </div>

      <p className="text-caption text-text-disabled text-center mt-4">
        Demonstration using a sample portfolio. The Monte Carlo runs live in your browser
        ({HORIZON_SPRINTS}-sprint horizon, 1,000 runs). These are computed figures, not customer results.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
        {/*
          This is where the free/trial conflation did the most damage. A
          visitor who has just watched the Portfolio slip a project got one
          button, "Run this on your own backlog, free", pointing at the Free
          plan: the single plan on which the Portfolio Simulator is locked.
          The most convinced person on the site was sent to the version that
          cannot do what convinced them.

          So the two products get two CTAs, each naming what it actually is:
          the planner really is free and really needs no card; the Portfolio
          is a Team trial that really does take one.
        */}
        <a
          href={appSignupUrl("team")}
          {...NEW_TAB}
          data-track="paid_trial_started"
          data-track-location="demo_page"
          data-track-plan="team"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-colors duration-200"
        >
          Run this on your own projects
          <ArrowRight size={16} />
        </a>
        <a
          href={appSignupUrl("free")}
          {...NEW_TAB}
          data-track="signup_started"
          data-track-location="demo_page"
          data-track-plan="free"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border-subtle text-text-primary text-sm font-semibold hover:bg-bg-elevated transition-colors duration-200"
        >
          Try the sprint planner, free
        </a>
      </div>

      <p className="text-caption text-text-disabled text-center mt-4">
        What you just used is the Portfolio Simulator, which is on the Team plan: a 7-day
        trial that takes a card and charges nothing until day 7. The sprint planner is
        genuinely free, with no card and no expiry, and it is a different thing from this
        page: one sprint at a time rather than every project at once.
      </p>

      {/* Second rung of the ladder. This page is deliberately shallow: a fixed
          scenario computed in the browser, no app load, no account. Anyone who
          wants the real surface can now have it without signing in either, so
          there is no reason to make them. Neither step ends on a login wall. */}
      <p className="text-caption text-text-disabled text-center mt-4">
        Want the real thing instead of this cut-down version?{" "}
        <a
          href={`${APP_URL}/portfolio?source=website`}
          data-track="portfolio_app_demo_view"
          data-track-location="demo_page"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-fg underline underline-offset-2 hover:no-underline"
        >
          Open the Portfolio Simulator in the app
        </a>
        . Still no account needed.
      </p>
    </div>
  );
}
