import type { Metadata } from "next";
import { GhlFormEmbed } from "@/components/ghl-form-embed";

export const metadata: Metadata = {
  title: "Reschedule Cleaning Services | Simply Maid",
  description:
    "Reschedule or skip a Simply Maid cleaning appointment. Review our schedule change policy before submitting a request.",
};

export default function ReschedulePage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
      <p className="text-center text-sm font-semibold tracking-wide text-rinse uppercase">
        Reschedule / Skip Form
      </p>
      <h1 className="mt-3 text-center font-display text-5xl text-ink">
        Reschedule or skip your cleaning service
      </h1>
      <p className="mt-6 text-center text-ink/70">
        Use this form to submit any scheduling changes for a one-time or
        recurring cleaning. Please submit a separate request for each date
        that needs to change. To modify your entire recurring schedule,
        contact our office directly at{" "}
        <a href="tel:+19187706346" className="text-rinse underline">
          918-770-6346
        </a>
        .
      </p>

      <div className="mt-10 space-y-8 rounded-2xl border border-slate/15 bg-white p-8">
        <div>
          <h2 className="font-display text-xl text-ink">
            Fees for Late Changes and Cancellations
          </h2>
          <p className="mt-2 text-sm text-ink/70">
            We ask for at least 24 hours&rsquo; notice for any reschedule or
            cancellation. Changes made with less notice, or a missed
            appointment due to lack of access, may incur a late
            cancellation fee to cover the cleaning technicians&rsquo; lost
            wages.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl text-ink">
            Rearranging a Recurring Cleaning
          </h2>
          <p className="mt-2 text-sm text-ink/70">
            Recurring clients are free to change the day of an upcoming
            cleaning for any day before the next scheduled cleaning, except
            for any applicable late change fees.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl text-ink">
            Skipping a Recurring Cleaning
          </h2>
          <ul className="mt-2 space-y-2 text-sm text-ink/70">
            <li>
              • If you skip a weekly cleaning, you&rsquo;ll be charged the
              bi-weekly price on your next appointment.
            </li>
            <li>
              • If you skip a bi-weekly cleaning, you&rsquo;ll be charged
              the monthly price on your next appointment.
            </li>
            <li>
              • If you skip a monthly cleaning, you&rsquo;ll be charged the
              first-time cleaning price on your next appointment.
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-slate/15 bg-white p-4">
        <GhlFormEmbed
          formId="RLdEt1bxE7I1uT48Nf7I"
          formName="Reschedule / Skip Request"
          height={900}
          mobileHeight={1100}
        />
      </div>
    </div>
  );
}
