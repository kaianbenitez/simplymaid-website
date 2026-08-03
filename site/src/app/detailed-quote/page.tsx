import type { Metadata } from "next";
import { TrustBar } from "@/components/trust-bar";
import { ServiceAreaChips } from "@/components/service-area-chips";
import { GhlFormEmbed } from "@/components/ghl-form-embed";
import { getCities } from "@/sanity/queries";

export const metadata: Metadata = {
  title: "Get a Detailed Quote | Simply Maid Cleaning Services",
  description:
    "Request a fast, free home or office cleaning quote from Simply Maid — serving Tulsa, Bartlesville, and surrounding Northeast Oklahoma towns.",
};

export default async function DetailedQuotePage() {
  const cities = await getCities();

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
      <div>
        <p className="text-sm font-semibold tracking-wide text-rinse uppercase">
          Free Cleaning Quote
        </p>
        <h1 className="mt-3 font-display text-4xl text-ink">
          Cleaning made simple. Results made remarkable.
        </h1>
        <p className="mt-4 text-ink/70">
          Enjoy peace of mind with Bartlesville and Metro Tulsa&rsquo;s most
          trusted cleaning team — rated 5.0★ on Google.
        </p>
        <div className="mt-8">
          <TrustBar />
        </div>

        {cities.length > 0 && (
          <div className="mt-10">
            <p className="text-sm font-semibold tracking-wide text-rinse uppercase">
              Free Quotes In
            </p>
            <div className="mt-4">
              <ServiceAreaChips cities={cities} />
            </div>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-slate/15 bg-white p-4">
        <GhlFormEmbed formId="uIad9HJ6eBa6tCKBIywC" formName="Quote Request" />
      </div>
    </div>
  );
}
