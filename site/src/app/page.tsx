import { Hero } from "@/components/home/hero";
import { FeatureServices } from "@/components/home/feature-services";
import { TrustSection } from "@/components/home/trust-section";
import { Testimonials } from "@/components/home/testimonials";
import { ServiceAreas } from "@/components/home/service-areas";
import { FaqTeaser } from "@/components/home/faq-teaser";
import { CtaBand } from "@/components/home/cta-band";
import { getTestimonials } from "@/sanity/queries";

export default async function Home() {
  const testimonials = await getTestimonials();

  return (
    <>
      <Hero />
      <FeatureServices />
      <TrustSection />
      <Testimonials testimonials={testimonials} />
      <ServiceAreas />
      <FaqTeaser />
      <CtaBand />
    </>
  );
}
