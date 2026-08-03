import Image from "next/image";

const TRUST_POINTS = [
  "Trusted by Bartlesville and Metro Tulsa homeowners",
  "Known for punctual, reliable cleaning service",
  "Praised for eco-friendly, family-safe products",
  "Recognized for outstanding customer satisfaction",
];

export function TrustSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
          <Image
            src="/photos/cleaning-made-simple.webp"
            alt="The Simply Maid team celebrating by the lake"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 42vw, 90vw"
          />
        </div>

        <div>
          <p className="text-sm font-semibold tracking-wide text-rinse uppercase">
            Why Homeowners Trust Simply Maid
          </p>
          <h2 className="mt-3 font-display text-4xl text-ink">
            Best Maid Service in Bartlesville, OK since 2019 — now serving
            Tulsa too
          </h2>
          <p className="mt-4 text-ink/70">
            Improve your home&rsquo;s comfort, health, and appearance with a
            team known for consistency, reliability, and outstanding
            customer service.
          </p>

          <ul className="mt-6 space-y-3">
            {TRUST_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-fresh" />
                <span className="text-ink/80">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
