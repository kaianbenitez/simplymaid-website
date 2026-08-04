import Image from "next/image";
import type { Testimonial } from "@/sanity/queries";

function Stars({ rating = 5 }: { rating?: number }) {
  return (
    <div className="text-sunlit" aria-hidden="true">
      {"★".repeat(rating)}
      <span className="text-ink/15">{"★".repeat(5 - rating)}</span>
    </div>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="w-80 shrink-0 rounded-2xl bg-cloud p-6 shadow-lg shadow-ink/10 sm:w-96">
      <Stars rating={testimonial.rating} />
      <blockquote className="mt-4 text-sm leading-relaxed text-ink/80">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-slate/15 pt-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rinse font-display text-sm text-white">
          {testimonial.authorName.charAt(0)}
        </span>
        <span>
          <span className="block text-sm font-semibold text-ink">
            {testimonial.authorName}
          </span>
          <span className="block text-xs text-slate">
            {testimonial.location ?? "Verified customer"}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  if (testimonials.length === 0) return null;

  const track = [...testimonials, ...testimonials];

  return (
    <section className="relative overflow-hidden bg-rinse py-16 lg:py-24">
      <Image
        src="/photos/team-circle-wide.webp"
        alt=""
        fill
        aria-hidden="true"
        className="object-cover opacity-20 mix-blend-multiply"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-rinse via-rinse/95 to-rinse" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="font-display text-4xl text-ink">5.0★</span>
            <span className="text-left text-sm text-ink/70">
              Average rating
              <br />
              across Google, Facebook &amp; Yelp
            </span>
          </div>
          <h2 className="mt-5 font-display text-4xl text-ink sm:text-5xl">
            Tulsa &amp; Bartlesville homeowners keep telling us the same
            thing
          </h2>
        </div>
      </div>

      <div className="relative mt-12 flex flex-nowrap gap-6 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee flex flex-nowrap gap-6 motion-reduce:animate-none">
          {track.map((testimonial, index) => (
            <TestimonialCard
              key={`${testimonial._id}-${index}`}
              testimonial={testimonial}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
