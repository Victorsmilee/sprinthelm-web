"use client";

import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Reveal from "@/components/motion/Reveal";

// Only list what connects today. Jira is the one shipped integration (one-way
// backlog import); CSV and JSON are real entry paths in the app. Linear,
// GitHub, Slack, Notion, Confluence and Azure DevOps were listed here as
// though they existed — removed in the 2026-08-04 truth pass. They live on
// /roadmap until they ship.
const INTEGRATIONS = ["Jira", "CSV", "JSON"];

/*
 * Every figure here traces to ONE table: Figure 2, "Better Project Outcomes",
 * in PMI's Pulse of the Profession 2021 (Beyond Agility), p.4. The question
 * is "In your estimation, what percentage of the projects completed within
 * your organization in the past 12 months…", global mean percentages:
 *
 *            Met goals  Within budget  On time  Scope creep  Deemed failures
 *   2019        68%          57%         51%        37%           15%
 *   2020        69%          59%         53%        35%           13%
 *   2021        73%          62%         55%        34%           12%
 *
 * The three figures below are the 2021 column: 100-55 = 45 not on time, 34
 * scope creep, 12 deemed failures.
 *
 * WHAT WAS HERE BEFORE. Three figures credited to "PMI / State of Product
 * Leadership, 2025" — a report that is not PMI's and a year PMI has not
 * published a Pulse for. Only one of the three (45%) was traceable to PMI at
 * all; "78% of PMs say stakeholder alignment is their #1 challenge" and "20%
 * miss revenue targets entirely" were in no source we could produce. A
 * forecasting product citing numbers it cannot show is the specific thing it
 * sells against, so they are replaced with figures from the same table as the
 * one that survived rather than re-sourced individually.
 *
 * PMI counts "projects", not "product launches" — the labels say projects.
 */
// Explicit type, with prefix optional: without it TypeScript narrows STATS to
// whatever happens to be in the array, so removing the last prefixed stat
// silently breaks the renderer's stat.prefix. That is not hypothetical — it
// happened when the unmeasured "<60s" tile was briefly taken out.
const STATS: { value: number; suffix: string; label: string; prefix?: string }[] = [
  { value: 45,    suffix: "%",  label: "of projects are not delivered on time" },
  { value: 34,    suffix: "%",  label: "experience scope creep before they ship" },
  { value: 12,    suffix: "%",  label: "are written off as outright failures" },
  // Ours, not PMI's — and footnoted separately below for that reason.
  { value: 60,    suffix: "s",  label: "for SprintHelm to surface the risk", prefix: "<" },
];

function CountUp({ to, suffix, prefix, decimal }: {
  to: number; suffix: string; prefix?: string; decimal?: boolean;
}) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = 16;
    const increment = (to / duration) * step;
    const timer = setInterval(() => {
      start = Math.min(start + increment, to);
      setValue(start);
      if (start >= to) clearInterval(timer);
    }, step);
    return () => clearInterval(timer);
  }, [inView, to]);

  const display = decimal
    ? value.toFixed(1)
    : Math.round(value).toLocaleString();

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{display}{suffix}
    </span>
  );
}

export function SocialProof() {
  return (
    <section className="border-y border-border-subtle bg-bg-elevated py-14 overflow-hidden">
      <div className="mx-auto max-w-content px-6 space-y-10">
        {/* Integration logos — marquee. This header block had no scroll
            entrance (the stats below did), so it's the natural home for the
            shared Reveal primitive: one quiet settle, the marquee keeps looping
            inside it untouched. */}
        <Reveal className="text-center">
          <p className="text-sm font-semibold text-text-secondary mb-6 uppercase tracking-widest">
            Works with tools your team already uses
          </p>
          <div className="overflow-hidden">
            <div className="flex gap-16 animate-marquee whitespace-nowrap">
              {[...INTEGRATIONS, ...INTEGRATIONS].map((name, i) => (
                <span
                  key={i}
                  className="text-sm font-semibold text-text-secondary opacity-70 hover:opacity-100 transition-opacity duration-200 inline-block"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Stats */}
        <Reveal stagger className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border-subtle pt-10">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="text-center"
            >
              <p className="text-h3 font-bold text-text-primary">
                <CountUp
                  to={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                />
              </p>
              <p className="text-caption text-text-secondary mt-1">{stat.label}</p>
            </div>
          ))}
        </Reveal>
        <p className="text-caption text-text-disabled text-center pt-4">
          First three figures: PMI,{" "}
          <a
            href="https://www.pmi.org/-/media/pmi/documents/public/pdf/learning/thought-leadership/pulse/pmi_pulse_2021.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-text-secondary"
          >
            Pulse of the Profession 2021
          </a>
          , Figure 2 &mdash; 55% of projects completed on time, 34% experienced scope
          creep, 12% deemed failures (global mean, preceding 12 months). The fourth is
          ours, measured on the demo backlog.
        </p>
      </div>
    </section>
  );
}
