import type { Metadata } from "next";
import { QuoteButton } from "@/components/quote-button";
import { ServiceAreaChips } from "@/components/service-area-chips";
import { getCities } from "@/sanity/queries";
import { client } from "@/sanity/client";

export const metadata: Metadata = {
  title: "Customer Reviews | Simply Maid Cleaning Services OK",
  description:
    "Simply Maid is rated 5.0 stars on Google by homeowners and businesses across Tulsa and Bartlesville, OK.",
};

type Testimonial = {
  _id: string;
  authorName: string;
  location?: string;
  rating?: number;
  quote: string;
  source?: string;
};

async function getTestimonials(): Promise<Testimonial[]> {
  return client.fetch(
    `*[_type == "testimonial"] | order(_createdAt desc){ _id, authorName, location, rating, quote, source }`
  );
}

export default async function ReviewsPage() {
  const [cities, testimonials] = await Promise.all([
    getCities(),
    getTestimonials(),
  ]);

  return (
    <div>
      <section className="mx-auto max-w-3xl px-6 py-16 text-center lg:py-24">
        <p className="text-sm font-semibold tracking-wide text-rinse uppercase">
          Customer Reviews
        </p>
        <h1 className="mt-3 font-display text-5xl text-ink">
          Rated 5.0★ on Google by Tulsa &amp; Bartlesville
        </h1>
        <p className="mt-4 text-ink/70">
          Simply Maid is consistently rated five stars on Google for
          friendly, reliable, and professional service.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <QuoteButton />
          <a
            href="https://www.google.com/search?q=Simply+Maid+Tulsa+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-slate/25 px-6 py-3 text-base font-semibold text-ink hover:border-rinse hover:text-rinse"
          >
            Read our Google reviews
          </a>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          {testimonials.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <figure
                  key={t._id}
                  className="rounded-2xl border border-slate/15 p-6"
                >
                  {t.rating && (
                    <div className="text-sunlit">
                      {"★".repeat(t.rating)}
                      <span className="text-slate/30">
                        {"★".repeat(5 - t.rating)}
                      </span>
                    </div>
                  )}
                  <blockquote className="mt-3 text-sm text-ink/80">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 text-sm font-medium text-ink">
                    {t.authorName}
                    {t.location && (
                      <span className="text-ink/50"> — {t.location}</span>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <p className="text-center text-ink/60">
              Reviews are managed in the CMS — add customer testimonials in
              Sanity Studio to feature them here.
            </p>
          )}
        </div>
      </section>

      {cities.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-16 text-center lg:py-20">
          <p className="text-sm font-semibold tracking-wide text-rinse uppercase">
            Service Areas We Cover
          </p>
          <div className="mt-8">
            <ServiceAreaChips cities={cities} />
          </div>
        </section>
      )}
    </div>
  );
}
