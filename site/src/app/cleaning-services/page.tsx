import type { Metadata } from "next";
import Link from "next/link";
import { QuoteButton } from "@/components/quote-button";
import { getCities, getServices } from "@/sanity/queries";

export const metadata: Metadata = {
  title: "Cleaning Services in Tulsa & Bartlesville, OK | Simply Maid",
  description:
    "Residential and commercial cleaning across Metro Tulsa and Bartlesville, OK. Choose your city to see local services, pricing, and scheduling.",
};

export default async function CleaningServicesPage() {
  const [cities, services] = await Promise.all([getCities(), getServices()]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
      <div className="max-w-2xl">
        <h1 className="font-display text-5xl leading-[0.95] text-balance text-ink sm:text-6xl">
          Choose your city to get started
        </h1>
        <p className="mt-5 text-pretty text-ink/70">
          Simply Maid provides residential and commercial cleaning across
          Metro Tulsa and Bartlesville. Pick your city below to see local
          services, or request a free quote right away.
        </p>
        <div className="mt-6">
          <QuoteButton />
        </div>
      </div>

      <section className="mt-14">
        <h2 className="font-display text-3xl text-balance text-ink sm:text-4xl">
          Find Simply Maid near you
        </h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => (
          <Link
            key={city.slug}
            href={`/cleaning-services/${city.slug}`}
            className="group rounded-2xl bg-white p-6 ring-1 ring-slate/10 transition-shadow hover:ring-rinse/30 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-rinse focus-visible:ring-offset-2"
          >
            <h3 className="font-display text-xl text-ink">{city.name}</h3>
            <p className="mt-2 text-sm text-ink/60">
              House &amp; office cleaning in {city.name}, {city.state}
            </p>
            <span className="mt-4 inline-flex text-sm font-semibold text-rinse transition-colors group-hover:text-ink">
              View local services &rarr;
            </span>
          </Link>
          ))}
        </div>
      </section>

      {services.length > 0 && (
        <div className="mt-20">
          <h2 className="font-display text-3xl text-balance text-ink sm:text-4xl">
            What we offer, everywhere we clean
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.slug}
                className="rounded-2xl bg-white p-5 ring-1 ring-slate/10 transition-shadow hover:ring-rinse/30 hover:shadow-lg"
              >
                <h3 className="font-medium text-ink">{service.name}</h3>
                {service.description && (
                  <p className="mt-2 text-sm text-ink/60">
                    {service.description}
                  </p>
                )}
              </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
