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

// Explicit type: `prefix` is optional and no current stat uses it. Without
// this annotation TypeScript narrows the array to the shape of whatever
// happens to be in it, and the renderer's stat.prefix stops compiling the
// moment the last prefixed stat is removed — which is exactly what happened
// when the unmeasured "<60s" tile came out.
const STATS: { value: number; suffix: string; label: string; prefix?: string }[] = [
  { value: 78,    suffix: "%",  label: "of PMs say stakeholder alignment is their #1 challenge" },
  { value: 45,    suffix: "%",  label: "of product launches miss their target date" },
  { value: 20,    suffix: "%",  label: "miss revenue targets entirely" },
  { value: 1000,  suffix: "",   label: "Monte Carlo runs behind every forecast" },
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
          Industry survey figures, reproduced across published research on product delivery. Not SprintHelm measurements.
        </p>
      </div>
    </section>
  );
}
