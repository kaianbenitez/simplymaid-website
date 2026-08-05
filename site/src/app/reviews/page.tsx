import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";
import { QuoteButton } from "@/components/quote-button";
import { ServiceAreaChips } from "@/components/service-area-chips";
import { getCities, getTestimonials } from "@/sanity/queries";

export const metadata: Metadata = {
  alternates: { canonical: siteUrl("/reviews") },
  title: "Customer Reviews | Simply Maid Cleaning Services OK",
  description: "Simply Maid is rated 5.0 stars on Google by homeowners and businesses across Tulsa and Bartlesville, OK.",
};

export default async function ReviewsPage() {
  const [cities, testimonials] = await Promise.all([getCities(), getTestimonials()]);
  return (
    <div>
      <section className="mx-auto max-w-3xl px-6 py-16 text-center lg:py-24">
        <div className="inline-flex items-center gap-3 rounded-2xl bg-rinse px-5 py-3 text-left shadow-lg shadow-rinse/20"><span className="font-display text-3xl text-ink">5.0&#9733;</span><span className="text-sm leading-tight text-ink/75">Rated on Google<br />by local homeowners</span></div>
        <h1 className="mt-6 text-balance font-display text-5xl text-ink sm:text-6xl">Rated 5.0★ on Google by Tulsa &amp; Bartlesville</h1>
        <p className="mt-4 text-ink/70">Simply Maid is consistently rated five stars on Google for friendly, reliable, and professional service.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4"><QuoteButton /><a href="https://www.google.com/search?q=Simply+Maid+Tulsa+reviews" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full border border-slate/25 px-6 py-3 text-base font-semibold text-ink transition-colors hover:border-rinse hover:text-rinse">Read our Google reviews</a></div>
      </section>
      <section className="bg-white"><div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        {testimonials.length > 0 ? (<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{testimonials.map((t) => (
          <figure key={t._id} className="rounded-2xl bg-cloud/70 p-6 ring-1 ring-slate/10 transition-colors hover:bg-sunlit/20 hover:ring-sunlit/50">
            {t.rating && (<div className="inline-flex rounded-full bg-sunlit/30 px-3 py-1 text-sm tracking-wide text-ink">{"★".repeat(t.rating)}<span className="text-slate/30">{"★".repeat(5 - t.rating)}</span></div>)}
            <blockquote className="mt-4 text-pretty text-base leading-relaxed text-ink/80">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-4 text-sm font-medium text-ink">{t.authorName}{t.location && (<span className="text-ink/50"> — {t.location}</span>)}</figcaption>
          </figure>
        ))}</div>) : (<p className="text-center text-ink/60">Reviews are managed in the CMS — add customer testimonials in Sanity Studio to feature them here.</p>)}
      </div></section>
      {cities.length > 0 && (<section className="mx-auto max-w-6xl px-6 py-16 text-center lg:py-20"><h2 className="text-balance font-display text-3xl text-ink">Five-star cleaning across Northeast Oklahoma</h2><div className="mt-7"><ServiceAreaChips cities={cities} /></div></section>)}
    </div>
  );
}