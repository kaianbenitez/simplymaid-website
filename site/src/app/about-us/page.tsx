import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";
import Image from "next/image";
import { QuoteButton } from "@/components/quote-button";
import { ServiceAreaChips } from "@/components/service-area-chips";
import { getCities } from "@/sanity/queries";

export const metadata: Metadata = {
  alternates: { canonical: siteUrl("/about-us") },
  title: "About Us | Simply Maid Trusted Cleaning Services",
  description:
    "Founded in October 2015 by Stephanie Ramsey, Simply Maid is Bartlesville and Tulsa's go-to residential and small-office cleaning service.",
};

export default async function AboutUsPage() {
  const cities = await getCities();

  return (
    <div>
      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <div className="inline-flex items-center gap-2 rounded-full bg-rinse/15 px-4 py-2 text-sm font-semibold text-ink">
          <span className="h-2 w-2 rounded-full bg-rinse" />
          Serving Bartlesville &amp; Tulsa since 2015
        </div>
        <h1 className="mt-5 max-w-3xl text-balance font-display text-5xl text-ink sm:text-6xl">
          The best cleaning service in town: <span className="text-rinse">Simply Maid</span>
        </h1>
        <p className="mt-6 max-w-2xl text-ink/70">
          Founded in October 2015, Simply Maid has proudly become
          Bartlesville and Tulsa&rsquo;s go-to cleaning service for both
          residential homes and small offices. With nearly a decade of
          experience, we&rsquo;ve built our reputation on professionalism,
          consistency, and care — earning the trust of families and
          businesses across Northeast Oklahoma.
        </p>
        <p className="mt-4 max-w-2xl text-ink/70">
          When you choose Simply Maid, you&rsquo;re not just hiring a
          cleaning company — you&rsquo;re gaining a dependable partner
          dedicated to your comfort, health, and peace of mind.
        </p>
        <div className="mt-8"><QuoteButton /></div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
          <div className="relative aspect-square overflow-hidden rounded-2xl">
            <Image src="/photos/team-hero.webp" alt="Stephanie Ramsey and the Simply Maid team" fill className="object-cover" sizes="(min-width: 1024px) 42vw, 90vw" />
          </div>
          <div>
            <p className="text-sm font-semibold text-rinse">Founded by the person who still cares most</p>
            <h2 className="mt-2 text-balance font-display text-4xl text-ink">Stephanie Ramsey</h2>
            <p className="mt-4 text-ink/70">
              Simply Maid was founded in October 2015 by Stephanie Ramsey —
              a happy wife, blessed mother, and country girl passionate
              about heightening the quality of life for busy parents.
            </p>
            <blockquote className="relative mt-7 rounded-2xl bg-sunlit/35 px-6 py-7 text-pretty text-lg leading-relaxed text-ink sm:px-8">
              <span aria-hidden="true" className="absolute -top-5 left-5 font-display text-7xl leading-none text-rinse">&ldquo;</span>
              <p className="relative pt-3 italic">I started my business to help take chores off of families&rsquo; plates, so they have more time to spend together, doing what they love in a clean and safe home. I&rsquo;ve been in the cleaning world since April 2012, and I love the before and after — sometimes the dirtier the better.</p>
            </blockquote>
          </div>
        </div>
      </section>

      {cities.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-16 text-center lg:py-20">
          <p className="font-display text-2xl text-rinse">Right at home in Northeast Oklahoma</p>
          <h2 className="mt-2 text-balance font-display text-3xl text-ink">Trusted cleaning services in Bartlesville, Tulsa, and Northeast Oklahoma</h2>
          <div className="mt-8"><ServiceAreaChips cities={cities} /></div>
        </section>
      )}
    </div>
  );
}