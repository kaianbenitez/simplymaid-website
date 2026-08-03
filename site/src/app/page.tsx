import { Hero } from "@/components/home/hero";
import { FeatureServices } from "@/components/home/feature-services";
import { TrustSection } from "@/components/home/trust-section";
import { ServiceAreas } from "@/components/home/service-areas";
import { FaqTeaser } from "@/components/home/faq-teaser";
import { CtaBand } from "@/components/home/cta-band";

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureServices />
      <TrustSection />
      <ServiceAreas />
      <FaqTeaser />
      <CtaBand />
    </>
  );
}
