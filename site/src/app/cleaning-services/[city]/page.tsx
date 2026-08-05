import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { QuoteButton } from "@/components/quote-button";
import { TrustBar } from "@/components/trust-bar";
import { ServiceAreaChips } from "@/components/service-area-chips";
import { FaqAccordion } from "@/components/faq-accordion";
import { siteUrl } from "@/lib/site-url";
import { getCities, getCityBySlug, getServices } from "@/sanity/queries";

export async function generateStaticParams() {
  const cities = await getCities();
  return cities.map((city) => ({ city: city.slug }));
}

type Props = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = await getCityBySlug(citySlug);
  if (!city) return {};

  return {
    alternates: { canonical: siteUrl(`/cleaning-services/${city.slug}`) },
    title:
      city.seoTitle || `House Cleaning Services in ${city.name}, ${city.state} | Simply Maid`,
    description:
      city.seoDescription ||
      `Residential and commercial cleaning in ${city.name}, ${city.state} from Simply Maid — weekly, bi-weekly, monthly, and move-in/move-out service.`,
  };
}

export default async function CityPage({ params }: Props) {
  const { city: citySlug } = await params;
  const [city, allCities, services] = await Promise.all([
    getCityBySlug(citySlug),
    getCities(),
    getServices(),
  ]);

  if (!city) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "House Cleaning",
    areaServed: { "@type": "City", name: city.name },
    provider: { "@type": "HomeAndConstructionBusiness", name: "Simply Maid" },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Cleaning Services", item: siteUrl("/cleaning-services") },
      { "@type": "ListItem", position: 3, name: city.name, item: siteUrl(`/cleaning-services/${city.slug}`) },
    ],
  };

  const faqs = [
    {
      question: `Do I need to be home during the cleaning in ${city.name}?`,
      answer:
        "Not necessarily — many clients provide secure entry instructions. Let us know what works best for your schedule.",
    },
    {
      question: "Do you bring your own cleaning supplies? Are green products available?",
      answer:
        "Yes to both. Our team brings all supplies and equipment, and can use eco-friendly, family-safe products on request.",
    },
    {
      question: "How do you ensure trust and safety with your cleaners?",
      answer:
        "Every Simply Maid technician is background-checked and trained before joining a client's regular schedule.",
    },
  ];

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }} />
      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <h1 className="max-w-3xl font-display text-5xl leading-[0.95] text-balance text-ink sm:text-6xl">
          {city.name} House Cleaning, Right on Schedule
        </h1>
        <p className="mt-5 max-w-2xl text-pretty text-ink/70">
          {city.intro ||
            `Let Simply Maid take the stress out of keeping your home or office clean in ${city.name}. We build a custom cleaning plan around your space, lifestyle, and schedule — whether it's a one-time deep clean or recurring service.`}
        </p>
        <div className="mt-6">
          <QuoteButton />
        </div>
      </section>

      {services.length > 0 && (
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
            <h2 className="font-display text-3xl text-balance text-ink sm:text-4xl">
              What We Offer in {city.name}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/cleaning-services/${city.slug}/${service.slug}`}
                  className="group rounded-2xl bg-cloud p-5 ring-1 ring-slate/10 transition-shadow hover:ring-rinse/30 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-rinse focus-visible:ring-offset-2"
                >
                  <h3 className="font-medium text-ink">{service.name}</h3>
                  {service.description && (
                    <p className="mt-2 text-sm text-ink/60">
                      {service.description}
                    </p>
                  )}
                  <span className="mt-3 inline-block text-sm font-semibold text-rinse transition-colors group-hover:text-ink">
                    Explore more →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-6 py-16 text-center lg:py-20">
        <h2 className="font-display text-3xl text-balance text-ink sm:text-4xl">
          Find Simply Maid in another city
        </h2>
        <div className="mt-7">
          <ServiceAreaChips cities={allCities} activeSlug={city.slug} />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 py-16 lg:py-20">
          <h2 className="text-center font-display text-3xl text-balance text-ink sm:text-4xl">
            Trusted Cleaning Services in {city.name} and Northeast Oklahoma
          </h2>
          <div className="mt-8">
            <TrustBar />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16 lg:py-20">
        <h2 className="font-display text-3xl text-balance text-ink sm:text-4xl">
          Questions about cleaning in {city.name}?
        </h2>
        <div className="mt-6">
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </div>
  );
}