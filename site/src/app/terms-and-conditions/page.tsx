import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  alternates: { canonical: siteUrl("/terms-and-conditions") },
  title: "Terms and Conditions | Simply Maid Cleaning",
  description: "Terms and conditions governing Simply Maid LLC's cleaning services.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
      <h1 className="font-display text-4xl text-ink">
        Terms and Conditions
      </h1>

      <div className="mt-10 space-y-8 text-sm leading-6 text-ink/70 sm:text-base">
        <section>
          <h2 className="font-display text-xl text-ink">Introduction</h2>
          <p className="mt-3">
            These Terms and Conditions (&ldquo;Terms&rdquo;) govern the use
            of services provided by Simply Maid LLC, doing business as
            Simply Maid (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or
            &ldquo;our&rdquo;). By booking our services or using our
            website, you agree to these Terms in full.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-ink">Services</h2>
          <p className="mt-3">
            Simply Maid provides residential and small office cleaning
            services as described on our website. We reserve the right to
            modify or discontinue any service at any time without notice.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-ink">
            Appointments &amp; Access
          </h2>
          <p className="mt-3">
            By booking with Simply Maid, you agree to provide safe,
            reasonable access to your home or business at the scheduled
            time, including any necessary entry instructions. If we are
            unable to access the property as scheduled, a cancellation or
            lockout fee may apply.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-ink">
            Pricing &amp; Payment
          </h2>
          <p className="mt-3">
            All pricing is confirmed at the time of booking. Valid payment
            information is required to secure services, and payment is due
            at the time services are rendered unless otherwise agreed in
            writing. We reserve the right to adjust pricing for additional
            requests or changes in scope of work.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-ink">
            Cancellations &amp; Rescheduling
          </h2>
          <p className="mt-3">
            As a courtesy, we ask for at least 48 hours&rsquo; notice to
            cancel or reschedule an appointment. Cancellations with less
            notice, or a missed appointment due to lack of access, may
            result in a $50 cancellation fee. We waive this fee for illness.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-ink">
            Satisfaction Guarantee
          </h2>
          <p className="mt-3">
            If you&rsquo;re not happy with any part of your cleaning,
            contact us within 24 hours of service and we&rsquo;ll make it
            right with a complimentary re-clean of the missed area(s).
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-ink">
            Limitations of Liability
          </h2>
          <p className="mt-3">
            Simply Maid exercises reasonable care while cleaning your home,
            but is not liable for pre-existing damage, damage from
            improperly installed fixtures or appliances, or normal wear
            and tear. Valuable, delicate, or irreplaceable items should be
            secured before our team arrives.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-ink">
            Changes to These Terms
          </h2>
          <p className="mt-3">
            We may update these Terms at any time. Updates will be posted
            on our website, and continued use of our services constitutes
            acceptance of the revised Terms.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-ink">Contact</h2>
          <p className="mt-3">
            Simply Maid LLC — Bartlesville, Oklahoma 74003
            <br />
            Email:{" "}
            <a href="mailto:shine@simplymaid.co" className="text-rinse">
              shine@simplymaid.co
            </a>
            <br />
            Phone:{" "}
            <a href="tel:+19187706346" className="text-rinse">
              918-770-6346
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}