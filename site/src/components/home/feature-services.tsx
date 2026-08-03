import Link from "next/link";

const SERVICES = [
  {
    accent: "bg-rinse",
    title: "Residential Cleaning",
    description:
      "You'll feel so relieved when you come home to a clean home. Every visit leaves your space lightly scented, refreshed, and scrubbed — done for you.",
  },
  {
    accent: "bg-fresh",
    title: "Move-In / Move-Out Cleaning",
    description:
      "Perfect for transitions. We deep clean every room, appliance, and surface so the place looks spotless — whether you're settling in or moving out.",
  },
  {
    accent: "bg-sunlit",
    title: "Weekly & Bi-Weekly Cleaning",
    description:
      "A reliable, consistent schedule tailored to busy households. Enjoy a sparkling clean home every week without lifting a finger.",
  },
];

export function FeatureServices() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold tracking-wide text-rinse uppercase">
          Our Feature Services
        </p>
        <h2 className="mt-3 font-display text-4xl text-ink">
          Our most trusted cleaning services for your home
        </h2>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <div
            key={service.title}
            className="rounded-2xl border border-slate/15 bg-white p-6"
          >
            <span className={`block h-1.5 w-10 rounded-full ${service.accent}`} />
            <h3 className="mt-5 font-display text-xl text-ink">
              {service.title}
            </h3>
            <p className="mt-3 text-sm text-ink/70">{service.description}</p>
            <Link
              href="/cleaning-services"
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-rinse hover:text-ink"
            >
              Explore more →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
