import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { QuoteButton } from "@/components/quote-button";
import { TrustBar } from "@/components/trust-bar";
import { ServiceAreaChips } from "@/components/service-area-chips";
import { FaqAccordion } from "@/components/faq-accordion";
import { siteUrl } from "@/lib/site-url";
import {
  getCities,
  getCityBySlug,
  getServices,
  getServiceBySlug,
  getCityServicePage,
} from "@/sanity/queries";

export async function generateStaticParams() {
  const [cities, services] = await Promise.all([getCities(), getServices()]);
  return cities.flatMap((city) =>
    services.map((service) => ({ city: city.slug, service: service.slug }))
  );
}

type Props = { params: Promise<{ city: string; service: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug, service: serviceSlug } = await params;
  const [city, service] = await Promise.all([
    getCityBySlug(citySlug),
    getServiceBySlug(serviceSlug),
  ]);
  if (!city || !service) return {};

  const title =
    service.seoTitleTemplate?.replace("{city}", city.name) ||
    `${service.name} in ${city.name}, ${city.state} | Simply Maid`;
  const description =
    service.seoDescriptionTemplate?.replace("{city}", city.name) ||
    `${service.name} in ${city.name}, ${city.state} from Simply Maid — background-checked technicians, eco-friendly products, and flexible scheduling.`;

  return { title, description, alternates: { canonical: siteUrl(`/cleaning-services/${city.slug}/${service.slug}`) } };
}

export default async function CityServicePage({ params }: Props) {
  const { city: citySlug, service: serviceSlug } = await params;
  const [city, service, override, allCities, allServices] = await Promise.all([
    getCityBySlug(citySlug),
    getServiceBySlug(serviceSlug),
    getCityServicePage(citySlug, serviceSlug),
    getCities(),
    getServices(),
  ]);

  if (!city || !service) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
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
      { "@type": "ListItem", position: 4, name: service.name, item: siteUrl(`/cleaning-services/${city.slug}/${service.slug}`) },
    ],
  };

  const title =
    override?.overrideTitle || `${service.name} in ${city.name}, ${city.state}`;
  const intro =
    override?.overrideIntro ||
    service.description ||
    `Enjoy reliable ${service.name.toLowerCase()} in ${city.name} from Simply Maid's background-checked, locally trained team.`;

  const otherServices = allServices.filter((s) => s.slug !== service.slug);

  const faqs = [
    {
      question: `What is included in ${service.name.toLowerCase()}?`,
      answer: service.description || "Ask us for a full checklist tailored to your home.",
    },
    {
      question: "Do I have to supply cleaning products or equipment?",
      answer:
        "No — our team brings everything needed, including eco-friendly options on request.",
    },
    {
      question: "Are the cleaners trained and insured?",
      answer:
        "Yes. Every technician is background-checked, trained, and covered before their first visit.",
    },
  ];

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }} />
      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <h1 className="max-w-3xl font-display text-5xl leading-[0.95] text-balance text-ink sm:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-pretty text-ink/70">{intro}</p>
        <div className="mt-6">
          <QuoteButton />
        </div>
      </section>

      {service.highlights && service.highlights.length > 0 && (
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
            <h2 className="font-display text-3xl text-balance text-ink sm:text-4xl">
              What&rsquo;s Included
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl bg-cloud p-4 ring-1 ring-slate/10 transition-shadow hover:ring-rinse/30 hover:shadow-lg"
                >
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-rinse" />
                  <span className="text-sm text-ink/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {otherServices.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <h2 className="font-display text-3xl text-balance text-ink sm:text-4xl">
            More Ways We Help in {city.name}
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                href={`/cleaning-services/${city.slug}/${s.slug}`}
                className="rounded-full border border-slate/25 bg-white px-4 py-2 text-sm font-medium text-ink/80 transition-colors hover:border-rinse hover:text-rinse focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rinse"
              >
                {s.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 py-16 lg:py-20">
          <h2 className="text-center font-display text-3xl text-balance text-ink sm:text-4xl">
            Trusted in {city.name} and Northeast Oklahoma
          </h2>
          <div className="mt-8">
            <TrustBar />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16 lg:py-20">
        <h2 className="font-display text-3xl text-balance text-ink sm:text-4xl">
          Questions about {service.name.toLowerCase()}?
        </h2>
        <div className="mt-6">
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 text-center">
        <h2 className="font-display text-3xl text-balance text-ink sm:text-4xl">
          Serving more of Northeast Oklahoma
        </h2>
        <div className="mt-7">
          <ServiceAreaChips cities={allCities} activeSlug={city.slug} />
        </div>
      </section>
    </div>
  );
}