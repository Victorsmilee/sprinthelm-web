import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { FileText, ArrowRight } from "lucide-react";
import LegalShell from "@/components/legal/LegalShell";

export const metadata = {
  // Without this the root layout's `canonical: "/"` is INHERITED, so this
  // page told Google it was a duplicate of the homepage.
  alternates: { canonical: "/dpa" },
  title: "Data Processing Agreement, SprintHelm",
  description: "SprintHelm's Data Processing Agreement for Enterprise customers under GDPR.",
};

const SECTIONS = [
  {
    title: "1. Parties",
    body: "This Data Processing Agreement is entered into between Eben EIO Global OÜ, registry code 17632520, the entity that develops and operates SprintHelm (\"Data Processor\"), and the Customer entity identified in the SprintHelm Enterprise order form (\"Data Controller\"). It supplements and forms part of the SprintHelm Enterprise Terms of Service.",
  },
  {
    title: "2. Scope of Processing",
    body: "SprintHelm processes Customer Data solely to provide the SprintHelm platform services as described in the Enterprise agreement. Processing includes: storing and analysing backlog ticket data, running Monte Carlo simulations against team capacity inputs, generating AI-powered summaries, and maintaining simulation history in the Customer's account.",
  },
  {
    title: "3. Data Subject Categories",
    body: "The Customer Data processed may relate to: employees and contractors of the Customer, as counts by role and seniority rather than as identified individuals — the team model holds no employee names and SprintHelm neither requires nor requests them; end users of the Customer's products (referenced indirectly in ticket descriptions and priority inputs). Where a Customer types a name into free-text content it controls, such as a ticket description or a PRD it uploads, SprintHelm processes that text as submitted; the Terms ask Customers not to do so. SprintHelm does not require or process sensitive personal data (as defined in GDPR Article 9) in the normal course of service delivery.",
  },
  {
    // Corrected 2026-08-04 (launch truth pass). This section is a CONTRACTUAL
    // representation the Controller relies on as its Article 28 basis, not
    // marketing copy, so it must describe only measures that are actually in
    // place. Previously claimed "SOC 2 Type II certification (report available
    // under NDA on request)" — we hold no such certification and no report
    // exists — plus "annual penetration testing" and "role-based permissions"
    // (RBAC is not built). Add a measure back only once it is real, and have
    // counsel review any change to this section.
    title: "4. Security Measures",
    body: "SprintHelm maintains the following technical and organisational measures: TLS 1.3 encryption in transit; AES-256 encryption at rest; row-level access controls that scope every stored record to its owning account; third-party integration credentials (such as Jira OAuth tokens) encrypted with AES-256-GCM under a per-environment key before storage; payment card data handled entirely by Stripe and never received by SprintHelm; incident response procedures with 72-hour breach notification to affected Controllers. SprintHelm is not currently SOC 2 certified and does not hold a SOC 2 report. Our current certification status and roadmap are published at sprinthelm.com/security, and we will complete Controller security questionnaires on request.",
  },
  {
    title: "5. Sub-processors",
    body: "SprintHelm uses the following sub-processors in the delivery of its services: cloud infrastructure and database (Supabase, EU West Europe region); web hosting and edge network (Vercel, global CDN); hosting of the simulation engine (Railway, EU West region, Amsterdam, Netherlands, which receives the backlog submitted for a forecast, what-if, AI summary or PRD extraction for the duration of that request, retains no copy afterwards, and is the component that calls the AI inference provider); product analytics for the marketing website only (Vercel Web Analytics, cookieless and aggregate, which receives no Customer Data); optional research-survey delivery on the marketing website only (Formspree, which receives only the answers a visitor chooses to submit and no Customer Data); payment processing (Stripe Payments Europe, Ltd., Ireland); AI inference (Anthropic, United States); transactional email, covering account, billing and service notifications (Resend, United States, which receives the recipient email address and the message content); API rate limiting (Upstash, which receives a derived request identifier and no message content); error monitoring (Sentry, hosted on Sentry's EU region with error data stored in Germany; Sentry Inc. is United States-headquartered and may access that data when providing support; it receives error messages, stack traces and the failing route, and is configured to receive no request or response contents, no cookies or session data, no IP addresses and no Customer Data, with session recording disabled); and ticket-system integration (Atlassian, only when the Customer connects a Jira workspace, in which case Atlassian receives the API calls SprintHelm makes on the user's behalf). A full sub-processor list with entity names and processing locations is also reflected in the SprintHelm Privacy Policy at sprinthelm.com/privacy. SprintHelm will provide 30 days' notice of material changes to sub-processors.",
  },
  {
    title: "6. Data Transfers",
    body: "Customer Data is stored and processed in the EU: at rest in Supabase (EU West Europe region), and in transit through the simulation engine on Railway (EU West, Amsterdam), which computes a forecast and retains no copy. Alternative processing regions are not currently offered; where a Customer requires one, SprintHelm will confirm feasibility in writing before any commitment is made. Payment processing is contracted with Stripe Payments Europe, Ltd. (Ireland), which is within the EEA; any onward transfer by Stripe to its own group companies is governed by Stripe's Standard Contractual Clauses as controller-to-processor terms between Stripe and SprintHelm. Where sub-processors are located outside the EEA, including Anthropic (United States), Resend (United States), Upstash, Vercel (global CDN), Formspree (United States), and Atlassian (where its OAuth and API servers are operated for the Customer's Jira site), SprintHelm relies on Standard Contractual Clauses (SCCs) as the transfer mechanism. Error-monitoring data is not an EEA-outbound transfer of stored data: Sentry is configured on Sentry's EU region and that data is stored in Germany. SCCs additionally cover any access by Sentry Inc. (United States) in the course of providing support. Atlassian's data-transfer disclosures additionally apply when the Customer has connected a Jira workspace.",
  },
  {
    title: "7. Data Retention & Deletion",
    body: "SprintHelm retains Customer Data for the duration of the Enterprise subscription plus 30 days. Upon termination or written request, Customer Data will be deleted from production systems within 30 days and from backup systems within 90 days. A deletion confirmation is available on request.",
  },
  {
    title: "8. Data Subject Rights",
    body: "SprintHelm will assist the Controller in responding to Data Subject rights requests (access, rectification, erasure, portability, restriction) within the timescales required by applicable law. Requests should be submitted to hello@sprinthelm.com.",
  },
];

export default function DpaPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-bg-primary">
        {/* Hero */}
        <section className="pt-32 pb-20 px-6 text-center border-b border-border-subtle">
          <div className="mx-auto max-w-2xl">
            <div className="inline-flex items-center gap-2 text-sm text-accent-fg bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5 mb-8">
              <FileText size={13} />
              Enterprise
            </div>
            <h1 className="text-h1 font-bold text-text-primary mb-4 leading-tight">
              Data Processing Agreement
            </h1>
            <p className="text-lg text-text-secondary">
              SprintHelm&apos;s DPA formalises our obligations as a data processor under GDPR and equivalent regulations.
              Available to Enterprise customers.
            </p>
          </div>
        </section>

        {/* Last updated */}
        <section className="py-6 px-6 border-b border-border-subtle">
          <div className="mx-auto max-w-3xl">
            <p className="text-caption text-text-disabled">Last updated: December 2026 · Effective for all Enterprise agreements signed after this date</p>
          </div>
        </section>

        {/* Sections */}
        <section className="py-20 px-6">
          <LegalShell>
            <div className="space-y-8">
              {SECTIONS.map((section) => (
                <div key={section.title}>
                  <h2 className="text-base font-bold text-text-primary mb-3">{section.title}</h2>
                  <p className="text-sm text-text-secondary leading-relaxed">{section.body}</p>
                </div>
              ))}
            </div>
          </LegalShell>
        </section>

        {/* Execute DPA */}
        <section className="py-16 px-6 border-t border-border-subtle text-center">
          <div className="mx-auto max-w-xl">
            <h2 className="text-h3 font-bold text-text-primary mb-3">Ready to execute a DPA?</h2>
            <p className="text-sm text-text-secondary mb-6">
              Contact us with your legal entity name and billing email. We&apos;ll send a countersigned DPA within 5 business days.
            </p>
            <a
              href="mailto:hello@sprinthelm.com?subject=DPA Request"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-colors duration-200"
            >
              Request DPA, hello@sprinthelm.com
              <ArrowRight size={14} />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
