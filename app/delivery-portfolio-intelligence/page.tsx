/**
 * Category landing page for the product's canonical category term.
 *
 * ON THE NAME. An SEO plan proposed building this page around "delivery
 * decision intelligence". That term is RETIRED: the canonical one is
 * "Delivery & Portfolio Intelligence", and the "product has one name" block
 * in cypress/e2e/no-historical-learning.cy.ts enforces it across every page
 * in the sitemap. Reviving a retired name to chase search traffic would undo
 * a deliberate positioning decision, so the copy uses the canonical term and
 * the page earns traffic from DESCRIPTIVE queries instead — sprint simulation
 * software, agile Monte Carlo forecasting, multi-team capacity planning —
 * which are not brand terms and not retired.
 *
 * WHY A PAGE AND NOT A BLOG POST. This carries commercial intent: someone
 * searching it wants a tool, not an explainer. It needs its own canonical,
 * its own FAQPage schema and a CTA — which a post would carry less
 * convincingly.
 *
 * The three comparison and explainer pieces live in the blog instead, because
 * those searches are informational.
 *
 * CONTENT RULE, same as the rest of the site: every number here is either
 * PMI's published figure (cited, with the table named) or something this
 * product actually computes. Nothing is estimated to make a point.
 */

import Link from "next/link";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { appSignupUrl, NEW_TAB } from "@/lib/site";
import { ArrowRight } from "lucide-react";

export const metadata = {
  alternates: { canonical: "/delivery-portfolio-intelligence" },
  title: "Delivery & Portfolio Intelligence, Explained | SprintHelm",
  description:
    "Replace velocity guesswork with probability: simulate a whole portfolio against the capacity of the team you configure, and price a forced commitment before you make it.",
  keywords: [
    // Descriptive queries, not the retired brand term. These are what people
    // type when they do not yet know a product name.
    "sprint simulation software",
    "agile Monte Carlo forecasting",
    "engineering delivery intelligence",
    "software delivery risk assessment",
    "capacity planning multi-team backlog",
  ],
};

/**
 * On-page Q&A, also emitted as FAQPage schema below.
 *
 * The answers are written to be read, not to be scraped: each one answers the
 * question in its first sentence, which is what Google lifts into a rich
 * result and what a reader actually wants.
 */
const FAQS: { q: string; a: string }[] = [
  {
    q: "What is delivery and portfolio intelligence?",
    a: "Delivery and portfolio intelligence is the practice of answering delivery commitments with probability rather than opinion. Instead of asking a team whether a roadmap is achievable and recording the answer, you simulate the backlog against the capacity the team actually has, and get a distribution: this project lands in sprint 6 half the time and sprint 8 in the pessimistic case. The decision is still a human one. What changes is that it is made against a number somebody can check, rather than the confidence of whoever spoke last.",
  },
  {
    q: "How is it different from velocity tracking?",
    a: "Velocity is a single average of what a team finished in past sprints, and a single average cannot express risk. Two teams with an identical velocity of 40 points can have completely different odds of finishing a 120-point project, because one has a wide spread and the other is consistent. A simulation keeps the spread instead of averaging it away, so the output is a probability rather than a date that happens to be the midpoint.",
  },
  {
    q: "What does Monte Carlo simulation add to sprint planning?",
    a: "It converts estimates you already have into a range you can commit to. A Monte Carlo run samples each project's effort thousands of times against your team's capacity, then reports where the finishes cluster: a likely sprint (the 50th percentile) and a conservative one (the 85th). The conservative number is the one to put in front of a board, because it is the date you can hold when something goes wrong, not the date that assumes nothing does.",
  },
  {
    q: "Can it tell us whether we can take on one more project?",
    a: "That is the question it exists for. Adding a project to a portfolio does not slow that project down, it slows everything already in flight, and the cost lands on commitments somebody has already made. A delivery simulation answers with the specifics: which existing projects slip, by how many sprints, and what the delay is worth in euros given your own revenue-at-risk and team-cost assumptions.",
  },
  {
    q: "Do we have to replace Jira to use it?",
    a: "No, and you should not want to. This is a layer above the tracker, not a replacement for it: it reads a backlog, simulates it, and tells you what the plan implies. SprintHelm imports from Jira one way, or from CSV and JSON, and writes nothing back. Teams keep managing day-to-day work where they already do.",
  },
  {
    q: "How accurate is a delivery forecast?",
    a: "A forecast is only as good as the estimates feeding it, and a simulation does not fix bad estimates. What it does fix is the pretence of certainty. If your inputs are rough, the distribution comes back wide, and a wide distribution is itself the finding: it tells you the commitment is not safe to make yet. A narrow single date derived from the same rough inputs hides exactly that.",
  },
];

/** Industry context. PMI's figures, cited, with the table named. */
const PMI_URL =
  "https://www.pmi.org/-/media/pmi/documents/public/pdf/learning/thought-leadership/pulse/pmi_pulse_2021.pdf";

export default function DeliveryDecisionIntelligencePage(): React.JSX.Element {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <>
      <JsonLd data={[faqSchema]} />
      <Nav />
      <main className="min-h-screen bg-bg-primary">
        {/* Hero */}
        <section className="pt-32 pb-16 px-6 border-b border-border-subtle">
          <div className="mx-auto max-w-prose">
            <p className="text-label font-semibold text-accent-fg uppercase tracking-widest mb-4">
              The category
            </p>
            <h1 className="text-h1 font-bold text-text-primary leading-tight text-balance mb-6">
              Delivery &amp; portfolio intelligence: committing to a roadmap with a number
              instead of a feeling
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              Roughly 45% of projects are not delivered on time, and the figure has barely moved in
              years. The reason is rarely that teams cannot estimate. It is that the estimate gets
              converted into a single date, the range is thrown away, and the commitment is made
              against the date.
            </p>
          </div>
        </section>

        {/* The problem */}
        <section className="py-16 px-6 border-b border-border-subtle">
          <div className="mx-auto max-w-prose space-y-5 text-text-secondary leading-relaxed">
            <h2 className="text-h3 font-bold text-text-primary">
              Why velocity is the wrong instrument
            </h2>
            <p>
              Velocity answers &ldquo;how much did we finish on average?&rdquo; That is a useful
              number for a retrospective and a dangerous one for a commitment, because an average
              has no shape. Two teams both averaging 40 points a sprint can have very different
              odds of finishing a 120-point project: one is consistent, the other alternates between
              25 and 55 and will miss far more often than its average suggests.
            </p>
            <p>
              Dividing scope by velocity produces a date that is right about half the time, and
              presenting it as a plan is what the{" "}
              <Link href="/blog/why-45-percent-of-launches-miss-their-date" className="text-accent-fg underline underline-offset-2">
                velocity trap
              </Link>{" "}
              describes. Nobody lied. The arithmetic simply discarded the only part of the data that
              carried the risk.
            </p>
            <p>
              PMI&apos;s{" "}
              <a href={PMI_URL} target="_blank" rel="noopener noreferrer" className="text-accent-fg underline underline-offset-2">
                Pulse of the Profession 2021
              </a>{" "}
              reports 55% of projects completed on time, 34% experiencing scope creep and 12%
              written off entirely (Figure 2, global means). Those numbers moved four points in
              three years of the profession trying hard, which suggests the problem is not effort.
            </p>
          </div>
        </section>

        {/* What it replaces it with */}
        <section className="py-16 px-6 border-b border-border-subtle">
          <div className="mx-auto max-w-prose space-y-5 text-text-secondary leading-relaxed">
            <h2 className="text-h3 font-bold text-text-primary">
              What delivery and portfolio intelligence does instead
            </h2>
            <p>
              It keeps the range. Rather than collapsing estimates into one date, a delivery
              simulation samples them thousands of times against the capacity your team actually
              has, and reports where the finishes land:
            </p>
            <ul className="list-disc list-inside space-y-2 marker:text-accent-fg">
              <li>
                <strong className="text-text-primary">A likely finish</strong> and a{" "}
                <strong className="text-text-primary">conservative finish</strong> per project, not
                a single number. The conservative one is what belongs in a board deck, because it
                is the date you can hold when something goes wrong.
              </li>
              <li>
                <strong className="text-text-primary">A completion probability</strong> against a
                target date, so &ldquo;we think so&rdquo; becomes &ldquo;62%&rdquo; and the
                conversation can move on to what to cut.
              </li>
              <li>
                <strong className="text-text-primary">The cost of forcing something in</strong>:
                which existing commitments slip, by how long, and what that is worth against your
                own revenue and team-cost assumptions.
              </li>
            </ul>
            <p>
              None of this decides anything for you. A 62% probability is not an instruction. It is
              a fact that a room full of people can argue about honestly, which is a different
              argument from the one where the loudest estimate wins.
            </p>
            <p>
              The arithmetic behind each of those outputs is published on the{" "}
              <Link href="/#methodology" className="text-accent-fg underline underline-offset-2">
                methodology section
              </Link>{" "}
              rather than described as proprietary.
            </p>
          </div>
        </section>

        {/* FAQ — on-page, and the FAQPage schema above mirrors it exactly */}
        <section className="py-16 px-6 border-b border-border-subtle">
          <div className="mx-auto max-w-prose">
            <h2 className="text-h3 font-bold text-text-primary mb-8">Common questions</h2>
            <dl className="space-y-8">
              {FAQS.map(({ q, a }) => (
                <div key={q}>
                  <dt className="text-base font-semibold text-text-primary mb-2">{q}</dt>
                  <dd className="text-text-secondary leading-relaxed">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-6 text-center">
          <div className="mx-auto max-w-xl">
            <h2 className="text-h3 font-bold text-text-primary mb-3">
              See it on your own backlog
            </h2>
            <p className="text-text-secondary mb-7 leading-relaxed">
              The sprint planner is free, needs no card and never expires. Or try the portfolio
              simulator on sample data without an account at all.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href={appSignupUrl("free")}
                {...NEW_TAB}
                data-track="signup_started"
                data-track-location="dpi_page"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-colors duration-200"
              >
                Start free, no card <ArrowRight size={15} />
              </Link>
              <Link
                href="/demo"
                {...NEW_TAB}
                data-track="demo_viewed"
                data-track-location="dpi_page"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border-subtle text-text-primary text-sm font-semibold hover:border-border-active transition-colors duration-200"
              >
                See it on sample data
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
