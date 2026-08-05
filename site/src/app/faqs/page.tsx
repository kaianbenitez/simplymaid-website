import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";
import { QuoteButton } from "@/components/quote-button";
import { FaqAccordion } from "@/components/faq-accordion";
import { getFaqItems } from "@/sanity/queries";

export const metadata: Metadata = {
  alternates: { canonical: siteUrl("/faqs") },
  title: "Frequently Asked Questions | Simply Maid Cleaning",
  description:
    "Answers to common questions about Simply Maid's cleaning services, scheduling, payment, and policies.",
};

export default async function FaqsPage() {
  const faqItems = await getFaqItems();
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <section className="mx-auto max-w-3xl px-6 py-16 text-center lg:py-24">
        <h1 className="text-balance font-display text-5xl text-ink">
          Got questions? We&rsquo;ve got answers.
        </h1>
        <p className="mt-4 text-ink/70">
          Whether you&rsquo;re curious about our cleaning services,
          scheduling process, or what to expect during your appointment,
          you&rsquo;ll find the answers here. Don&rsquo;t see your
          question? Reach out — we&rsquo;re always happy to help.
        </p>
        <div className="mt-8 flex justify-center">
          <QuoteButton />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 py-16 lg:py-20">
          {faqItems.length > 0 ? (
            <FaqAccordion items={faqItems.map(({ question, answer }) => ({ question, answer }))} />
          ) : (
            <p className="text-center text-ink/60">
              FAQs are managed in the CMS &mdash; add FAQ items in Sanity Studio to
              feature them here.
            </p>
          )}
        </div>
      </section>

      <section className="bg-deep">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center lg:py-20">
          <h2 className="text-balance font-display text-4xl text-white sm:text-5xl">
            Ready for a cleaner home?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-white/75">
            Get a free quote for the cleaning support that fits your schedule.
          </p>
          <div className="mt-8">
            <QuoteButton size="lg" />
          </div>
          <p className="mt-5 text-sm font-medium text-white/70">
            100% satisfaction guaranteed &mdash; cancel or reschedule anytime.
          </p>
        </div>
      </section>
    </div>
  );
}