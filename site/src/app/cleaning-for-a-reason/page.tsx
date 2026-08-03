import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cleaning For A Reason | Simply Maid Cares",
  description:
    "Simply Maid partners with Cleaning for a Reason to provide complimentary house cleaning to cancer patients in the Bartlesville, OK area.",
};

export default function CleaningForAReasonPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 text-center lg:py-24">
      <p className="text-sm font-semibold tracking-wide text-rinse uppercase">
        Cleaning For A Reason
      </p>
      <h1 className="mt-3 font-display text-5xl text-ink">
        Charitable giving is in our DNA
      </h1>
      <p className="mt-6 text-ink/70">
        With the help of approximately 1,100 cleaning service partners,
        Cleaning for a Reason has provided over $4.6 million in
        complimentary house cleaning services to cancer patients since
        2006. As one of those partners, Simply Maid shares similar values.
      </p>
      <p className="mt-4 text-ink/70">
        We at Simply Maid believe in helping the community as a whole, as
        well as lending a helping hand when needed. Cleaning for a Reason
        really touched our hearts. As part of our commitment to providing
        assistance to those in need in the Bartlesville, OK area, Simply
        Maid continues to work alongside Cleaning for a Reason.
      </p>
      <p className="mt-4 text-ink/70">
        Visit our partner&rsquo;s site to find out more about the
        complimentary services of Cleaning for a Reason and nominate a
        cancer patient in need.
      </p>
      <div className="mt-8">
        <a
          href="https://www.cleaningforareason.org"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-base font-semibold text-cloud transition-colors hover:bg-rinse"
        >
          Learn More &amp; Nominate
        </a>
      </div>
    </div>
  );
}
