import { ClosingCtaSection } from "@/components/landing/ClosingCtaSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { PrivacyReassuranceSection } from "@/components/landing/PrivacyReassuranceSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HowItWorksSection />
      <PrivacyReassuranceSection />
      <ClosingCtaSection />
    </>
  );
}
