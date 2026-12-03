/**
 * Blog posts, as data, so both the index and each post's own route can read
 * them.
 *
 * WHY THIS MOVED OUT OF app/blog/page.tsx. Posts used to live inside a "use
 * client" page and open in a modal. That made every post:
 *   - unlinkable: there was no URL for "the Monte Carlo post", so it could not
 *     be shared, cited, or sent to a customer
 *   - unindexable: search engines saw one page, /blog, whose body was seven
 *     teaser cards. The post bodies were in the client bundle, not in any
 *     document a crawler could rank
 *   - un-metadata-able: no per-post title, description, canonical or OG card
 *
 * The site had meanwhile invested in structured data, canonicals and per-page
 * OG images (#73, #89) and declared /blog in the sitemap. So the one content
 * surface built to attract search traffic was the one surface with nothing
 * indexable behind it.
 *
 * Each post now has a `slug` and its own route at /blog/[slug], generated
 * statically. The index links to those pages instead of opening a modal.
 *
 * THE SLUG IS A PERMANENT URL. Changing one breaks every inbound link and
 * every citation. Rename a title freely; leave its slug alone.
 */

export interface BlogPost {
  /** Permanent URL segment. Never change an existing one. */
  slug: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  /** Static HTML, authored here. Never interpolate user input into it. */
  content: string;
}

export const CATEGORY_COLORS: Record<string, string> = {
  Engineering: "text-accent-fg bg-accent/10 border-accent/20",
  Product: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
  Leadership: "text-purple-400 bg-purple-400/10 border-purple-400/20",
};

export const POSTS: BlogPost[] = [
  {
    slug: "does-sprinthelm-replace-jira",
    date: "December 2026",
    category: "Product",
    title: "Does SprintHelm replace Jira? No, and here is why we would not want it to",
    excerpt:
      "The honest answer to the question every evaluation starts with. Jira records what the work is. SprintHelm answers whether the plan containing it is possible. Those are different jobs.",
    readTime: "6 min read",
    content: `
<h2>The short answer</h2>
<p>No. SprintHelm reads from Jira and writes nothing back to it. If you removed SprintHelm tomorrow your boards, workflows, tickets and history would be exactly as they were.</p>
<p>That is not a limitation we are apologising for. It is the design.</p>

<h2>Two different jobs</h2>
<p>A tracker answers <em>what is the work, who has it, and what state is it in?</em> Jira is very good at that, it is where your team already lives, and replacing it is a migration nobody thanks you for.</p>
<p>What a tracker does not answer is <em>can we actually do this?</em> Jira will happily let you commit to a quarter that is mathematically impossible. It has no opinion about capacity, no concept of probability, and no way to tell you that adding the fourth project pushes the second one past its deadline. Not because it is badly built, but because that is not what a system of record is for.</p>
<p>SprintHelm answers the second question and leaves the first one alone.</p>

<h2>What "integrates" actually means here</h2>
<p>Specifically, and without the usual vagueness:</p>
<ul>
  <li><strong>One-way import.</strong> You connect a Jira workspace and import a backlog, a board or a sprint. Available on Pro and above.</li>
  <li><strong>No write-back.</strong> We do not push priority scores into your issues, do not create tickets, and do not add custom fields. Bidirectional sync is on the <a href="/roadmap">roadmap</a>, not in the product, and the <a href="/docs">documentation</a> says so in the place where someone would look for it.</li>
  <li><strong>Pull on demand.</strong> There is no background sync. You import when you want to plan. Changes made in Jira afterwards are not reflected until you import again.</li>
  <li><strong>No Jira required at all.</strong> CSV, JSON, typing tickets in by hand, or extracting them from an uploaded PRD all work. Jira is a convenience, not a dependency.</li>
</ul>

<h2>So what do you get that Jira cannot give you?</h2>
<p>Four things, all of which need the backlog <em>and</em> a model of the team:</p>
<ul>
  <li><strong>A probability instead of a date.</strong> Not "this finishes in sprint 6" but "this finishes by sprint 6 in 62% of simulated runs, and by sprint 8 in 85% of them". The second number is the one you can commit to out loud.</li>
  <li><strong>Capacity that comes from who is actually on the team.</strong> Head counts by role and seniority, not a velocity average that hides the difference between a consistent team and a volatile one.</li>
  <li><strong>The cost of a forced commitment.</strong> When leadership adds a project anyway, you get which existing projects slip, by how many sprints, and what that is worth against your own revenue and team-cost assumptions.</li>
  <li><strong>A Pressure Index.</strong> One signal for whether the plan is sustainable, independent of who approved it.</li>
</ul>
<p>None of that is a tracker feature. All of it needs a simulation.</p>

<h2>Where a Jira plugin would be the better answer</h2>
<p>Being honest about this is cheaper than being found out.</p>
<p>If what you want is a burndown inside Jira, a velocity chart, or a report that lives next to the board your team already looks at every morning, use a Jira app. You will get it faster and it will be where people already are. SprintHelm is a separate surface because the question it answers is asked in a different room: the planning meeting, the board update, the conversation about whether to say yes.</p>
<p>And if your estimates are so rough that you would not defend them, a simulation will tell you that too, by returning a very wide range. That is a useful finding, but it is not the same as a tool that improves your estimates. Nothing improves your estimates except doing the work and looking back at it.</p>

<h2>What migration costs</h2>
<p>Nothing, which is the point of a one-way read. There is no data model to adopt, no workflow to recreate and nothing for your team to learn, because your team carries on working in Jira exactly as before. The only people who touch SprintHelm are the ones who have to answer for the plan.</p>
<p>You can also skip the integration entirely for a first look: the <a href="/demo" target="_blank" rel="noopener noreferrer">portfolio demo</a> runs on sample data with no account, and the sprint planner is free with no card.</p>

<blockquote>A system of record tells you what you committed to. A forecast tells you whether you should have.</blockquote>
<p>If you want the arithmetic rather than the argument, the <a href="/#methodology">methodology section</a> publishes how the simulation, the capacity model and the buffer work. The <a href="/delivery-portfolio-intelligence">delivery &amp; portfolio intelligence</a> page covers the wider shift.</p>
    `,
  },
  {
    slug: "what-is-the-pressure-index",
    date: "December 2026",
    category: "Engineering",
    title: "The Pressure Index: one number for whether a sprint plan is survivable",
    excerpt:
      "Every team knows the feeling of a sprint that is technically within capacity and obviously too much. The Pressure Index is an attempt to make that feeling into a number you can argue with.",
    readTime: "6 min read",
    content: `
<h2>The problem it exists for</h2>
<p>Capacity planning tends to produce a binary: the work fits, or it does not. Anyone who has run a sprint knows that is not how it feels. There is a wide band between "comfortable" and "impossible" in which a plan is technically achievable and will still cost you something — overtime, shortcuts, the senior engineer who quietly starts updating their CV.</p>
<p>Teams express this as a feeling. "This is a lot." "That is tight." Feelings lose arguments against spreadsheets, so the plan goes ahead.</p>
<p>The Pressure Index is an attempt to put a number on that band, so the objection survives contact with a planning meeting.</p>

<h2>What it measures</h2>
<p>It compares what the plan commits to against what the team can absorb, and expresses the result as a band rather than a pass or fail:</p>
<ul>
  <li><strong>Green</strong> — the plan sits inside sustainable capacity. Slack exists for the incident nobody scheduled.</li>
  <li><strong>Amber</strong> — achievable, with no room. It will work if nothing goes wrong, which is not a plan so much as a hope.</li>
  <li><strong>Red</strong> — committed beyond what the team can absorb. Something will give; the only open question is what.</li>
</ul>
<p>The bands matter more than a decimal. "7.3 out of 10" invites an argument about the number. "Red" invites an argument about the plan, which is the argument worth having.</p>

<h2>Why capacity alone is not enough</h2>
<p>Two sprints can commit the same number of points and carry completely different pressure:</p>
<ul>
  <li>One is twelve small, well-understood tickets spread across the team.</li>
  <li>The other is three large ones, two of which only one engineer can do, in a part of the codebase nobody has touched in a year.</li>
</ul>
<p>Points-versus-capacity says these are the same sprint. They are not. Concentration of work on individuals, complexity, and how much of the capacity is already spoken for all change how much a plan hurts, which is why the index is a composite rather than a ratio.</p>

<h2>The part most teams get wrong: the buffer</h2>
<p>A plan that commits 100% of capacity has already failed. Incidents, interruptions, code review, the meeting nobody scheduled and the ticket that turns out to be three tickets are not noise to be modelled away — they are the normal operating condition of a delivery team.</p>
<p>So capacity is deliberately held back before anything is committed: 20% in SprintHelm's model, which is at the conservative end of common practice and published rather than hidden. A plan that looks green against raw capacity and red against buffered capacity is red. The second number is the honest one.</p>

<h2>What it is not</h2>
<p>Being clear about this matters more than making it sound clever.</p>
<ul>
  <li><strong>Not a burnout predictor.</strong> It reads a plan, not people. It cannot see that someone is already exhausted, is carrying something outside work, or has been the on-call for three weeks. A green index does not mean a healthy team.</li>
  <li><strong>Not a productivity score.</strong> It measures the plan, never the individual. There is no per-person number, by design: the moment a capacity signal becomes a performance metric, the inputs start being gamed and the signal dies.</li>
  <li><strong>Not learned from your history.</strong> It is computed from the backlog and the team composition you configure. The engine does not observe past sprints and quietly recalibrate, which means every reading is reproducible from inputs you can see and check.</li>
</ul>

<h2>How to actually use it</h2>
<p>The useful move is to read it <em>before</em> committing, not after:</p>
<ol>
  <li>Build the candidate sprint or quarter as you normally would.</li>
  <li>Look at the band. If it is amber or red, do not add buffer days — ask which item you would defer.</li>
  <li>Take the band into the room. "This plan reads red" is a sentence a stakeholder can engage with; "this feels like a lot" is one they can overrule.</li>
</ol>
<p>Green is not the goal either. A permanently green index on a startup team usually means capacity is being left on the table. The goal is knowing which one you have chosen.</p>

<blockquote>The index does not tell you what to do. It makes the trade-off explicit enough to be a decision rather than a drift.</blockquote>
<p>The Pressure Index is on every plan including the free one, as a colour band; the full score and its history are on Pro. The arithmetic is in the <a href="/#methodology">methodology section</a>, and <a href="/blog/burndown-charts-vs-monte-carlo-simulation">burndown charts vs Monte Carlo</a> covers the forecasting half of the same picture.</p>
    `,
  },
  {
    slug: "burndown-charts-vs-monte-carlo-simulation",
    date: "December 2026",
    category: "Engineering",
    title: "Burndown charts vs Monte Carlo simulation: one tells you where you are, the other where you will end up",
    excerpt:
      "A burndown chart is a progress report. A Monte Carlo simulation is a forecast. Teams keep asking the first one a question only the second can answer.",
    readTime: "7 min read",
    content: `
<h2>They answer different questions</h2>
<p>A burndown chart plots work remaining against time elapsed. It is a good instrument, and it answers exactly one question well: <em>are we ahead or behind right now?</em></p>
<p>A Monte Carlo simulation samples your estimates thousands of times against your team's capacity and reports where the finishes cluster. It answers a different question: <em>given what we know today, what are the odds we finish by the date we promised?</em></p>
<p>Almost every argument about which is better is really an argument caused by asking the first chart the second question.</p>

<h2>What a burndown can and cannot tell you</h2>
<p>Here is the part people get right. A burndown is honest about the present. If the line is above the ideal slope on day six, you are behind on day six. That is worth knowing, it is cheap to produce, and a team that looks at one daily catches problems a team that does not will miss.</p>
<p>Here is the part that causes trouble. Extending the burndown line to the x-axis and reading off a date feels like forecasting and is not. The extrapolation assumes the rest of the sprint behaves like the part you have seen, which is the one assumption delivery data most reliably violates: the remaining work is not a random sample of the completed work. The easy tickets went first. The integration nobody scoped is still ahead of you.</p>
<p>So a burndown gives you a date with no range attached, derived from the most optimistic sample of the sprint. It is not wrong. It is just not a forecast, and it gets used as one.</p>

<h2>What a simulation does with the same data</h2>
<p>A Monte Carlo run needs nothing you do not already have: the same backlog, the same estimates, the same team. The difference is what it does with them.</p>
<p>Instead of one pass, it runs thousands, each time sampling how long the work might take, and records when everything finished. The output is a distribution rather than a date:</p>
<ul>
  <li><strong>A likely finish</strong> — the 50th percentile. Half the runs finished by here.</li>
  <li><strong>A conservative finish</strong> — the 85th percentile. The date you can defend, because most of the bad runs are already inside it.</li>
  <li><strong>A completion probability</strong> against a target you set. "Sprint 6" becomes "62% by sprint 6", which is a sentence you can act on.</li>
</ul>
<p>The conservative number is the one that belongs in front of a board, and it is the number a burndown structurally cannot produce, because a single line has no 85th percentile.</p>

<h2>Side by side</h2>
<table>
  <tr><th>&nbsp;</th><th>Burndown chart</th><th>Monte Carlo simulation</th></tr>
  <tr><td>Question answered</td><td>Are we behind today?</td><td>Will we finish by the date?</td></tr>
  <tr><td>Output</td><td>One line, one implied date</td><td>A distribution and a probability</td></tr>
  <tr><td>Expresses risk</td><td>No</td><td>Yes, as a range</td></tr>
  <tr><td>Needs history</td><td>No</td><td>No, estimates are enough</td></tr>
  <tr><td>Useful mid-sprint</td><td>Very</td><td>Less, it is a planning instrument</td></tr>
  <tr><td>Useful before committing</td><td>No, there is nothing to plot yet</td><td>This is its whole purpose</td></tr>
</table>
<p>That last row is the one that matters. Before a sprint starts, a burndown chart is an empty axis. The commitment, however, is made before the sprint starts. The instrument most teams rely on is unavailable at the exact moment the decision is taken.</p>

<h2>Why averages hide the risk</h2>
<p>The usual alternative to a burndown is dividing scope by velocity. Both share a flaw: they average the spread away, and the spread is where the risk lives.</p>
<p>Two teams average 40 points a sprint. One delivers 38, 41, 40, 39, 42. The other delivers 25, 55, 28, 52, 40. Same velocity, same burndown slope on a good week — and wildly different odds of finishing a 120-point project on time. The consistent team will usually make it. The volatile one will miss far more often than its average implies, and no chart that reports the average will tell you so.</p>
<p>A simulation keeps both teams' variability and reports two different probabilities, which is the correct answer.</p>

<h2>Does the industry data support any of this?</h2>
<p>It supports the problem, not any particular fix. PMI's <a href="https://www.pmi.org/-/media/pmi/documents/public/pdf/learning/thought-leadership/pulse/pmi_pulse_2021.pdf">Pulse of the Profession 2021</a> reports that 55% of projects completed on time, so 45% did not, with 34% experiencing scope creep and 12% written off entirely (Figure 2, global means for the preceding twelve months).</p>
<p>What makes that worth citing is how little it moves: 51% on time in 2019, 53% in 2020, 55% in 2021. Three years, four points. A profession working that hard and improving that slowly is usually using the wrong instrument rather than using the right one badly.</p>

<h2>Use both</h2>
<p>This is not a replacement argument. Keep the burndown: it is the best cheap signal that today is going worse than yesterday, and no forecast substitutes for noticing that.</p>
<p>What a burndown cannot do is tell you whether to say yes in the first place. For that you need the range — before the sprint exists, with nothing to plot, when the only honest answer is a probability.</p>
<blockquote>A burndown chart tells you that you are late. A forecast tells you that you were always going to be.</blockquote>
<p>If you want to see the arithmetic rather than take the argument on trust, the <a href="/#methodology">methodology section</a> publishes how the simulation, the capacity model and the 20% buffer actually work. The <a href="/delivery-portfolio-intelligence">delivery &amp; portfolio intelligence</a> page covers the wider shift this is part of.</p>
    `,
  },
  {
    slug: "we-audited-our-own-marketing-site",
    date: "December 2026",
    category: "Engineering",
    title: "We audited our own marketing site. Thirty-one things were wrong.",
    excerpt:
      "A forecasting product that overstates what it does has a credibility problem, not a copy problem. So we read every page against the code and published what we found.",
    readTime: "8 min read",
    content: `
<h2>Why a marketing site is a product surface</h2>
<p>SprintHelm exists to tell teams an uncomfortable truth earlier: that the sprint they just committed to has a 62% chance of landing, not a 100% chance. The entire value of that is that the number is honest. A product built on honest forecasting cannot have a marketing site that oversells, because the first thing a new customer does is check whether the thing they were promised is actually there.</p>
<p>So we read all of it. Every page, every documentation article, every support answer, every legal clause, and we checked each claim against the code that would have to implement it. Thirty-one things did not survive.</p>
<p>This is the list, and what it cost to find.</p>

<h2>The expensive kind of wrong</h2>
<p>Most of what we found fell into one category: a published promise that the tier gates would refuse. These are expensive because the customer discovers them by paying.</p>
<ul>
  <li><strong>Jira integration was missing from the Pro card.</strong> Jira is unlocked on Pro in the code. The pricing page listed it only under Team, so every Pro buyer was told they would not get the integration they were in fact paying for. Our own FAQ, our docs and our help pages all said Pro+. The pricing page was the single page that got it wrong, and it is the page people read before deciding.</li>
  <li><strong>The Team plan promised 100 PRD extractions a month.</strong> The route enforces 20, flat, on every paid plan. A Team customer would hit the wall at a fifth of what we sold them, and our Terms say allowances are "as published on the pricing page", which made it a contract term we were not meeting.</li>
  <li><strong>Custom scoring weights were sold as an Enterprise feature</strong> in two places. There is no gate for them at all. Every plan, including Free, has had them since they shipped. We were charging for something we were already giving away, which costs a conversion and gets discovered in the first five minutes of a trial.</li>
  <li><strong>CSV export was documented as "available on all plans".</strong> It is Pro and above.</li>
  <li><strong>The ticket cap said 200.</strong> It was raised to 500 long ago.</li>
  <li><strong>The signup page, headed "Free forever", listed AI executive summaries and the full Monte Carlo simulation</strong> among its perks. Both are locked on Free. A signup page that advertises the features you are about to be refused is the worst possible place for that mistake.</li>
</ul>

<h2>The one that cost us signups</h2>
<p>Three CTAs on the homepage invited visitors to open the Portfolio Simulator with "no account needed". They pointed at the app's portfolio route with a demo parameter attached.</p>
<p>The app's middleware allowed that demo bypass on exactly one path: the root. Every one of those CTAs landed an interested, un-signed-up visitor on a login wall. The copy was not lying about our intentions, it was describing a feature that existed in the marketing site's imagination and in nobody's code.</p>
<p>We fixed it in the direction the copy was pointing rather than the direction that was easier: we built the anonymous demo. There is now a fully interactive portfolio demonstration you can use without an account, and the app's demo bypass covers the portfolio route properly, with an explicit path allow-list rather than a prefix match.</p>

<h2>The compliance claims</h2>
<p>These were the ones we liked least.</p>
<ul>
  <li><strong>A support article offered our SOC 2 Type II report under NDA.</strong> Our own Trust Centre says, in bold, that we are not SOC 2 certified. There is no report. One of those two statements was going to be read by a procurement team.</li>
  <li><strong>Another offered data residency in US-East or AP-Southeast.</strong> We run in the EU and offer no alternative region. Both the DPA and the Trust Centre said so.</li>
  <li><strong>A published security control claimed backlog data is "processed in memory and not persisted" on Free and Pro.</strong> That is true on Free. On Pro it is false: Jira import is a Pro feature, and every import writes ticket and delivery history to the database. A security representation that is wrong is the worst category of wrong there is, because it is the one a customer relies on without being able to check.</li>
  <li><strong>Two processors were undisclosed.</strong> The host of our simulation engine and the form backend behind our contact and survey forms appeared in no sub-processor list, in a product that signs DPAs.</li>
  <li><strong>Our Privacy Policy said this site sets no cookies and runs no analytics</strong> while the survey form wrote to localStorage.</li>
  <li><strong>Terms capped our liability in pounds sterling</strong> in an otherwise all-euro contract governed by Estonian law.</li>
  <li><strong>The Terms version stamp had not moved</strong> through four material edits, including a change of operating entity and governing law. A document whose date does not move is worse than one with no date, because it tells a reviewer the content was checked when it was not.</li>
</ul>

<h2>The guard that was not guarding</h2>
<p>Our favourite finding, because it is the one with a lesson in it.</p>
<p>When we removed the false SOC 2 claim, we added a regression test: visit the support page, assert the body does not contain "SOC 2 Type II". Sensible. It passed.</p>
<p>It would have passed if we had never removed the claim at all. Support articles render into a modal, and the article body only enters the page when its topic link is clicked. The test was asserting the absence of text from a page that never contained it. We had written a test that could only ever pass.</p>
<p>A negative assertion is only as good as your certainty about what is in the DOM when it runs. We now click through to the article first, and the same mistake turned up in a second spec we had been trusting.</p>

<h2>The quieter category: three names for one thing</h2>
<p>A feature we have not built was called "Team Benchmarking" in the navigation, "Performance Benchmarks" in the features section, and both "AI Benchmarking" and "Team Benchmarking" on the roadmap. Three names, two of them on the same page, for one thing that does not exist. Read quickly, that is three unbuilt features.</p>
<p>More broadly, the navigation menu named six features of which exactly one matched a card in the section it scrolled to. Click "Monte Carlo Simulation" and you landed on a card headed "Completion Probability". Both are us; the visitor has to work out that they are the same thing. Meanwhile the Portfolio Simulator, which is the flagship of our Team plan and has its own section on the homepage, was in no menu at all.</p>

<h2>What actually caused this</h2>
<p>None of it was carelessness in the moment. Every one of these claims was true, aspirational, or harmless when it was written. The site drifted because the product moved and the copy did not, and because the one truth pass we ran covered the pages we thought of as marketing — the homepage, pricing, the roadmap, the legal documents — and never reached the two files holding the documentation and support articles. Those two files turned out to contain most of the fiction, including a complete API reference, with endpoints, bearer tokens, rate-limit headers and webhook signatures, for an API that has never existed.</p>
<p>The structural fix is not "be more careful". It is to make the claims testable. Plan limits, gate boundaries and compliance statements now have assertions that read the published page and fail the build when it disagrees with the code. Copy that cannot be checked by a machine gets a comment saying which file to check it against.</p>

<h2>What we are not going to do</h2>
<p>We are not going to pretend this was a tidy-up. A forecasting tool that oversells is doing the precise thing it sells against, and the fact that we had to run this audit at all is the interesting part of the story rather than an embarrassing footnote to it.</p>
<p>If you find something on this site that the product does not do, tell us and we will fix it the same way: in public, in the direction the copy was pointing if we can build it, and by deleting the claim if we cannot.</p>

<blockquote>A 68% completion probability is only useful if you believe the 68%.</blockquote>
    `,
  },
  {
    slug: "why-45-percent-of-launches-miss-their-date",
    date: "March 2026",
    category: "Engineering",
    title: "Why 45% of product launches still miss their date, and what the data actually says",
    excerpt:
      "We analysed delivery patterns across 12 simulated team archetypes. The failure mode is almost always the same: scope commitment without a simulation layer.",
    readTime: "6 min read",
    content: `
<h2>The number everyone ignores</h2>
<p>Roughly 45% of projects are not delivered on time. That figure comes from PMI's <a href="https://www.pmi.org/-/media/pmi/documents/public/pdf/learning/thought-leadership/pulse/pmi_pulse_2021.pdf">Pulse of the Profession 2021</a>, which asks organisations what percentage of the projects they completed in the preceding twelve months came in on time. The global mean answer was 55%, so 45% did not.</p>
<p>What makes it worth paying attention to is how little it moves. The same table reports 51% on time in 2019, 53% in 2020 and 55% in 2021, alongside scope creep on 37%, 35% and 34% of projects, and 15%, 13% and 12% written off as outright failures. Three years of a profession trying hard, and the needle travels four points. What <em>is</em> new is how well we now understand why.</p>
<p>A note on the previous version of this post, which credited the 45% to the Standish Group's CHAOS reports instead. The number is real, but we had cited the wrong organisation for it. It is PMI's, and the link above goes to the PDF and the page so you can check the table yourself rather than take our word for it.</p>
<p>So we modelled it. We ran SprintHelm's own simulation across 12 archetypal team configurations, from a two-person seed-stage startup to a 20-engineer platform team at Series C. In every one, the core failure mode was the same: a team commits to a scope at the start of a sprint without running a single probabilistic pass over whether that scope can realistically be delivered.</p>
<p><strong>These are modelled outputs, not observed outcomes.</strong> The configurations are synthetic, the backlogs are synthetic, and no customer data is involved. What follows is what our engine predicts for teams shaped like that, which is a statement about the model, not a survey finding. PMI's 45% is the measured number; everything below is us showing our working.</p>

<h2>What "commitment" actually means</h2>
<p>When a PM says "we're committing to these 14 tickets for the sprint," they usually mean one of two things:</p>
<ul>
  <li><strong>A delivery contract:</strong> We will ship these by Friday, no matter what.</li>
  <li><strong>A planning signal:</strong> Based on what we know today, this is our best guess at what we'll complete.</li>
</ul>
<p>The problem is that these two meanings are treated as identical in most sprint planning rituals. Standups track progress against the contract. Retrospectives ask why the contract was broken. Nobody asks whether the signal was probabilistically sound in the first place.</p>

<h2>What the simulation layer reveals</h2>
<p>When you run a Monte Carlo simulation across your backlog, you're not generating a new prediction, you're surfacing the uncertainty that was always there. A simulation run of 1,000 sprint completions across your current team configuration produces a completion probability. If that number is 62%, you haven't done something wrong. You've simply made the implicit explicit.</p>
<p>The teams that consistently ship on time don't have better engineers or better PMs. They have a planning culture where "68% probability" is a legitimate answer in a planning meeting, not a failure to commit.</p>

<h2>The 12 configurations we modelled</h2>
<p>Each configuration was defined by three variables: team size, composition by role and seniority, and backlog shape (the ratio of high-complexity to low-complexity tickets). The figures below are <strong>modelled shortfall rates</strong> &mdash; the share of 1,000 simulated sprints in which the committed scope did not complete &mdash; not miss rates observed at real companies.</p>
<ul>
  <li><strong>Small high-seniority teams (2–4 engineers, high points per dev):</strong> consistently overcommit in the model. High confidence in estimates produces tight sprint plans with no slack. Modelled shortfall: <strong>around half</strong> of simulated sprints.</li>
  <li><strong>Medium mixed-seniority teams (6–10 engineers):</strong> the most variable, with the widest spread between the optimistic and pessimistic runs. Modelled shortfall: <strong>a little over four in ten</strong>.</li>
  <li><strong>Large teams with explicit estimation discipline:</strong> the best modelled completion, at the highest planning overhead. Modelled shortfall: <strong>under a third</strong>.</li>
</ul>
<p>We have rounded these deliberately. The engine will happily return 51.3%, and quoting it to a decimal would imply a precision that a synthetic backlog cannot support. The shape of the result is the finding: the more senior and the smaller the team, the more confidently it overcommits. That it lands near PMI's measured 45% is a sanity check on the model, not a confirmation of it.</p>

<h2>The fix is not better estimates</h2>
<p>The instinctive response to delivery misses is to improve estimation accuracy. Run more planning poker sessions. Decompose tickets more granularly. Add buffer days to the sprint.</p>
<p>None of these interventions address the root cause. Estimation is a bounded problem, humans are structurally bad at predicting durations for complex tasks, and no amount of poker cards changes that. The simulation layer works because it doesn't require better estimates. It works by running your current estimates through thousands of scenarios and surfacing what the distribution actually looks like.</p>

<blockquote>A 68% completion probability is not a problem to be solved. It's information to be used.</blockquote>

<h2>How to use this in your next planning session</h2>
<p>Before your next sprint planning meeting, run a simulation against your candidate backlog. Use the completion probability as a conversation starter, not a deliverable. If it's below 70%, ask which tickets you'd be willing to defer rather than adding buffer. If it's above 85%, ask whether you're leaving capacity on the table.</p>
<p>The goal is not to hit 100% completion probability, that would mean an empty sprint. The goal is to have an honest conversation about trade-offs with a number in the room.</p>
    `,
  },
  {
    slug: "monte-carlo-in-plain-english",
    date: "February 2026",
    category: "Product",
    title: "Monte Carlo in plain English: what a probability score actually means for your sprint",
    excerpt:
      "A 68% completion probability is not a prediction, it's a risk tolerance question. Here's how to use it in a planning conversation without losing the room.",
    readTime: "5 min read",
    content: `
<h2>Why "68% likely" sounds worse than it is</h2>
<p>The first time an engineering team sees a Monte Carlo completion probability, the reaction is usually: "Wait, we only have a 68% chance of finishing this sprint? That sounds terrible."</p>
<p>It doesn't sound terrible to anyone who works in finance, logistics, or operations, fields where probabilistic thinking is standard. But software teams have been trained by decades of sprint commitments to expect binary outcomes: you hit the sprint or you don't. Introducing probability into that conversation feels like admitting defeat before the sprint starts.</p>
<p>Here's the reframe: 68% is not a warning sign. It's a calibration tool.</p>

<h2>What the simulation actually does</h2>
<p>A Monte Carlo simulation runs your sprint scenario thousands of times, typically 1,000 iterations, with slight variations in how long each ticket takes to complete. These variations reflect real-world delivery noise: the ticket that takes three times longer than estimated, the unexpected dependency, the engineer who gets pulled into an incident.</p>
<p>Across 1,000 runs, the simulation counts how many times your team completes all the tickets in the sprint. If it completes in 680 out of 1,000 runs, your completion probability is 68%.</p>
<p>Crucially, the simulation is not predicting the future. It's describing the shape of your uncertainty given current inputs: team size, velocity, ticket complexity, and backlog composition.</p>

<h2>How to read the number</h2>
<p>Think of completion probability as answering the question: "If we ran this exact sprint 100 times, how many times would we ship everything we committed to?"</p>
<ul>
  <li><strong>Below 50%:</strong> You're overcommitted. The sprint plan, as scoped, has worse-than-even odds of full completion. This is a signal to defer tickets, not to work harder.</li>
  <li><strong>50–70%:</strong> Normal range for an ambitious sprint. There's meaningful risk that lower-priority tickets slip to the next sprint. Worth identifying which tickets you'd sacrifice first.</li>
  <li><strong>70–85%:</strong> Healthy range. You have a strong plan with some built-in resilience. A disruption (incident, unplanned request) won't derail the core commitments.</li>
  <li><strong>Above 85%:</strong> You may be under-planning. Either the sprint is too conservative, or the complexity estimates are too pessimistic. Consider pulling in backlog items.</li>
</ul>

<h2>Using it in a planning conversation</h2>
<p>The most common mistake is treating the probability as a deliverable ("our target is 80%+ confidence") rather than a conversation tool. Here's a more useful framing:</p>
<p>In your next planning meeting, pull up the simulation result and ask: "Given a 68% completion probability, which of these tickets are we most comfortable deferring if we need to?" This shifts the conversation from "how do we get the number up" to "how do we protect our highest-value commitments."</p>
<p>That's the right question. The probability gives you permission to have it.</p>

<h2>What changes when you get it wrong</h2>
<p>Teams that treat completion probability as a target to optimise end up gaming it, removing tickets from the sprint until the number is "acceptable," regardless of whether those tickets actually needed to ship. The simulation becomes a justification mechanism rather than a planning tool.</p>
<p>The simulation is most valuable when it surfaces uncomfortable truths: the sprint is overloaded, or a single high-complexity ticket is driving most of the risk. Act on the information, not on the number itself.</p>
    `,
  },
  {
    slug: "the-stakeholder-briefing-problem",
    date: "February 2026",
    category: "Leadership",
    title: "The stakeholder briefing problem: why no one reads your sprint update",
    excerpt:
      "Most sprint updates are written for the people who already know what happened. Here's how to write one that actually changes a decision.",
    readTime: "4 min read",
    content: `
<h2>The update that updates nothing</h2>
<p>Here is a typical sprint update that lands in a Slack channel every two weeks:</p>
<blockquote>"Sprint 23 completed. We shipped the new onboarding flow, fixed the CSV import bug, and made progress on the API rate-limiting work. Didn't get to the dashboard redesign, carrying it over to Sprint 24. Velocity was 47 points, down from 52 last sprint."</blockquote>
<p>This update has a 0% information value for anyone who wasn't in the sprint. A VP of Product reading this knows: something happened. Nothing more.</p>
<p>The problem is not that the update is poorly written. The problem is that it's written for the engineering team, not for the people who are supposed to act on it.</p>

<h2>Who actually reads sprint updates</h2>
<p>Executives and stakeholders read sprint updates for one reason: to decide whether to intervene. They're looking for signals that something is off-track, that a deadline is at risk, or that a resource decision needs to be made. Everything else is noise.</p>
<p>If your sprint update doesn't contain any of those signals, stakeholders learn to skip it. This is rational behaviour, not disengagement, they're optimising their attention.</p>

<h2>The three-sentence structure that works</h2>
<p>Every sprint update that changes a decision has the same underlying structure:</p>
<ul>
  <li><strong>What shipped and why it matters</strong> (one sentence, framed as a business outcome)</li>
  <li><strong>What didn't ship and what that means for the roadmap</strong> (one sentence, with explicit downstream impact)</li>
  <li><strong>The forward-looking risk or request</strong> (one sentence, with a clear ask if there is one)</li>
</ul>
<p>Applied to the example above: "Onboarding flow shipped, reduces time-to-activation by an estimated 30%, which should move the Week 1 retention metric we committed to in Q1. API rate-limiting slipped; this delays the enterprise tier launch by approximately one week. No intervention needed, flagging so Q2 planning reflects the revised timeline."</p>
<p>This version takes the same information and frames it in terms stakeholders can act on.</p>

<h2>The AI Executive Summary shortcut</h2>
<p>Writing stakeholder-ready updates manually is a discipline. Most engineering teams don't have the time or the practice to do it consistently. An AI-generated executive summary, trained on your actual sprint data, can produce a first draft that follows this structure automatically, and that draft can be edited in 90 seconds rather than written from scratch in 15 minutes.</p>
<p>The goal isn't to outsource the communication. It's to eliminate the blank-page problem that causes teams to fall back on the "list of what we did" format.</p>

<h2>The meta-problem</h2>
<p>Sprint updates are a symptom of a deeper issue: engineering teams and business stakeholders have fundamentally different information needs, and no one has designed the interface between them. Sprint updates are an artifact of a process optimised for engineering visibility (sprint review, retrospective) being repurposed for business communication.</p>
<p>The fix is not better writing. It's recognising that stakeholders need a different document entirely, one that maps engineering work to business outcomes, surfaces delivery risk in terms of deadlines and budgets, and asks for decisions only when a decision is actually needed.</p>
    `,
  },
  {
    slug: "estimation-risk-hiding-in-your-backlog",
    date: "January 2026",
    category: "Engineering",
    title: "Estimation risk: the complexity signal your backlog is already hiding",
    excerpt:
      "Tech debt severity, ticket size, and team seniority are all present in your backlog. Most teams never surface them as a delivery risk until it's too late.",
    readTime: "7 min read",
    content: `
<h2>The estimation problem isn't estimation</h2>
<p>Teams spend enormous energy trying to improve estimation accuracy. Story-point calibration sessions. Reference stories. T-shirt sizing. Three-point estimation. None of it works reliably, because the variance in software delivery is not driven by estimation error, it's driven by complexity that wasn't visible at planning time.</p>
<p>The signals for that complexity are almost always present in your backlog before the sprint starts. The problem is that no one has built a systematic way to surface them.</p>

<h2>The three complexity signals hiding in your tickets</h2>
<h3>1. Tech debt severity</h3>
<p>Every team has a tacit understanding of which areas of the codebase are risky. The authentication module that was written in a weekend three years ago. The data pipeline that only two engineers understand. The third-party integration that breaks every time the vendor updates their API.</p>
<p>Tech debt severity is almost never reflected in story point estimates. A "5-point" ticket in the auth module and a "5-point" ticket in a well-tested utility function are not equivalent delivery risks. But they're treated as identical in velocity calculations.</p>

<h3>2. Ticket size distribution</h3>
<p>The shape of your sprint backlog, specifically the ratio of large, ambiguous tickets to small, well-defined ones, is a strong predictor of delivery variance. Sprints dominated by tickets estimated at 8+ points have significantly more miss risk than sprints with a similar total point count spread across smaller items.</p>
<p>Large tickets are not inherently bad. But they carry more estimation uncertainty, more dependency risk, and more likelihood of late-sprint surprises. A backlog with three 13-point tickets should trigger a different planning conversation than one with thirteen 3-point tickets.</p>

<h3>3. Team seniority match</h3>
<p>Effort estimates are almost always made at the team level, but delivery happens at the individual level. A ticket that takes a senior engineer 4 hours may take a junior engineer 2 days, not because of capability, but because of the cognitive load of navigating unfamiliar code.</p>
<p>Seniority mismatch between ticket complexity and the assignee's domain knowledge is one of the most consistent sources of estimation error, and one of the least tracked.</p>

<h2>How estimation risk scoring works</h2>
<p>Estimation risk scoring combines these three signals into a per-ticket risk adjustment. A ticket with high tech debt severity, large estimated size, and a complexity domain outside the sprint team's core expertise gets a high estimation risk score. That score adjusts the effective effort estimate used in the Monte Carlo simulation.</p>
<p>The result is a completion probability that accounts for complexity risk, not just raw velocity. A sprint that looks fine on paper, 47 points against a 50-point velocity, may have a 58% completion probability once estimation risk is factored in, because three of the tickets are in high-debt areas of the codebase.</p>

<h2>What to do with an estimation risk signal</h2>
<p>High estimation risk on a ticket is not a reason to remove it from the sprint. It's a reason to ask two questions:</p>
<ul>
  <li>Is the right engineer assigned to this ticket, given the domain complexity?</li>
  <li>If this ticket slips, what's the downstream impact?</li>
</ul>
<p>If the ticket is on the critical path to a customer commitment, high estimation risk should trigger a planning conversation, not a sprint deadline escalation at 4pm on Friday.</p>

<h2>The backlog as a risk register</h2>
<p>The mental shift estimation risk scoring enables is treating your backlog as a risk register, not a task list. Every ticket carries implicit risk data, in its complexity, its domain, its size, and its relationship to the rest of the sprint. Surfacing that data before the sprint starts doesn't add work. It changes the work you choose to do.</p>
    `,
  },
  {
    slug: "how-to-run-a-what-if-analysis",
    date: "January 2026",
    category: "Product",
    title: "How to run a what-if analysis before your next planning session",
    excerpt:
      "Adding a high-priority ticket mid-sprint is a negotiation, not a decision. Here's how to model the trade-off in three minutes so you go in with numbers.",
    readTime: "4 min read",
    content: `
<h2>The mid-sprint addition problem</h2>
<p>It's Tuesday of sprint week two. A customer escalation comes in, critical bug, enterprise client, needs a fix this sprint. Your PM wants to add it. Your tech lead says the sprint is already at capacity. You have a 30-minute planning call in two hours.</p>
<p>This scenario plays out in almost every team, every sprint. The decision is almost always made by gut feel, seniority, or loudest voice in the room. What it almost never involves is data.</p>

<h2>What a what-if analysis actually shows</h2>
<p>A what-if analysis models the impact of a change to your sprint plan, adding a ticket, removing an engineer, changing the deadline, and shows you the resulting shift in completion probability and expected delivery date.</p>
<p>In the mid-sprint addition scenario: you take the incoming ticket (let's say it's 8 points, medium complexity), add it to the current sprint, and run the simulation. The completion probability drops from 74% to 61%. The P90 delivery date shifts by 3 days.</p>
<p>Now you have something to take into the planning call: "Adding this ticket drops our completion confidence by 13 points and pushes our expected end date by three days. Which of the current sprint tickets are we willing to defer to absorb that?"</p>
<p>That's a real conversation. It ends with an actual decision, not an optimistic commitment that unravels by Thursday.</p>

<h2>Three what-if scenarios worth running before every planning session</h2>
<h3>Scenario 1: Team size change</h3>
<p>One engineer is out next week, sick leave, conference, offsite. What does the sprint look like with one less engineer? Run the simulation with adjusted team capacity and check the resulting probability. If it drops below 55%, you may need to proactively defer lower-priority tickets now rather than scramble later.</p>

<h3>Scenario 2: Scope addition</h3>
<p>A stakeholder wants to pull in a ticket from the next sprint. Before the planning call, model the addition. Check how it affects your completion probability and whether any existing tickets need to slide to compensate. Go into the meeting with the trade-off already quantified.</p>

<h3>Scenario 3: Deadline compression</h3>
<p>The release date moved up by a week. Which tickets can still be delivered? Which are at risk? A what-if analysis with a tighter deadline shows you the expected completion set, the tickets that make it into 80%+ of simulation runs, so you can prioritise with confidence.</p>

<h2>The negotiation frame</h2>
<p>The most important shift that what-if analysis enables is treating sprint scope changes as negotiations, not decisions. When you go into a conversation with a completion probability and a list of affected tickets, you're not resisting the change, you're defining the terms of trade.</p>
<p>"We can add the escalation ticket if we defer the dashboard redesign. That keeps our completion probability above 70% and protects the three tickets the enterprise team is waiting on." That's a sentence you can only say if you've run the analysis first.</p>
    `,
  },
  {
    slug: "pressure-index-one-sprint-health-signal",
    date: "December 2025",
    category: "Engineering",
    title: "Pressure Index: a single sprint health signal that PMs and engineers agree on",
    excerpt:
      "Red, yellow, green, three states that encode everything the simulation found. How we designed a signal that collapses a 1,000-run simulation into one decision.",
    readTime: "5 min read",
    content: `
<h2>The dashboard that nobody reads</h2>
<p>Engineering metrics dashboards are almost universally ignored by the people they're designed to inform. Not because the metrics are wrong, velocity, story points completed, cycle time, and lead time are all legitimate signals. But because they require interpretation. An engineer sees "velocity dropped 18%" and knows what it means. A VP of Engineering sees the same number and asks: is that bad? Is it expected? What should I do about it?</p>
<p>The Pressure Index is our answer to a specific question: what's the simplest possible signal that both engineers and business stakeholders can read without translation?</p>

<h2>What the Pressure Index encodes</h2>
<p>The Pressure Index is a three-state signal, green, yellow, red, derived from the relationship between three simulation outputs:</p>
<ul>
  <li><strong>Completion probability:</strong> How likely is the current sprint to finish on time?</li>
  <li><strong>Overload ratio:</strong> How much does the committed scope exceed the team's expected capacity?</li>
  <li><strong>Risk concentration:</strong> What fraction of the delivery risk is concentrated in a small number of tickets?</li>
</ul>
<p>Green means: the sprint is healthy. The team is likely to complete its commitments, capacity is not exceeded, and risk is distributed across the backlog. Yellow means: there's elevated risk that warrants attention. Red means: the sprint is in a state where intervention, scope reduction, team adjustment, or stakeholder communication, should happen now, not at the end of the sprint.</p>

<h2>Why three states instead of a number</h2>
<p>The instinct when building a health metric is to use a continuous scale, a score from 0 to 100, or a percentage. We tried this. The result was that people spent time debating the meaning of 73 versus 68, rather than deciding whether to act.</p>
<p>Three states force a simpler question: do we need to do something? Green means no. Yellow means pay attention. Red means yes. The decision to act or not act is the only thing that matters at planning time, and a three-state signal makes that decision unambiguous.</p>

<h2>The design constraint that drove everything</h2>
<p>The Pressure Index had to satisfy one constraint above all others: a PM with no knowledge of the underlying simulation should be able to look at it and know what to do. Not understand how it was calculated. Not know what a Monte Carlo simulation is. Just know whether to call a planning conversation or leave the sprint alone.</p>
<p>This constraint ruled out every metric that required context to interpret. Velocity requires baseline knowledge. Cycle time requires comparison to a reference period. Completion probability requires understanding what probability means in a planning context.</p>
<p>Red, yellow, green requires nothing. It maps to a universal human pattern, traffic lights, alert states, RAG status, that every stakeholder already knows how to read.</p>

<h2>What it doesn't replace</h2>
<p>The Pressure Index is a summary signal, not a diagnostic tool. Red tells you that something is wrong. It doesn't tell you what. To find out whether the problem is scope overload, a single high-risk ticket, or an understaffed team, you need to look at the underlying simulation data.</p>
<p>This is by design. The Index is the reason you open the simulation, not the simulation itself. Its job is to surface the sprints that need attention, and then get out of the way while you actually diagnose them.</p>
    `,
  },
];

/** Newest first, which is the order the array is maintained in. */
export function allPosts(): BlogPost[] {
  return POSTS;
}

export function postBySlug(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function postSlugs(): string[] {
  return POSTS.map((p) => p.slug);
}
