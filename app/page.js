import CtaSection from "@/component/CtaSection";
import FaqSection from "@/component/FaqSection";
import HeroSection from "@/component/HeroSection";
import IntroSection from "@/component/IntroSection";
import TechnologiesSection from "@/component/TechnologiesSection";
import TrainingApproachSection from "@/component/TrainingApproachSection";
import TrainingModesSection from "@/component/TrainingModesSection";
import WhoShouldJoinSection from "@/component/WhoShouldJoinSection";
import WhyChooseSection from "@/component/WhyChooseSection";
import WhyDevOpsSection from "@/component/WhyDevOpsSection";

export default function Home() {
  return (
    <main className="bg-white sm:px-8">
    <HeroSection photoSrc={'/sr.png'} />
    <IntroSection />
    <TechnologiesSection/>
    <WhyDevOpsSection />
    <WhyChooseSection />
    <WhoShouldJoinSection />
    <TrainingApproachSection />
    <TrainingModesSection />
    <FaqSection />
    <CtaSection />
    </main>
  );
}
