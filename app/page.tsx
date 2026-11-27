import { Contact } from "@/components/sections/contact";
import { DocDoorAudiences } from "@/components/sections/docdoor-audiences";
import { FocusProduct } from "@/components/sections/focus-product";
import { Hero } from "@/components/sections/hero";
import { HighlightsStrip } from "@/components/sections/highlights-strip";
import { HowItWorks } from "@/components/sections/how-it-works";
import { ProblemSolution } from "@/components/sections/problem-solution";
import { Services } from "@/components/sections/services";
import { WhyUs } from "@/components/sections/why-us";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <ProblemSolution />
        <DocDoorAudiences />
        <HowItWorks />
        <HighlightsStrip />
        <FocusProduct />
        <Services />
        <WhyUs />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
