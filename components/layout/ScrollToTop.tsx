"use client";

/**
 * Back-to-top button.
 *
 * TWO SCROLL WORLDS. The site runs Lenis (components/motion/SmoothScroll),
 * but only sometimes: reduced-motion users and automated browsers get native
 * scrolling instead. A button that only called window.scrollTo would fight
 * Lenis's interpolated position when Lenis is on, and a button that only
 * called lenis.scrollTo would do nothing when it is off. So it asks for the
 * Lenis instance and falls back when there isn't one.
 *
 * useLenis returns null outside a ReactLenis provider, which is exactly the
 * case when smooth scroll is disabled, so the fallback is the same check.
 *
 * READING THE POSITION is deliberately native. Lenis scrolls the real window
 * rather than transforming a wrapper, so window.scrollY is accurate in both
 * modes and needs no second code path.
 */

import { useCallback, useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { ArrowUp } from "lucide-react";
import { motionDisabled } from "@/components/motion/motionEnv";

/** Roughly one viewport: far enough that the button is never in the way of
 *  the hero, close enough to be there when a reader wants it. */
const SHOW_AFTER_PX = 700;

export default function ScrollToTop(): React.JSX.Element {
  const lenis = useLenis();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = (): void => setShown(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = useCallback((): void => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 0.9 });
      return;
    }
    // No Lenis: reduced motion or an automated browser. Honour the former by
    // jumping rather than animating — someone who asked for less motion did
    // not ask for a slower version of it.
    window.scrollTo({ top: 0, behavior: motionDisabled() ? "auto" : "smooth" });
  }, [lenis]);

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Scroll back to top"
      data-testid="scroll-to-top"
      // aria-hidden + tabIndex track visibility together: a button faded to
      // opacity-0 is still focusable and still read out, so a keyboard user
      // would otherwise tab into something nobody can see.
      aria-hidden={!shown}
      tabIndex={shown ? 0 : -1}
      className={[
        "fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center",
        "rounded-full border border-border-active bg-bg-elevated/90 backdrop-blur",
        "text-text-secondary shadow-lg transition-all duration-200",
        "hover:text-text-primary hover:border-accent/60 hover:bg-bg-elevated",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary",
        "motion-reduce:transition-none",
        shown
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-3 pointer-events-none",
      ].join(" ")}
    >
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  );
}
