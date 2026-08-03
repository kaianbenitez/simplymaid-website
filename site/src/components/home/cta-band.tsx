import { QuoteButton } from "@/components/quote-button";

export function CtaBand() {
  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-4xl px-6 py-16 text-center lg:py-20">
        <h2 className="font-display text-4xl text-cloud sm:text-5xl">
          Cleaning made simple.
          <br />
          Results made remarkable.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-cloud/70">
          Enjoy peace of mind with Bartlesville and Metro Tulsa&rsquo;s most
          trusted cleaning team — rated 5.0★ on Google.
        </p>
        <div className="mt-8 flex justify-center">
          <QuoteButton variant="light" />
        </div>
      </div>
    </section>
  );
}
