/**
 * "Founding member pricing", under the wordmark.
 *
 * WHY NOT "LAUNCHING SOON", which this started as. That wording was written on
 * the belief that checkout was blocked on the paid plans. It is not — both Pro
 * and Team reach Stripe fine, and the runbook saying otherwise is out of date.
 *
 * With that gone the old badge had no justification left, and an active cost:
 * the site now receives campaign traffic, and the first thing under the logo
 * told a cold visitor the product was not ready yet. That is a manufactured
 * reason to leave, printed on the most expensive pixels on the page.
 *
 * WHY THIS CLAIM IS SAFE TO MAKE. It is already a contractual term, not
 * marketing urgency invented for a badge. Terms section 4: the price "is
 * available to the first 100 paying customers and is held for 12 months from
 * the start of your first paid subscription". The pricing cards show it —
 * Pro EUR 9 against a EUR 19 list, Team EUR 19.99 against EUR 49.
 *
 * SO IT HAS AN EXPIRY. When the hundredth paying customer signs up, or the
 * promotion ends, this badge is false and must come out with the struck-through
 * list prices on the pricing cards. A scarcity claim that turns out to be
 * decoration is worse than no badge at all, on a site built on not doing that.
 *
 * MOTION. The shimmer and the ping are CSS, so globals.css's
 * prefers-reduced-motion block neutralises both for free. What remains is a
 * static gradient and a solid dot: coloured and legible, just still.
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
        Founding member pricing
      </span>
    </span>
  );
}
