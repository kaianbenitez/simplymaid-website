import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = { alternates: { canonical: siteUrl("/") } };
import { Hero } from "@/components/home/hero";
import { FeatureServices } from "@/components/home/feature-services";
import { TrustSection } from "@/components/home/trust-section";
import { Testimonials } from "@/components/home/testimonials";
import { ServiceAreas } from "@/components/home/service-areas";
import { AwardsSection } from "@/components/home/awards-section";
import { CommunityConnections } from "@/components/home/community-connections";
import { HowItWorks } from "@/components/home/how-it-works";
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
      <AwardsSection />
      <CommunityConnections />
      <HowItWorks />
      <FaqTeaser />
      <CtaBand />
    </>
  );
}