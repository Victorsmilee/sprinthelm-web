import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { MotionPreferences } from "@/components/motion/MotionPreferences";
import ScrollProgress from "@/components/motion/ScrollProgress";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/seo/structured-data";
import { SITE_URL } from "@/lib/site";
import { SiteAnalytics } from "@/components/analytics/SiteAnalytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  // Absolute base for OG/Twitter images and canonical URLs. Without it Next
  // can't resolve the opengraph-image or any `alternates.canonical` to an
  // absolute URL, and link previews / canonicals break.
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  /*
   * TITLE vs H1. The old title was "SprintHelm, Delivery & Portfolio
   * Intelligence Before You Commit" — a good hook that targeted no query
   * anyone types. An SEO review's fix was to drop the category phrase
   * entirely, which trades the category the product is building for search
   * volume.
   *
   * Instead the two jobs are split, which is what they are for. The H1 stays
   * the hook, because it is read by a person who has already arrived
   * ("Can your team deliver the product roadmap?"). The title leads with the phrase
   * someone types BEFORE they know a product exists, and keeps the category
   * phrase intact behind it:
   *
   *   "Roadmap Forecasting | Delivery & Portfolio Intelligence"
   *
   * 55 characters, so it survives Google's ~60-character truncation whole.
   *
   * THREE CONSTRAINTS, AND WHAT GAVE WAY. The title had to (a) lead with a
   * phrase someone actually types, (b) keep "Delivery & Portfolio
   * Intelligence" CONTIGUOUS — both entry-paths.cy.ts and
   * no-historical-learning.cy.ts assert cy.title() contains it exactly, and
   * the first draft here reshuffled it to "Delivery Forecasting & Portfolio
   * Intelligence" and broke both — and (c) fit in 60 characters. The phrase
   * alone is 33, which leaves 22 and no room for all three.
   *
   * So the brand NAME gives way, not the brand PHRASE. "SprintHelm" is the
   * cheapest of the three to lose from this string: a brand search already
   * matches the domain, the H1 and the Organization/WebSite schema, and
   * Google increasingly derives the site name itself. Dropping the canonical
   * category phrase would undo a positioning decision; exceeding 60 would
   * truncate whichever half came last.
   */
  title: "Roadmap Forecasting | Delivery & Portfolio Intelligence",
  description:
    "Forecast delivery across every project against the capacity of the team you configure. Know what ships, what slips, and what one more project costs, before you commit to the product roadmap. Start for free, no payment card.",
  keywords: [
    "delivery forecasting",
    "engineering capacity planning",
    "portfolio delivery risk",
    "product roadmap planning",
    "Monte Carlo delivery simulation",
    "sprint capacity planning",
    "Jira delivery forecasting",
  ],
  authors: [{ name: "SprintHelm" }],
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Can your team deliver the product roadmap? Know before you commit.",
    description:
      "Delivery forecasting for product and engineering leaders, and the founders who still carry the roadmap themselves. See what ships, what slips, and what one more project costs, before you commit. Start for free, no payment card.",
    url: "https://sprinthelm.com",
    siteName: "SprintHelm",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Can your team deliver the product roadmap? Know before you commit.",
    description:
      "Delivery forecasting for product and engineering leaders, and the founders who still carry the roadmap themselves. See what ships, what slips, and what one more project costs, before you commit. Start for free, no payment card.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg-primary text-text-primary antialiased">
        {/* Site-wide structured data: who we are (Organization) and the site
            itself (WebSite). Product + FAQ schema live on the homepage. */}
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <SiteAnalytics />
        <ScrollProgress />
        <MotionPreferences>
          <SmoothScroll>
            {children}
            {/* Inside SmoothScroll on purpose: the button needs the Lenis
                instance from its provider to scroll the hijacked page. */}
            <ScrollToTop />
          </SmoothScroll>
        </MotionPreferences>
      </body>
    </html>
  );
}
