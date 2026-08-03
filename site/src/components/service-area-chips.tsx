import Link from "next/link";
import type { City } from "@/sanity/queries";

export function ServiceAreaChips({
  cities,
  activeSlug,
}: {
  cities: City[];
  activeSlug?: string;
}) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {cities.map((city) =>
        city.slug === activeSlug ? (
          <span
            key={city.slug}
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-cloud"
          >
            {city.name}
          </span>
        ) : (
          <Link
            key={city.slug}
            href={`/cleaning-services/${city.slug}`}
            className="rounded-full border border-slate/25 bg-white px-4 py-2 text-sm font-medium text-ink/80 transition-colors hover:border-rinse hover:text-rinse"
          >
            {city.name}
          </Link>
        )
      )}
    </div>
  );
}
