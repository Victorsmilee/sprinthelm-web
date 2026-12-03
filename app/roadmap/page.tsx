import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { CheckCircle, Clock, Lightbulb } from "lucide-react";

export const metadata = {
  // Without this the root layout's `canonical: "/"` is INHERITED, so this
  // page told Google it was a duplicate of the homepage.
  alternates: { canonical: "/roadmap" },
  title: "Roadmap, SprintHelm",
  description:
    "What's shipped, what's in progress (delivery-history intelligence), and what's planned (team and industry benchmarking) for SprintHelm.",
};

const SHIPPED = [
  "Backlog priority scoring engine (6-factor weighted model)",
  "Monte Carlo simulation, 1,000-run sprint probability engine",
  "Pressure Index, sprint health signal (green / yellow / red)",
  "AI Executive Summary, Claude-written C-level briefing",
  "PRD upload and ticket extraction",
  "Sprint history and delivery trend tracking",
  "Project Completion Forecaster (epic-level)",
  "Estimation risk scoring, adjusted effort per ticket",
  "CSV and JSON backlog import",
  // "Shareable simulation links" moved to Planned 2026-08-04: the tier gate
  // exists but is never consumed anywhere in the app, so nothing ships it.
  "What-if team composition scenarios",
  // Moved up from Planned: this shipped, and it is not Enterprise-gated.
  "Custom scoring weight configuration",
  "Sprint ROI Calculator, sprint value, team cost, net profit/loss",
  "Sprint Roadmap, 90-day epic planning view",
  "Board-ready PDF report, standup + stakeholder decks",
  "Pressure Index webhook alerts (Enterprise)",
  "Portfolio Simulator, capacity + consequence across every project",
  "Jira integration, backlog import (Phase 1)",
];

const IN_PROGRESS = [
  "Delivery intelligence, cycle-time history inferred from your Jira issues",
];

const PLANNED = [
  "GitHub + Linear native integration",
  // One capability, one name. This was listed twice, as "AI Benchmarking" and
  // "Team Benchmarking", for the same unbuilt feature (G6-03) that
  // features.tsx calls "Performance Benchmarks". Three names for nothing
  // reads as three separate things we have not built.
  "Performance Benchmarks, anonymised delivery comparison by team size and vertical, and side by side across your own squads",
  // Pressure Index webhook alerts SHIPPED (G5-04: WebhookAlertsPanel,
  // lib/webhookAlert.ts, /api/sprint/webhook-alert) and are Enterprise-gated.
  // They are sold on the pricing page and documented in /docs with setup
  // steps, so listing them as Planned contradicted both. Slack-specific
  // delivery alerts remain genuinely unbuilt: there is no Slack app, no OAuth
  // and no channel picker, only an outgoing webhook you can point at Slack.
  "Slack app with channel picker, beyond the outgoing webhook that ships today",
  "Azure DevOps integration",
  "Shareable simulation links",
  // Moved down from In progress 2026-08-04: Phase 2 write-back is deferred
  // until there is a customer asking for it, so calling it in progress
  // overstated where it actually is.
  "Jira bidirectional sync, push priority scores back as custom fields",
  "Shared accounts, invite your team with admin and member roles",
  "SSO / SAML and role-based access control",
  "SOC 2 Type II certification",
  "Team velocity history import from Jira",
  "Dependency mapping across epics",
];

type Item = { label: string; note?: string };
type Column = { title: string; icon: React.ElementType; color: string; bg: string; items: string[] | Item[] };

const COLUMNS: Column[] = [
  { title: "Shipped", icon: CheckCircle, color: "text-success", bg: "bg-success/10 border-success/20", items: SHIPPED },
  { title: "In Progress", icon: Clock, color: "text-accent-fg", bg: "bg-accent/10 border-accent/20", items: IN_PROGRESS },
  { title: "Planned", icon: Lightbulb, color: "text-warning", bg: "bg-warning/10 border-warning/20", items: PLANNED },
];

export default function RoadmapPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-bg-primary">
        {/* Hero */}
        <section className="pt-32 pb-20 px-6 text-center border-b border-border-subtle">
          <div className="mx-auto max-w-2xl">
            <h1 className="text-h1 font-bold text-text-primary mb-4 leading-tight">
              What&apos;s coming to SprintHelm.
            </h1>
            <p className="text-lg text-text-secondary">
              We build in public, and we ship. Here&apos;s what&apos;s live today, what&apos;s in
              progress (delivery-history intelligence from your own Jira data), and what&apos;s next
              (benchmarking across your teams and your industry).
            </p>
          </div>
        </section>

        {/* Roadmap columns */}
        <section className="py-20 px-6">
          <div className="mx-auto max-w-content grid grid-cols-1 md:grid-cols-3 gap-6">
            {COLUMNS.map((col) => (
              <div key={col.title} className="rounded-xl bg-bg-surface border border-border-subtle overflow-hidden">
                <div className={`flex items-center gap-2.5 px-6 py-4 border-b border-border-subtle ${col.bg} border`}>
                  <col.icon size={16} className={col.color} />
                  <span className={`text-sm font-bold ${col.color}`}>{col.title}</span>
                  <span className="ml-auto text-xs text-text-disabled">{col.items.length} items</span>
                </div>
                <ul className="p-4 space-y-2">
                  {(col.items as string[]).map((item) => (
                    <li key={item} className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-bg-elevated transition-colors duration-150">
                      <col.icon size={14} className={`${col.color} flex-shrink-0 mt-0.5 opacity-60`} />
                      <span className="text-sm text-text-secondary leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Feedback CTA */}
        <section className="pb-20 px-6 text-center border-t border-border-subtle pt-16">
          <div className="mx-auto max-w-xl">
            <h2 className="text-h3 font-bold text-text-primary mb-3">Want to influence the roadmap?</h2>
            <p className="text-text-secondary text-sm mb-6">
              We prioritise based on customer feedback. If there&apos;s a feature you need, tell us, it goes straight into the queue.
            </p>
            <a
              href="mailto:hello@sprinthelm.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-colors duration-200"
            >
              Send your request, hello@sprinthelm.com
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
