import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Background
        bg: {
          primary:  "#0F1117",
          surface:  "#1A1D27",
          elevated: "#22263A",
        },
        // Border
        border: {
          subtle: "#2D3148",
          active: "#4A5280",
        },
        // Accent
        accent: {
          DEFAULT: "#5C6BC0",
          hover:   "#3F51B5",
          // Accent-as-TEXT. #5C6BC0 is a fine surface and a fine border, but
          // as small text on our dark backgrounds it measures 3.5:1, under
          // the 4.5:1 AA floor — it was failing on section eyebrows, inline
          // links and the hello@ addresses on /support.
          //
          // The base token cannot simply be lightened: bg-accent is the
          // primary button fill, and raising it would break the white label
          // sitting on top of it. So text gets its own value.
          //
          //   bg-primary  #0F1117 -> 7.3:1
          //   bg-surface  #1A1D27 -> 6.5:1
          //   bg-elevated #22263A -> 5.7:1
          fg:      "#8E9BF0",
        },
        // Secondary accent (simulation / data)
        cyan: {
          DEFAULT: "#26C6DA",
        },
        // Semantic
        success: "#66BB6A",
        warning: "#FFA726",
        danger:  "#EF5350",
        // Text
        text: {
          primary:   "#E8EAF6",
          secondary: "#9E9FBF",
          // #4A4D6A until 2026-12-03. It failed WCAG AA everywhere it was
          // used for text: 1.8:1 on bg-elevated and 2.3:1 on bg-primary,
          // against a 4.5:1 floor for body copy. 96 of its 121 uses are
          // readable caption text (source citations, pricing and tier
          // footnotes, form hints), so the token was the defect, not the
          // call sites.
          //
          // #8F91B0 clears AA on all three surfaces:
          //   bg-primary  #0F1117 -> 6.1:1
          //   bg-surface  #1A1D27 -> 5.5:1
          //   bg-elevated #22263A -> 4.8:1
          // and stays visibly below text-secondary (#9E9FBF), so the three
          // step hierarchy survives.
          //
          // Despite the name, nothing disabled uses this: it is captions,
          // eyebrows, table headers and icons. Raising it cannot make an
          // inactive control look active.
          disabled:  "#8F91B0",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      fontSize: {
        "display": ["56px", { lineHeight: "1.1", fontWeight: "700" }],
        "h2":      ["40px", { lineHeight: "1.2", fontWeight: "700" }],
        "h3":      ["28px", { lineHeight: "1.3", fontWeight: "700" }],
        "body":    ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "caption": ["13px", { lineHeight: "1.5", fontWeight: "400" }],
        "label":   ["12px", { lineHeight: "1.4", fontWeight: "600" }],
      },
      spacing: {
        // 8px base grid
        "section-desktop": "96px",
        "section-tablet":  "64px",
        "section-mobile":  "48px",
      },
      maxWidth: {
        // Raised from 1200px on 2026-11-26. At 1200 a 2560px display left
        // roughly 650px of dead space on each side, which read as the page
        // being narrow rather than deliberate.
        //
        // NOT full-bleed, and that is the point: `prose` stays at 640 because
        // paragraph line-length is a readability constraint, not a layout one.
        // 1440 is the width the cards and the hero want; body text keeps its
        // own, narrower cap.
        content: "1440px",
        prose:   "640px",
      },
      borderRadius: {
        DEFAULT: "6px",
        lg:      "10px",
        xl:      "16px",
      },
      boxShadow: {
        card:    "0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)",
        elevated:"0 10px 40px rgba(0,0,0,0.5)",
        glow:    "0 0 40px rgba(92, 107, 192, 0.15)",
      },
      keyframes: {
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "marquee": {
          "0%":   { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-badge": {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.5" },
        },
        // Sweeps a wide gradient across the element. Pairs with a
        // background-size of 200% so there is somewhere to sweep to.
        "shimmer": {
          "0%":   { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "0% center" },
        },
        "count-up": {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
      },
      animation: {
        "fade-up":     "fade-up 0.6s ease-out forwards",
        "marquee":     "marquee 30s linear infinite",
        "pulse-badge": "pulse-badge 2s ease-in-out infinite",
        "shimmer":     "shimmer 4s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
