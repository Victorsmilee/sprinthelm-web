import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { PortfolioDemo } from "@/components/demo/PortfolioDemo";
import { Play } from "lucide-react";

export const metadata = {
  title: "Portfolio demo, see what one more project costs | SprintHelm",
  description:
    "An interactive demonstration: three projects against one shared team, then leadership adds a fourth. Watch the completion probabilities move. No account needed.",
  alternates: { canonical: "/demo" },
};

const DECISIONS = [
  {
    q: "Take it, and say what it costs.",
    a: "Accept the new project and go back to the business with the number: compliance drops to a coin-flip. The decision still gets made, but nobody is surprised in March.",
  },
  {
    q: "Take it, and move something out.",
    a: "Protect the commitment that cannot slip by pushing a lower-value project into the next horizon. The simulation shows which one buys back the most probability.",
  },
  {
    q: "Take it, and add capacity.",
    a: "Model the hire or the contractor before the req is opened, and show what the added capacity actually buys in delivered projects, not in headcount.",
  },
];

export default function DemoPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-bg-primary">
        {/* Hero */}
        <section className="pt-32 pb-12 px-6 text-center border-b border-border-subtle">
          <div className="mx-auto max-w-3xl">
            <div className="inline-flex items-center gap-2 text-sm text-accent-fg bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5 mb-8">
              <Play size={13} />
              Interactive demonstration
            </div>
            <h1 className="text-h1 font-bold text-text-primary mb-6 text-balance leading-tight">
              What does one more project actually cost?
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
              A team has three commitments and one shared pool of capacity. Leadership asks for a fourth,
              without moving a deadline or dropping anything. Press the button and watch which commitment
              pays for it. No account, no signup.
            </p>
          </div>
        </section>

        {/* The demo */}
        <section className="py-16 px-6 border-b border-border-subtle">
          <PortfolioDemo />
        </section>

        {/* What a leader does with it */}
        <section className="py-20 px-6 border-b border-border-subtle">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-h2 font-bold text-text-primary mb-4">
              Three defensible answers, instead of one hopeful yes.
            </h2>
            <p className="text-text-secondary leading-relaxed mb-10">
              The value is not the red number. It is walking into the room with the trade-off already
              priced, so the conversation is about which option the business wants rather than whether
              the plan is realistic.
            </p>
            <div className="space-y-5">
              {DECISIONS.map((d) => (
                <div key={d.q} className="p-6 rounded-xl bg-bg-surface border border-border-subtle">
                  <h3 className="text-base font-semibold text-text-primary mb-2">{d.q}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{d.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How this maps to the product */}
        <section className="py-20 px-6">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-h2 font-bold text-text-primary mb-4">What this is, honestly.</h2>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                This page runs a simplified version of the real mechanic: projects drawing on one shared
                team, estimates treated as uncertain rather than exact, and a completion probability per
                project instead of a single date. The numbers you see are computed in your browser from
                the sample portfolio above, so nothing here is a fabricated customer result.
              </p>
              <p>
                The product does more than this page can: it scores your backlog, models your team by role
                and seniority, prices the consequence of an override in euros and attrition risk, and
                writes the summary you hand to a stakeholder. The Portfolio Simulator is available on the
                Team plan; the sprint planner is free to start.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
