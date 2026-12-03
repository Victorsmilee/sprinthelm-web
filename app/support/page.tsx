"use client";

import { useState } from "react";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { DocModal, type DocEntry } from "@/components/ui/doc-modal";
import { SUPPORT_CONTENT } from "@/lib/support-content";
import { MessageCircle, Mail, Clock, ArrowRight } from "lucide-react";

// Was `export const dynamic = "force-dynamic"`. Nothing on this page reads a
// request: the topics, the SLA table and every article body are module-level
// constants. Forcing dynamic rendering opted a static page out of the CDN for
// no benefit.

const SLAS = [
  {
    plan: "Free",
    channel: "Community + email",
    response: "Best effort",
    color: "text-text-secondary",
  },
  {
    plan: "Pro",
    channel: "Email",
    response: "48 to 72 hours",
    color: "text-accent-fg",
  },
  {
    plan: "Team",
    channel: "Priority email",
    response: "1 business day",
    color: "text-accent-fg",
  },
  {
    plan: "Enterprise",
    channel: "Dedicated support contact",
    response: "Agreed in your contract",
    color: "text-success",
  },
];
// Truth pass 2026-08-04: this table is a published support promise, so it must
// describe a rota we actually staff. Removed "live chat" (no such channel
// exists) and the "4h P1/P2" SLA (implies 24/5 on-call we do not run).
//
// Revisited 2026-12-01. Pro read "Priority email / 24 hours", which broke the
// ladder twice over: it gave Pro the SAME channel as Team, and a BETTER
// number (24 clock-hours beats 1 business day across a weekend), so Team's
// support line stopped being an upgrade reason at all. It also disagreed with
// planCatalog.ts in the app, which promises Pro "within one business day" on
// the plan card and inside the upgrade-confirmation email.
//
// Founder decision: Pro is email at 48 to 72 hours. "Priority" is now the
// Team differentiator and nothing here promises clock-hours. planCatalog.ts
// and the pricing page are updated to match; if you change one, change all.

/**
 * A topic link either opens an article modal (the default) or navigates to a
 * real route when `href` is set. The one href today is the Jira
 * troubleshooting guide, which is a page rather than an article body.
 */
type TopicLink = { label: string; section: string; href?: string };

const TOPICS: { title: string; links: TopicLink[] }[] = [
  {
    title: "Getting started",
    links: [
      { label: "How to import your backlog (CSV / JSON)", section: "Getting started" },
      { label: "Understanding priority scores", section: "Getting started" },
      { label: "Running your first simulation", section: "Getting started" },
      { label: "Reading the Pressure Index", section: "Getting started" },
    ],
  },
  {
    title: "Plans & billing",
    links: [
      { label: "What\u2019s included on each plan", section: "Plans & billing" },
      { label: "How to upgrade your plan", section: "Plans & billing" },
      { label: "Cancellation and refund policy", section: "Plans & billing" },
      { label: "Enterprise pricing", section: "Plans & billing" },
    ],
  },
  {
    title: "Integrations",
    links: [
      { label: "Connecting Jira (Pro+)", section: "Integrations" },
      { label: "CSV export format", section: "Integrations" },
      // Removed 2026-08-04: "Slack notifications setup (Team+)" and
      // "API access (Enterprise)" — neither feature exists, so both were help
      // links to nothing.
      //
      // Added 2026-12-01: the Jira troubleshooting guide at
      // /help/jira-integration had NO inbound link from anywhere on the site
      // and was absent from the sitemap, so it was unreachable by a visitor
      // and invisible to a crawler. It is an external route rather than a
      // modal article, hence `href`.
      { label: "Jira connection problems", section: "Integrations", href: "/help/jira-integration" },
    ],
  },
  {
    title: "Account & security",
    links: [
      { label: "Changing your email or password", section: "Account & security" },
      { label: "Can my team share one account?", section: "Account & security" },
      { label: "Data retention and deletion", section: "Account & security" },
      { label: "Security overview", section: "Account & security" },
    ],
  },
];

/**
 * Match a topic link to its article.
 *
 * Compares apostrophe-insensitively on purpose. These labels are duplicated
 * by hand between TOPICS (above) and SUPPORT_CONTENT (lib/support-content.ts),
 * and on 2026-11-27 "What\u2019s included on each plan" was found dead in
 * production: the topic link used a typographic apostrophe and the article a
 * straight one, so `===` never matched and clicking the link silently did
 * nothing. Nothing surfaced it — openDoc's `if (entry)` swallows a miss, and
 * the repo had no CI. Normalising means a future copy-paste through an editor
 * that smartens quotes cannot resurrect it.
 */
function normalizeLabel(label: string): string {
  return label.replace(/[\u2018\u2019]/g, "'").trim();
}

function findEntry(label: string): DocEntry | undefined {
  const target = normalizeLabel(label);
  return SUPPORT_CONTENT.find((e) => normalizeLabel(e.label) === target);
}

export default function SupportPage(): React.JSX.Element {
  const [activeDoc, setActiveDoc] = useState<DocEntry | null>(null);

  const openDoc = (label: string) => {
    const entry = findEntry(label);
    if (entry) setActiveDoc(entry);
  };

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-bg-primary">
        {/* Hero */}
        <section className="pt-32 pb-20 px-6 text-center border-b border-border-subtle">
          <div className="mx-auto max-w-2xl">
            <h1 className="text-h1 font-bold text-text-primary mb-4 leading-tight">
              We&apos;re here to help.
            </h1>
            <p className="text-lg text-text-secondary">
              Browse common topics, check your support SLA, or reach out directly.
            </p>
          </div>
        </section>

        {/* Topics grid */}
        <section className="py-20 px-6 border-b border-border-subtle">
          <div className="mx-auto max-w-content">
            <h2 className="text-h3 font-bold text-text-primary mb-10">Common topics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {TOPICS.map((topic) => (
                <div key={topic.title} className="p-6 rounded-xl bg-bg-surface border border-border-subtle">
                  <h3 className="text-base font-bold text-text-primary mb-4">{topic.title}</h3>
                  <ul className="space-y-2.5">
                    {topic.links.map((link) => (
                      <li key={link.label}>
                        {link.href ? (
                          <a
                            href={link.href}
                            className="w-full flex items-center justify-between text-sm text-text-secondary hover:text-text-primary transition-colors duration-150 group text-left"
                          >
                            <span>{link.label}</span>
                            <ArrowRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 flex-shrink-0 ml-2" />
                          </a>
                        ) : (
                          <button
                            onClick={() => openDoc(link.label)}
                            className="w-full flex items-center justify-between text-sm text-text-secondary hover:text-text-primary transition-colors duration-150 group text-left"
                          >
                            <span>{link.label}</span>
                            <ArrowRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 flex-shrink-0 ml-2" />
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="text-sm text-text-disabled mt-6 text-center">
              Full documentation at{" "}
              <a href="/docs" className="text-text-secondary hover:text-text-primary underline underline-offset-2 transition-colors duration-150">
                sprinthelm.com/docs
              </a>
            </p>
          </div>
        </section>

        {/* SLA table */}
        <section className="py-20 px-6 border-b border-border-subtle">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-h3 font-bold text-text-primary mb-8">Support response times</h2>
            <div className="rounded-xl bg-bg-surface border border-border-subtle overflow-hidden">
              <div className="grid grid-cols-3 px-6 py-3 border-b border-border-subtle">
                <span className="text-label text-text-disabled uppercase tracking-wider">Plan</span>
                <span className="text-label text-text-disabled uppercase tracking-wider">Channel</span>
                <span className="text-label text-text-disabled uppercase tracking-wider">Response</span>
              </div>
              {SLAS.map((row) => (
                <div key={row.plan} className="grid grid-cols-3 px-6 py-4 border-b border-border-subtle last:border-0 items-center">
                  <span className={`text-sm font-semibold ${row.color}`}>{row.plan}</span>
                  <span className="text-sm text-text-secondary">{row.channel}</span>
                  <div className="flex items-center gap-2">
                    <Clock size={13} className="text-text-disabled" />
                    <span className="text-sm text-text-secondary">{row.response}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="py-20 px-6">
          <div className="mx-auto max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-xl bg-bg-surface border border-border-subtle">
              <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-5">
                <Mail size={20} className="text-accent-fg" />
              </div>
              <h3 className="text-base font-bold text-text-primary mb-2">Email support</h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-5">
                For billing questions, account issues, and general support.
              </p>
              <a href="mailto:hello@sprinthelm.com" className="text-sm font-semibold text-accent-fg hover:text-accent-fg/80 transition-colors duration-200">
                hello@sprinthelm.com
              </a>
            </div>
            <div className="p-8 rounded-xl bg-bg-surface border border-accent/30">
              <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-5">
                <MessageCircle size={20} className="text-accent-fg" />
              </div>
              <h3 className="text-base font-bold text-text-primary mb-2">Enterprise support</h3>
              {/*
                Was "SLA-backed support with a dedicated Customer Success
                Manager" — two sections below the table row that says "Agreed
                in your contract", and the same claim the 2026-08-04 pass
                removed from the pricing page and /contact/enterprise for
                implying an on-call rota and a staffed CSM function we do not
                have. It is what the contract says it is.
              */}
              <p className="text-sm text-text-secondary leading-relaxed mb-5">
                A named contact and a response time agreed in your contract.
              </p>
              <a href="mailto:hello@sprinthelm.com" className="text-sm font-semibold text-accent-fg hover:text-accent-fg/80 transition-colors duration-200">
                hello@sprinthelm.com
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <DocModal entry={activeDoc} onClose={() => setActiveDoc(null)} />
    </>
  );
}
