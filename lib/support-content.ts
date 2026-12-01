import type { DocEntry } from "@/components/ui/doc-modal";

export const SUPPORT_CONTENT: DocEntry[] = [
  // Getting started
  {
    section: "Getting started",
    label: "How to import your backlog (CSV / JSON)",
    content: `
<p>SprintHelm supports backlog import via CSV file or manual entry. Here's how to get your tickets into the system.</p>

<h2>CSV import</h2>
<p>The fastest way to import a large backlog is via CSV. You can export from Jira, Linear, Shortcut, or any project management tool and upload directly.</p>
<h3>Required columns</h3>
<ul>
  <li><strong>title</strong> — Ticket name or summary</li>
  <li><strong>effort_points</strong> — Story point estimate (integer, minimum 1)</li>
  <li><strong>revenue_impact</strong> — Score 1–5</li>
  <li><strong>incident_risk_if_ignored</strong> — Score 1–5</li>
  <li><strong>tech_debt_severity</strong> — Score 1–5</li>
  <li><strong>cx_impact</strong> — Score 1–5</li>
  <li><strong>strategic_alignment</strong> — Score 1–5</li>
  <li><strong>deadline_sensitivity</strong> — Score 1–5</li>
</ul>
<p>Optional columns: <strong>id</strong> (your internal ticket ID), <strong>description</strong>, <strong>labels</strong>.</p>

<h2>Manual entry</h2>
<p>For smaller backlogs (under 15 tickets), use the inline entry form. Add each ticket by clicking <strong>+ Add Ticket</strong> and filling in the fields directly. This is the fastest path for a quick simulation.</p>

<h2>From Jira</h2>
<ol>
  <li>Open your Jira board → Backlog view</li>
  <li>Select all tickets → <strong>Export → CSV (current fields)</strong></li>
  <li>Open the CSV in a spreadsheet, rename columns to match SprintHelm's format</li>
  <li>Add impact score columns (manually or using your team's scoring process)</li>
  <li>Upload to SprintHelm</li>
</ol>
<p>On Pro+ plans, use the native Jira integration to skip the manual CSV step. See the Jira integration documentation for setup instructions.</p>

<h2>Common import errors</h2>
<ul>
  <li><strong>"Missing required column: effort_points"</strong> — Check that your CSV header row uses exactly <code>effort_points</code> (underscore, not space)</li>
  <li><strong>"Score out of range"</strong> — All impact scores must be integers between 1 and 5</li>
  <li><strong>"Too many tickets"</strong> — Free plan is limited to 15 tickets. Upgrade to Pro for up to 500 tickets.</li>
</ul>
    `,
  },
  {
    section: "Getting started",
    label: "Understanding priority scores",
    content: `
<p>SprintHelm scores and ranks your backlog using a six-factor weighted model. Here's how to read the scores and what they mean.</p>

<h2>What is a priority score?</h2>
<p>Each ticket receives a weighted priority score from 0–100, calculated from six impact dimensions:</p>
<ul>
  <li>Revenue impact (25% default weight)</li>
  <li>Incident risk if ignored (20%)</li>
  <li>Customer experience impact (20%)</li>
  <li>Tech debt severity (15%)</li>
  <li>Strategic alignment (10%)</li>
  <li>Deadline sensitivity (10%)</li>
</ul>
<p>The score determines the ticket's priority rank in your backlog. Rank 1 = highest priority.</p>

<h2>How to read the rank</h2>
<p>SprintHelm shows both the absolute priority score and the priority rank. A score of 84.2 means the ticket is in the top tier — something your team should strongly consider including in the current sprint. A score below 40 suggests the ticket is a low-priority candidate.</p>

<h2>Value density</h2>
<p>In addition to priority rank, SprintHelm also shows value density: priority score ÷ effort points. This identifies the tickets that deliver the most impact for the least effort — the ideal candidates for a sprint where capacity is constrained.</p>

<h2>Why my high-priority ticket is ranked lower than expected</h2>
<p>Check the other dimensions. A ticket might score 5/5 on revenue impact but 1/5 on all other dimensions, resulting in a moderate overall score. This is by design — a ticket that only scores high on one dimension is less universally important than one that scores consistently across multiple dimensions. If you believe a dimension is being underweighted for your team's context, you can customise the scoring weights on any plan, including Free.</p>
    `,
  },
  {
    section: "Getting started",
    label: "Running your first simulation",
    content: `
<p>A sprint simulation takes your team configuration and backlog as inputs, runs 1,000 Monte Carlo iterations, and returns a probabilistic delivery forecast. Here's how to run one.</p>

<h2>Before you run</h2>
<p>Make sure you have:</p>
<ul>
  <li>At least one team configured: a name, plus how many people you have at each role and seniority (backend, frontend, QA &times; junior, mid, senior)</li>
  <li>At least one ticket in your backlog with effort points and impact scores</li>
  <li>A sprint length selected (1 or 2 weeks)</li>
</ul>

<h2>Running the simulation</h2>
<p>Click <strong>Run Sprint Plan</strong>. The simulation runs in approximately 2–5 seconds. SprintHelm will return:</p>
<ul>
  <li><strong>Completion probability</strong> — How likely the sprint is to complete on time</li>
  <li><strong>Pressure Index</strong> — Green / yellow / red sprint health signal</li>
  <li><strong>P50 and P90 delivery dates</strong> — Median and 90th-percentile completion dates</li>
  <li><strong>Prioritised ticket list</strong> — Your backlog ordered by priority score</li>
</ul>

<h2>What to do with the results</h2>
<p>If your completion probability is <strong>above 70%</strong>: your sprint plan is healthy. Review the priority order and make sure the highest-ranked tickets are in scope.</p>
<p>If your probability is <strong>50–70%</strong>: consider deferring 1–2 lower-priority tickets to create headroom. Re-run after adjusting.</p>
<p>If your probability is <strong>below 50%</strong>: the sprint is overloaded. You need to defer scope or adjust your team configuration.</p>

<h2>Iterating on the plan</h2>
<p>The simulation re-runs automatically whenever you change inputs. Try removing a ticket, changing sprint length, or adjusting team composition to see how the probability changes. There's no limit on the number of simulation runs.</p>
    `,
  },
  {
    section: "Getting started",
    label: "Reading the Pressure Index",
    content: `
<p>The Pressure Index is a sprint health signal with three states: green, yellow, and red.</p>

<h2>Green — Healthy sprint</h2>
<p>Completion probability above 70%, capacity is not exceeded, and risk is well-distributed across tickets. No action required — proceed with the current plan.</p>

<h2>Yellow — Elevated risk</h2>
<p>One or more risk factors are elevated. Completion probability may be between 50–70%, or a small number of tickets carry a disproportionate share of the delivery risk. Review the sprint and decide which tickets you'd be willing to defer if needed.</p>

<h2>Red — Intervention needed</h2>
<p>Completion probability is below 50%, or capacity is significantly exceeded. The sprint as planned has worse-than-even odds. Defer tickets, adjust the team, or extend the sprint length before committing to this scope.</p>

<h2>Why my Index seems wrong</h2>
<p>The Pressure Index is calculated from your simulation inputs. If the Index seems too pessimistic, check:</p>
<ul>
  <li>Is your <strong>team composition</strong> right? Capacity is the sum of each role-and-seniority cell times its per-sprint baseline, so a missing senior engineer or a miscounted QA will under- or over-state what the team can absorb.</li>
  <li>Are your <strong>tech debt severity scores</strong> accurate? High scores on multiple tickets amplify estimation risk.</li>
  <li>Is the <strong>sprint length</strong> set to the right value?</li>
</ul>
    `,
  },
  // Plans & billing
  {
    section: "Plans & billing",
    label: "What\u2019s included on each plan",
    content: `
<p>These lists mirror the plan catalog the billing system itself reads, so they cannot drift from what you are actually sold. Prices are in EUR, per month.</p>

<h2>Free &mdash; &euro;0, no card</h2>
<ul>
  <li>Up to 15 tickets</li>
  <li>Backlog scoring engine</li>
  <li>3 sprint history records</li>
  <li>ERHC complexity badges</li>
</ul>
<p>Free is permanently free. There is no trial period on it and no expiry.</p>

<h2>Pro &mdash; &euro;9</h2>
<p>Everything in Free, plus:</p>
<ul>
  <li>Unlimited backlog scoring</li>
  <li>Pressure Index, full score and history</li>
  <li>Monte Carlo simulation, full access</li>
  <li>Estimation risk scoring</li>
  <li>Sprint Health Check</li>
  <li>Team composition modelling by role and seniority</li>
  <li>Team composition change scenarios</li>
  <li>AI Executive Summary, 50 per month</li>
  <li>Project Completion Forecaster</li>
  <li>PRD Template Generator, 15 per month</li>
  <li>PRD upload and ticket extraction, 20 per month</li>
  <li>PDF and TXT export</li>
  <li>Sprint ROI Calculator with ROI %</li>
  <li>Jira integration</li>
  <li>Email support within one business day</li>
</ul>

<h2>Team &mdash; &euro;19.99</h2>
<p>Everything in Pro, plus:</p>
<ul>
  <li>AI Executive Summary, 200 per month</li>
  <li>PRD ticket extraction, 20 per month</li>
  <li>Portfolio Simulator: capacity and consequence across every project against one shared team</li>
  <li>Board-ready PDF report</li>
  <li>Jira integration with backlog import</li>
  <li>Priority email support</li>
</ul>

<h2>Enterprise &mdash; custom</h2>
<p>Everything in Team, plus:</p>
<ul>
  <li>Unlimited AI summaries</li>
  <li>Pressure Index webhook alerts</li>
  <li>Dedicated support</li>
  <li>A signed Data Processing Agreement</li>
</ul>

<h2>What no plan includes yet</h2>
<p>Worth stating plainly, because other tools in this category do have these and we would rather you found out here than after paying:</p>
<ul>
  <li><strong>Shared accounts, seats and roles.</strong> Every plan is single-user today. Team is about seeing every project in one portfolio, not about seat count.</li>
  <li><strong>A public API.</strong> No keys, no endpoints.</li>
  <li><strong>SSO, SAML or RBAC.</strong></li>
  <li><strong>Bring-your-own Anthropic key.</strong> Every tier uses our shared access against your monthly allocation.</li>
  <li><strong>Writing anything back to Jira.</strong> The import is one-way.</li>
  <li><strong>Live chat support.</strong> Support is by email.</li>
</ul>
<p>Several of these are on the roadmap. If one of them decides your purchase, email <a href="mailto:hello@sprinthelm.com">hello@sprinthelm.com</a> and ask where it stands before you buy.</p>
    `,
  },
  {
    section: "Plans & billing",
    label: "How to upgrade your plan",
    content: `
<p>You can upgrade from Free to Pro or Team at any time from your account settings.</p>

<h2>Upgrading to Pro or Team</h2>
<ol>
  <li>Sign in to your account at <strong>app.sprinthelm.com</strong></li>
  <li>Click your profile → <strong>Settings → Billing</strong></li>
  <li>Select <strong>Upgrade Plan</strong></li>
  <li>Choose Pro or Team and confirm your payment details</li>
</ol>
<p>Upgrades take effect immediately. You'll be charged a prorated amount for the remainder of the current billing period.</p>

<h2>Upgrading to Enterprise</h2>
<p>Enterprise plans are custom-priced based on your organisation's size and requirements. Contact us at <a href="mailto:hello@sprinthelm.com">hello@sprinthelm.com</a> or via the <a href="/contact/enterprise">Enterprise contact page</a> to discuss pricing and onboarding.</p>

<h2>Payment methods</h2>
<p>SprintHelm accepts all major credit and debit cards (Visa, Mastercard, American Express). Enterprise plans can be invoiced. We do not accept PayPal or bank transfers for self-serve plans.</p>

<h2>Billing cycle</h2>
<p>Plans are billed monthly. There is no annual billing option today: every plan has a single monthly price, and there is no annual price to discount. If paying yearly would help you, email <a href="mailto:hello@sprinthelm.com">hello@sprinthelm.com</a> and we will tell you honestly whether we can set it up.</p>
    `,
  },
  {
    section: "Plans & billing",
    label: "Cancellation and refund policy",
    content: `
<p>You can cancel your SprintHelm subscription at any time from your account settings.</p>

<h2>How to cancel</h2>
<ol>
  <li>Sign in to your account</li>
  <li>Go to <strong>Settings → Billing → Cancel subscription</strong></li>
  <li>Confirm cancellation</li>
</ol>
<p>Your plan will remain active until the end of your current billing period. After that, your account will revert to the Free plan. Your data is retained — you won't lose your team configurations or simulation history.</p>

<h2>Refund policy</h2>
<p>Every paid plan starts with a <strong>7-day trial</strong>. We take a card to start it but charge nothing until day 7, so cancelling inside the trial costs you nothing and needs no refund.</p>
<p>If you are contracting as a consumer rather than on behalf of a business, you have a <strong>statutory right to cancel within 14 days</strong> under UK and EU distance-selling rules. Separately, and without affecting that right, <strong>we refund your first monthly payment in full</strong> if you ask within 14 days of it being taken. Both are set out in <a href="/terms">section 7 of our Terms</a>; email <a href="mailto:hello@sprinthelm.com">hello@sprinthelm.com</a> and we will process it.</p>
<p>Beyond those, SprintHelm does not refund partial billing periods. If you cancel on day 5 of a monthly cycle, you keep access for the remaining 25 days but are not refunded for them.</p>
<p>If you experience a technical issue that prevented you from using the service, contact <a href="mailto:hello@sprinthelm.com">hello@sprinthelm.com</a> and we'll review the situation on a case-by-case basis.</p>

<h2>Downgrading your plan</h2>
<p>To downgrade from Team to Pro, or from Pro to Free, go to <strong>Settings → Billing → Change Plan</strong>. Downgrades take effect at the end of your current billing period. You'll retain access to your current plan's features until then.</p>
<p>If your current data exceeds the limits of the lower plan (e.g., you have more than 15 tickets in a saved sprint on Free), you won't be able to re-run those simulations until you reduce the scope or re-upgrade.</p>
    `,
  },
  {
    section: "Plans & billing",
    label: "Enterprise pricing",
    content: `
<p>Enterprise pricing is custom-scoped to your organisation's size, use case, and requirements.</p>

<h2>What affects Enterprise pricing</h2>
<ul>
  <li>Number of named users who need an account (engineers, PMs, stakeholders)</li>
  <li>Jira integration scope, including how many projects and boards you import</li>
  <li>Whether you need Pressure Index webhook alerts routed into your own systems</li>
  <li>Security review support: we complete questionnaires and sign a DPA</li>
  <li>The response time and named contact you want written into the contract</li>
</ul>
<p>Three things that used to be listed here cannot be priced because they do not exist: integrations other than Jira (Linear, GitHub, Azure DevOps and a Slack app are all unbuilt — see the <a href="/roadmap">roadmap</a>), SOC 2 certification (we are not certified, and say so on our <a href="/security">Trust Centre</a>), and a choice of data residency (everything runs in the EU, with no alternative region offered).</p>

<h2>Getting a quote</h2>
<p>Email <a href="mailto:hello@sprinthelm.com">hello@sprinthelm.com</a> with:</p>
<ul>
  <li>Approximate team size (number of engineers)</li>
  <li>Current sprint planning tools (Jira, Linear, etc.)</li>
  <li>Primary use case (sprint planning, project forecasting, executive reporting)</li>
  <li>Any compliance or data residency requirements</li>
</ul>
<p>We'll respond within 24 hours with a tailored proposal — not a sales deck.</p>

<h2>Enterprise contract terms</h2>
<p>Enterprise plans are annual contracts. Custom multi-year pricing is available. All Enterprise contracts include a Data Processing Agreement (DPA) and a Master Service Agreement (MSA). We do not require a pilot period — most Enterprise customers go live within one week of contract signing.</p>
    `,
  },
  // Integrations
  {
    section: "Integrations",
    label: "Connecting Jira (Pro+)",
    content: `
<p>The Jira integration lets you import your backlog directly from Jira and push SprintHelm priority scores back as custom fields.</p>

<h2>Requirements</h2>
<ul>
  <li>Pro, Team, or Enterprise plan</li>
  <li>Jira Cloud (Jira Server and Data Centre support coming soon)</li>
  <li>Atlassian account with project admin permissions</li>
</ul>

<h2>Setup instructions</h2>
<ol>
  <li>Go to <strong>Settings → Integrations → Jira</strong></li>
  <li>Click <strong>Connect to Jira</strong></li>
  <li>Sign in to your Atlassian account and grant SprintHelm access</li>
  <li>Select the Jira site and project(s) to connect</li>
  <li>Map Jira fields to SprintHelm fields in the field mapping screen</li>
</ol>

<h2>Field mapping</h2>
<p>Jira's <strong>Story Points</strong> field maps to SprintHelm's <code>effort_points</code>. Impact score fields (revenue_impact, incident_risk, etc.) don't have Jira equivalents by default. You can:</p>
<ul>
  <li>Create custom Jira fields for each impact dimension and map them</li>
  <li>Import without impact scores and fill them in manually in SprintHelm</li>
</ul>

<h2>Importing</h2>
<p>Once connected, click <strong>Import from Jira</strong> in the backlog entry panel. Filter by sprint, epic, label, or assignee. Click <strong>Import selected</strong> to pull the tickets into SprintHelm.</p>

<h2>We do not write anything back to Jira</h2>
<p>The integration is one-way by design. SprintHelm reads your issues; it never creates, edits, re-ranks or comments on anything in your Jira instance, and there is no "Push to Jira" button. Your board is exactly as you left it after an import.</p>
<p>To get SprintHelm's ranking in front of the team, use the CSV export or the board-ready PDF. Writing scores back into Jira custom fields is something we may add later, and we will say so explicitly when it ships rather than leaving you to discover it.</p>
    `,
  },
  {
    section: "Integrations",
    label: "Pressure Index webhook alerts (Enterprise)",
    content: `
<p>On the Enterprise plan, SprintHelm can POST a Pressure Index alert to an HTTPS endpoint you own when a simulation finishes.</p>
<p>It is a plain outgoing webhook, not a Slack app: there is no SprintHelm workspace install, no "Add to Slack" button, no channel picker and no OAuth. Because it is just an HTTPS POST, a Slack incoming webhook URL works, and so does a Teams connector, a Zapier hook, or your own service.</p>

<h2>Setup</h2>
<ol>
  <li>Open the planner and find the <strong>Webhook alerts</strong> panel</li>
  <li>Paste your HTTPS webhook URL and save it</li>
  <li>Run a simulation — the alert fires as part of that run</li>
</ol>
<p>The URL is kept for the current browser session only. It is not saved to your account, so it will not survive a new session and is not shared across devices or with teammates.</p>

<h2>What arrives</h2>
<p>A single JSON POST with the sprint identifier, team name, Pressure Index value and colour band, and the completion probability. The identifier is stable per run, so a receiver can discard a duplicate.</p>

<h2>Limits worth knowing before you build on it</h2>
<p>There is no signature header, no verification handshake and no retry. A failed delivery is reported to you in the planner rather than queued. It is best-effort notification, not an event stream — if you need guaranteed delivery, email <a href="mailto:hello@sprinthelm.com">hello@sprinthelm.com</a> and tell us what you are building.</p>
<p>The URL must be HTTPS. Localhost and private network addresses are rejected in the browser and again on the server, so it cannot be aimed at internal infrastructure.</p>
    `,
  },
  {
    section: "Integrations",
    label: "CSV export format",
    content: `
<p>SprintHelm exports simulation results as a CSV file. Here's what's included and how to use it.</p>

<h2>Accessing the export</h2>
<p>After running a simulation, click <strong>Export → CSV</strong> in the Results panel. The file downloads immediately.</p>

<h2>Export columns</h2>
<ul>
  <li><strong>id</strong> — Your internal ticket ID</li>
  <li><strong>title</strong> — Ticket title</li>
  <li><strong>priority_rank</strong> — SprintHelm priority rank (1 = highest priority)</li>
  <li><strong>weighted_score</strong> — Calculated priority score (0–100)</li>
  <li><strong>effort_points</strong> — Original story point estimate</li>
  <li><strong>adjusted_effort</strong> — Risk-adjusted effort used in simulation</li>
  <li><strong>estimation_risk</strong> — Risk level (low / medium / high)</li>
  <li><strong>in_sprint</strong> — Whether the ticket was in the sprint scope (true/false)</li>
</ul>

<h2>Using the export</h2>
<p>Common uses for the CSV export:</p>
<ul>
  <li>Importing priority scores back into your project management tool</li>
  <li>Including simulation results in sprint planning documents</li>
  <li>Building custom reports or dashboards in spreadsheet tools</li>
  <li>Sharing results with stakeholders who prefer a spreadsheet format</li>
</ul>
    `,
  },
  {
    section: "Integrations",
    label: "Is there a public API?",
    content: `
<p>Not yet. There is no public SprintHelm API today: no API keys, no documented endpoints and no programmatic access to the simulation engine. If you have read otherwise anywhere, that was our mistake and we have corrected it.</p>

<h2>What exists today</h2>
<ul>
  <li><strong>Jira backlog import</strong> (Pro and above) — a one-way pull of your issues into SprintHelm. We do not write back to Jira.</li>
  <li><strong>CSV and JSON backlog import</strong> — on every plan, including Free.</li>
  <li><strong>CSV export</strong> (Pro and above) of simulation results, for spreadsheets and your own reporting.</li>
  <li><strong>Board-ready PDF export</strong> (Enterprise).</li>
  <li><strong>Pressure Index webhook alerts</strong> (Enterprise) — one outgoing POST to an HTTPS endpoint you own when a simulation finishes. Outgoing only: it cannot be used to drive a simulation.</li>
</ul>
<p>Between the CSV export and the webhook, most "get the numbers into our own dashboard" requests are already answered without an API.</p>

<h2>If you need one</h2>
<p>A read API is something we want to get right rather than ship quickly, because an API is a promise about stability. If programmatic access is a requirement for you, email <a href="mailto:hello@sprinthelm.com">hello@sprinthelm.com</a> and tell us which calls you need and what you would build. We would rather design it around a real integration than guess.</p>
    `,
  },
  // Account & security
  {
    section: "Account & security",
    label: "Changing your email or password",
    content: `
<p>You can update your email address and password from your account settings.</p>

<h2>Changing your email</h2>
<ol>
  <li>Go to <strong>Settings → Account → Email address</strong></li>
  <li>Enter your new email address</li>
  <li>Click <strong>Update email</strong></li>
  <li>Check your new email for a confirmation link</li>
  <li>Click the link to confirm the change</li>
</ol>
<p>Your old email address remains active until you confirm the new one. If you don't receive the confirmation email within 5 minutes, check your spam folder or contact support.</p>

<h2>Changing your password</h2>
<ol>
  <li>Go to <strong>Settings → Account → Password</strong></li>
  <li>Enter your current password</li>
  <li>Enter and confirm your new password</li>
  <li>Click <strong>Update password</strong></li>
</ol>
<p>Passwords must be at least 8 characters. We recommend using a password manager to generate a strong, unique password.</p>

<h2>Forgotten password</h2>
<p>If you can't log in, go to <a href="https://app.sprinthelm.com/forgot-password">app.sprinthelm.com/forgot-password</a> and enter your email address. You'll receive a password reset link valid for 1 hour.</p>

<h2>Social login</h2>
<p>If you signed up with Google or GitHub, you don't have a SprintHelm password. To add one, go to <strong>Settings → Account → Add password</strong>.</p>
    `,
  },
  {
    section: "Account & security",
    label: "Can my team share one account?",
    content: `
<p>Not yet. Every SprintHelm plan is single-user today, on Free, Pro, Team and Enterprise alike. There are no seats, no invitations, no roles and no shared workspace, and there is no Settings &rarr; Team page to manage them from.</p>
<p>If you have read elsewhere on this site that Owner, Admin, Member and Viewer roles exist, that was wrong and we have removed it. We would rather lose a sale than have you discover it after paying.</p>

<h2>What the Team plan actually is</h2>
<p>Team is not a seat count. It is the plan that unlocks the Portfolio Simulator, so you can see every project at once against one shared team&rsquo;s capacity. The name describes what you are modelling, not how many people can log in.</p>

<h2>How teams work with SprintHelm today</h2>
<p>In practice, the person who runs planning holds the account and shares the output rather than the login:</p>
<ul>
  <li>CSV export of the prioritised backlog and results, on Pro and above</li>
  <li>Board-ready PDF report, on Team and above</li>
  <li>A screenshot of the Pressure Index, which is designed to be legible without explanation</li>
</ul>
<p>Sharing a password is a bad idea here for the same reason it is anywhere else, so we will not suggest it.</p>

<h2>If you need real multi-user</h2>
<p>Shared accounts with invitations and roles are on the roadmap, and so is SSO. If either decides your purchase, email <a href="mailto:hello@sprinthelm.com">hello@sprinthelm.com</a> before you buy and we will tell you honestly where it stands.</p>
    `,
  },
  {
    section: "Account & security",
    label: "Data retention and deletion",
    content: `
<p>This page explains how long SprintHelm retains your data and how to request deletion.</p>

<h2>Data retention periods</h2>
<ul>
  <li><strong>Simulation results:</strong> Retained for the lifetime of your account. Accessible from your simulation history.</li>
  <li><strong>Backlog data:</strong> Not stored server-side — your backlog exists only in your current session unless you save it explicitly.</li>
  <li><strong>AI Executive Summaries:</strong> Not stored. Summaries exist only in your current session.</li>
  <li><strong>Account information:</strong> Retained until you delete your account.</li>
  <li><strong>Payment data:</strong> Handled by our payment processor (Stripe). SprintHelm does not store payment card information.</li>
</ul>

<h2>Deleting your account</h2>
<p>To permanently delete your account and all associated data:</p>
<ol>
  <li>Go to <strong>Settings → Account → Delete account</strong></li>
  <li>Confirm your password</li>
  <li>Click <strong>Delete my account</strong></li>
</ol>
<p>Account deletion is permanent and cannot be undone. All simulation history, team configurations, and account data will be deleted within 30 days.</p>

<h2>GDPR data requests</h2>
<p>If you're in the EU/EEA, you have the right to request a copy of your data or request deletion under GDPR. Email <a href="mailto:hello@sprinthelm.com">hello@sprinthelm.com</a> with your request. We'll respond within 30 days.</p>
    `,
  },
  {
    section: "Account & security",
    label: "Security overview",
    content: `
<p>SprintHelm takes data security seriously. This page summarises our security practices.</p>

<h2>Data encryption</h2>
<ul>
  <li>All data in transit is encrypted using TLS 1.3</li>
  <li>All data at rest is encrypted using AES-256</li>
  <li>Database backups are encrypted with separate keys</li>
</ul>

<h2>Authentication security</h2>
<ul>
  <li>Passwords are hashed using bcrypt with a work factor of 12</li>
  <li>Session tokens are short-lived (1 hour) with automatic refresh</li>
  <li>All authentication is handled by Supabase Auth, a SOC 2 certified provider</li>
</ul>

<h2>Infrastructure</h2>
<p>SprintHelm runs on Vercel, with Supabase (EU West Europe) as the database and the simulation engine hosted on Railway (EU West, Amsterdam). Your account data is stored in the EU, and the engine that computes a forecast receives your backlog for the duration of that request and keeps no copy afterwards. The full sub-processor list, with what each one receives, is on our <a href="/security">Trust Centre</a> and in our <a href="/privacy">Privacy Policy</a>. SprintHelm itself is <strong>not SOC 2 certified</strong>, and we say so plainly rather than imply otherwise. We do not currently offer a choice of data residency.</p>

<h2>AI data handling</h2>
<p>When you use the AI Executive Summary or PRD extraction features, your ticket titles and impact scores are sent to Anthropic's API. Anthropic does not use customer data to train models. See <a href="/privacy">our Privacy Policy</a> for full details.</p>

<h2>Reporting a security vulnerability</h2>
<p>If you discover a security vulnerability in SprintHelm, please report it responsibly to <a href="mailto:hello@sprinthelm.com">hello@sprinthelm.com</a>. We aim to acknowledge all reports within 24 hours and resolve confirmed vulnerabilities within 72 hours for critical issues.</p>

<h2>SOC 2 compliance</h2>
<p>SprintHelm is <strong>not SOC 2 certified</strong>, so there is no report to share. We can complete a security questionnaire and sign a DPA today. Contact <a href="mailto:hello@sprinthelm.com">hello@sprinthelm.com</a>.</p>
    `,
  },
];
