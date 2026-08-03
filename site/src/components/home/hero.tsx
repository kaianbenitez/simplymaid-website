import Image from "next/image";
import { QuoteButton } from "@/components/quote-button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="text-sm font-semibold tracking-wide text-rinse uppercase">
            Tulsa &amp; Bartlesville&rsquo;s Trusted Cleaning Team
          </p>
          <h1 className="mt-4 font-display text-5xl leading-[1.05] text-ink sm:text-6xl">
            Come home to clean, every time.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-ink/70">
            Simply Maid was founded in October 2015 by Stephanie Ramsey — a
            wife, mother, and country girl on a mission to make life easier
            for busy families. We handle the chores so you can spend more
            time with the people you love.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <QuoteButton />
            <a
              href="tel:+19187706346"
              className="text-base font-semibold text-ink underline decoration-fresh decoration-2 underline-offset-4 hover:text-rinse"
            >
              Call 918-770-6346
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-slate/20 pt-6 text-sm">
            <div>
              <dt className="sr-only">Google rating</dt>
              <dd className="font-display text-2xl text-ink">5.0★</dd>
              <dd className="text-slate">Rated on Google</dd>
            </div>
            <div>
              <dt className="sr-only">Founded</dt>
              <dd className="font-display text-2xl text-ink">2015</dd>
              <dd className="text-slate">Founded &amp; local</dd>
            </div>
            <div>
              <dt className="sr-only">Team screening</dt>
              <dd className="font-display text-2xl text-ink">100%</dd>
              <dd className="text-slate">Background-checked</dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div
            className="relative aspect-4/3 overflow-hidden rounded-[2rem]"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 92%, 0% 100%)" }}
          >
            <Image
              src="/photos/team-hero.webp"
              alt="The Simply Maid cleaning team"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 42vw, 90vw"
            />
          </div>
          <div
            className="absolute inset-x-0 bottom-0 h-3 rounded-b-[2rem]"
            style={{
              background:
                "linear-gradient(90deg, var(--color-rinse), var(--color-fresh), var(--color-sunlit))",
            }}
          />
          <span className="absolute -top-4 -left-4 h-8 w-8 rounded-full bg-sunlit/80 blur-[1px]" />
          <span className="absolute top-16 -right-3 h-4 w-4 rounded-full bg-fresh/80" />
        </div>
      </div>
    </section>
  );
}
