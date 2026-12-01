/**
 * The portfolio demonstration's engine.
 *
 * This is a REAL Monte Carlo, not a lookup table of pre-written numbers. Given
 * a set of projects and one shared team's capacity it samples each project's
 * actual effort many times and reports how often each one lands inside the
 * horizon. That matters for honesty: the demo page shows computed output from
 * sample inputs, never invented "customer results".
 *
 * It mirrors the mechanic the product sells, deliberately simplified so it can
 * run client-side with no account and no backend:
 *   - projects consume ONE shared pool of capacity, in priority order
 *   - estimates are uncertain, so effort is sampled per run
 *   - a project "lands" if everything ahead of it plus itself fits the horizon
 *
 * Deterministic by construction: a fixed seed means the same inputs always
 * produce the same figures, so the page cannot drift between visits and the
 * before/after comparison is honest rather than noisy.
 *
 * PURE: no React, no DOM, no network.
 */

export interface DemoProject {
  id: string;
  name: string;
  /** Point estimate of effort, in story points. */
  effortPts: number;
}

export interface ProjectForecast {
  id: string;
  name: string;
  effortPts: number;
  /** Probability (0-100) the project completes inside the horizon. */
  probability: number;
}

export interface PortfolioForecast {
  projects: ProjectForecast[];
  /** Total committed effort across the portfolio. */
  demandPts: number;
  /** Capacity available over the horizon. */
  capacityPts: number;
  /** demand / capacity, as a percentage. */
  loadPct: number;
}

/** One shared team: points per sprint, and how many sprints we forecast over. */
export const SPRINT_CAPACITY_PTS = 40;
export const HORIZON_SPRINTS = 6;
export const TOTAL_CAPACITY_PTS = SPRINT_CAPACITY_PTS * HORIZON_SPRINTS;

const RUNS = 1000;
/** Estimation uncertainty. 0.28 ~ real teams: most work lands near the
 *  estimate, a tail runs well over. */
const EFFORT_SIGMA = 0.28;

/** Deterministic PRNG (mulberry32) so the demo never drifts between visits. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Box-Muller: a standard normal from two uniforms. */
function standardNormal(rand: () => number): number {
  const u = Math.max(rand(), Number.EPSILON);
  const v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/**
 * Sample an actual effort for an estimate. Log-normal, so effort can overrun
 * badly but never goes negative, which is how delivery actually behaves.
 */
function sampleEffort(estimate: number, rand: () => number): number {
  return estimate * Math.exp(EFFORT_SIGMA * standardNormal(rand) - (EFFORT_SIGMA * EFFORT_SIGMA) / 2);
}

/**
 * Forecast a portfolio against one shared team.
 *
 * Projects are consumed in the given order (priority). A project lands if the
 * sampled effort of everything ahead of it, plus its own, fits inside the
 * horizon's capacity. That is why inserting a project at the TOP moves every
 * existing commitment: they all queue behind it.
 */
export function forecastPortfolio(
  projects: DemoProject[],
  capacityPts: number = TOTAL_CAPACITY_PTS,
  seed = 20261201,
): PortfolioForecast {
  const rand = mulberry32(seed);
  const landed = new Array<number>(projects.length).fill(0);

  for (let run = 0; run < RUNS; run += 1) {
    let consumed = 0;
    for (let i = 0; i < projects.length; i += 1) {
      consumed += sampleEffort(projects[i].effortPts, rand);
      if (consumed <= capacityPts) landed[i] += 1;
    }
  }

  const demandPts = projects.reduce((sum, p) => sum + p.effortPts, 0);

  return {
    projects: projects.map((p, i) => ({
      id: p.id,
      name: p.name,
      effortPts: p.effortPts,
      probability: Math.round((landed[i] / RUNS) * 100),
    })),
    demandPts,
    capacityPts,
    loadPct: Math.round((demandPts / capacityPts) * 100),
  };
}

/** The three commitments the team already has. */
export const BASE_PROJECTS: DemoProject[] = [
  { id: "crm", name: "CRM Refactor", effortPts: 90 },
  { id: "search", name: "Search 2.0", effortPts: 70 },
  { id: "payments", name: "Payments compliance", effortPts: 50 },
];

/** The project leadership wants added, without moving anything else. */
export const FORCED_PROJECT: DemoProject = {
  id: "mobile",
  name: "Mobile App (new ask)",
  effortPts: 60,
};
