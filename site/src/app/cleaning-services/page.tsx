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
        <p className="text-sm font-semibold tracking-wide text-rinse uppercase">
          Cleaning Services
        </p>
        <h1 className="mt-3 font-display text-5xl text-ink">
          Choose your city to get started
        </h1>
        <p className="mt-4 text-ink/70">
          Simply Maid provides residential and commercial cleaning across
          Metro Tulsa and Bartlesville. Pick your city below to see local
          services, or request a free quote right away.
        </p>
        <div className="mt-6">
          <QuoteButton />
        </div>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cities.map((city) => (
          <Link
            key={city.slug}
            href={`/cleaning-services/${city.slug}`}
            className="rounded-2xl border border-slate/15 bg-white p-6 transition-colors hover:border-rinse"
          >
            <h2 className="font-display text-xl text-ink">{city.name}</h2>
            <p className="mt-2 text-sm text-ink/60">
              House &amp; office cleaning in {city.name}, {city.state}
            </p>
          </Link>
        ))}
      </div>

      {services.length > 0 && (
        <div className="mt-20">
          <h2 className="font-display text-3xl text-ink">
            What we offer, everywhere we clean
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.slug}
                className="rounded-xl border border-slate/15 bg-white p-5"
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
