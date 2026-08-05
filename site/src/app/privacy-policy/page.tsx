import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  alternates: { canonical: siteUrl("/privacy-policy") },
  title: "Privacy Policy | Simply Maid Cleaning Services",
  description: "How Simply Maid LLC collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
      <h1 className="font-display text-4xl text-ink">Privacy Policy</h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-ink/60">
        This Privacy Policy applies to simplymaid.co and Simply Maid LLC.
        By using this website, you consent to the data practices described
        below.
      </p>

      <div className="prose-content mt-10 space-y-8 text-sm leading-6 text-ink/70 sm:text-base">
        <section>
          <h2 className="font-display text-xl text-ink">
            Information We Collect
          </h2>
          <p className="mt-3">
            To provide our cleaning services, we may collect your name,
            mailing address, email address, and phone number when you
            request a quote, book a service, or contact us. We do not
            collect personal information unless you voluntarily provide
            it.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-ink">How We Use It</h2>
          <p className="mt-3">
            We use your information to schedule and deliver the services
            you&rsquo;ve requested, communicate with you about your
            appointments, and — with your consent — share occasional
            updates or offers.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-ink">
            Sharing With Third Parties
          </h2>
          <p className="mt-3">
            We do not sell, rent, or lease your information to third
            parties. We may share data with trusted partners who help us
            operate our business (such as scheduling or payment
            processing), and they&rsquo;re required to keep it
            confidential. We may disclose information if required by law.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-ink">Cookies</h2>
          <p className="mt-3">
            Our website uses cookies to personalize your experience and
            support essential functions, analytics (Google Analytics), and
            marketing tags (Google Tag Manager). You can decline
            non-essential cookies through the consent banner or your
            browser settings.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-ink">
            Security &amp; Your Rights
          </h2>
          <p className="mt-3">
            We take reasonable measures, including SSL encryption, to
            protect your personal information. You may request that we
            delete your personal information from our records, subject to
            legal or contractual exceptions (for example, completing a
            transaction already in progress).
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-ink">
            Children&rsquo;s Privacy
          </h2>
          <p className="mt-3">
            Simply Maid does not knowingly collect personal information
            from children under thirteen.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-ink">
            Changes to This Policy
          </h2>
          <p className="mt-3">
            We may update this Privacy Policy from time to time. Continued
            use of our website after changes constitutes acceptance of the
            revised policy.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-ink">Contact Us</h2>
          <p className="mt-3">
            Questions about this policy? Email{" "}
            <a href="mailto:Sparkle@simplymaid.co" className="text-rinse">
              Sparkle@simplymaid.co
            </a>{" "}
            or call{" "}
            <a href="tel:+19187706346" className="text-rinse">
              918-770-6346
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}