import type { Metadata } from "next";

export const metadata: Metadata = {
  // Without this the root layout's `canonical: "/"` is INHERITED, so this
  // page told Google it was a duplicate of the homepage.
  alternates: { canonical: "/careers" },
  title: "Careers, SprintHelm",
  description:
    "Join the team building delivery decision intelligence. Open internships and roles across engineering, design, and growth.",
  openGraph: {
    title: "Careers, SprintHelm",
    description:
      "Help us build the delivery decision intelligence layer engineering teams have been missing. See open roles.",
    url: "https://sprinthelm.com/careers",
    type: "website",
  },
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
