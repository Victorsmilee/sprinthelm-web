"use client";

/**
 * One reduced-motion guard for every framer-motion component on the site.
 *
 * THE GAP THIS CLOSES. globals.css has a `prefers-reduced-motion: reduce`
 * block, but it can only neutralise CSS animations and transitions. Eight
 * components animate through framer-motion instead — hero,
 * hero-portfolio-animation, nav, faq, social-proof, SurveyForm, and the
 * signup and survey pages — and those are JS-driven transforms that no
 * stylesheet can reach. `HeroPortfolioAnimation` in particular loops
 * indefinitely, which is the case the WCAG guidance is actually about.
 *
 * `reducedMotion="user"` makes every descendant `motion` component skip
 * transform and layout animation when the OS asks for reduced motion, while
 * leaving opacity alone (framer's documented behaviour, and the right call:
 * a cross-fade does not trigger vestibular symptoms, a slide does).
 *
 * Doing it here rather than per-component is deliberate. Eight edits would
 * have left the ninth component to remember, and the repo's own standards ask
 * for the guard to exist, not for it to be copied around.
 *
 * The newer components/motion/* primitives (Reveal, ScrollProgress,
 * SmoothScroll) already check motionEnv.ts themselves because they drive GSAP
 * and Lenis, which sit outside framer entirely.
 */

import { MotionConfig } from "framer-motion";

export function MotionPreferences({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
