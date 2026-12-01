import { Nav }          from "@/components/layout/nav";
import { Footer }       from "@/components/layout/footer";
import { JsonLd }       from "@/components/seo/JsonLd";
import { softwareApplicationSchema, faqPageSchema } from "@/lib/seo/structured-data";
import { Hero }         from "@/components/sections/hero";
import { SocialProof }  from "@/components/sections/social-proof";
import { Problem }      from "@/components/sections/problem";
import { Portfolio }    from "@/components/sections/portfolio";
import { HowItWorks }   from "@/components/sections/how-it-works";
import { EntryPaths }   from "@/components/sections/entry-paths";
import { Methodology }  from "@/components/sections/methodology";
import { Comparison }   from "@/components/sections/comparison";
import { Features }     from "@/components/sections/features";
import { Demo }         from "@/components/sections/demo";
import { Pricing }      from "@/components/sections/pricing";
import { Trust }        from "@/components/sections/trust";
import { Faq }          from "@/components/sections/faq";
import { Cta }          from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      {/* Homepage structured data: the product (with pricing offers) and the
          FAQ (eligible for FAQ rich results, built from the same source the
          visible accordion uses). */}
      <JsonLd data={[softwareApplicationSchema(), faqPageSchema()]} />
      <Nav />
      <main>
        <Hero />
        <SocialProof />
        <Problem />
        <Portfolio />
        <HowItWorks />
        {/* Step 1 of HowItWorks is "bring in your work"; this is what that
            actually means, and it answers the one question of the five in the
            60-second rule that the page never addressed. */}
        <EntryPaths />
        {/* The arithmetic behind step 2, for the reader who wants to check it. */}
        <Methodology />
        <Comparison />
        <Features />
        <Demo />
        <Pricing />
        <Trust />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
