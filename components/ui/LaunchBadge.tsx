/**
 * "Launching soon", under the wordmark.
 *
 * WHY THE WORDING IS THAT AND NOT SOMETHING STRONGER. Checkout is blocked on
 * every paid plan today (`price_mismatch` 500 — the Stripe Prices still point
 * at the old USD values, see the app repo's EUR-FLIP-RUNBOOK). So nobody can
 * currently buy Pro or Team, and "launching soon" is literally true of the
 * paid product.
 *
 * It is deliberately NOT "coming soon" or "in beta". The free sprint planner
 * works right now, with no card, and the site says so on every page — a badge
 * implying the whole product is unavailable would contradict its own CTAs.
 * "Launching soon" sits correctly between the two: the thing exists, the full
 * launch has not happened.
 *
 * MOTION. The shimmer and the ping both run through CSS animation, which
 * globals.css neutralises under `prefers-reduced-motion: reduce`. What is left
 * is a static gradient and a solid dot — coloured and legible, just still.
 * That is why this is CSS rather than framer-motion: it degrades on its own.
 */

interface LaunchBadgeProps {
  className?: string;
}

export function LaunchBadge({ className = "" }: LaunchBadgeProps): React.JSX.Element {
  return (
    <span
      data-testid="launch-badge"
      className={`inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2 py-[3px] leading-none ${className}`}
    >
      {/* Pulsing dot: a ring that expands and fades over a solid core. */}
      <span className="relative flex h-1.5 w-1.5 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan" />
      </span>
      <span className="animate-shimmer text-gradient-launch text-[10px] font-bold uppercase tracking-[0.14em]">
        Launching soon
      </span>
    </span>
  );
}
