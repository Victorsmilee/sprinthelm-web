"use client";

/**
 * Vercel Web Analytics + the launch conversion funnel.
 *
 * WHY DELEGATION, NOT onClick PER BUTTON: most marketing sections are server
 * components. Adding onClick would force them all client-side for the sake of
 * one call. Instead CTAs carry a plain `data-track="<event>"` attribute (valid
 * in a server component, it is just markup) and this one client component
 * listens for clicks in the capture phase. Adding a new tracked CTA is then a
 * one-attribute change with no re-architecting.
 *
 * Events, matching the launch funnel:
 *   homepage_view / any pageview  -> automatic, via <Analytics />
 *   portfolio_demo_view           -> any demo CTA click
 *   signup_started                -> any free-signup CTA click
 *   paid_trial_started            -> a paid plan's trial CTA click
 *   pricing_view                  -> #pricing scrolled into view (once)
 *
 * `signup_completed` cannot fire here: signup happens on app.sprinthelm.com,
 * a different origin. It is instrumented in the app repo.
 *
 * Privacy: Vercel Web Analytics is cookieless and stores no personal data, so
 * this needs no consent banner and keeps the Privacy Policy's "no cookies"
 * claim true. Do NOT swap in a cookie-based provider without updating Privacy.
 */

import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { track } from "@vercel/analytics";

type Props = Record<string, string | number | boolean | null>;

function propsFrom(el: HTMLElement): Props {
  const out: Props = {};
  if (el.dataset.trackLocation) out.location = el.dataset.trackLocation;
  if (el.dataset.trackPlan) out.plan = el.dataset.trackPlan;
  return out;
}

export function SiteAnalytics(): React.JSX.Element {
  // CTA clicks, via one capture-phase listener.
  useEffect(() => {
    const onClick = (e: MouseEvent): void => {
      const target = e.target as HTMLElement | null;
      const el = target?.closest<HTMLElement>("[data-track]");
      const name = el?.dataset.track;
      if (!el || !name) return;
      track(name, propsFrom(el));
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Pricing reached. Fires once per page view, not once per scroll past.
  useEffect(() => {
    const el = document.getElementById("pricing");
    if (!el || typeof IntersectionObserver === "undefined") return;
    let fired = false;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !fired) {
            fired = true;
            track("pricing_view");
            io.disconnect();
          }
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <Analytics />;
}
