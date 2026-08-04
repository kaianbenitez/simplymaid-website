import type { Metadata } from "next";
import { QuoteButton } from "@/components/quote-button";
import { FaqAccordion } from "@/components/faq-accordion";
import { getFaqItems } from "@/sanity/queries";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Simply Maid Cleaning",
  description:
    "Answers to common questions about Simply Maid's cleaning services, scheduling, payment, and policies.",
};

export default async function FaqsPage() {
  const faqItems = await getFaqItems();

  return (
    <div>
      <section className="mx-auto max-w-3xl px-6 py-16 text-center lg:py-24">
        <p className="text-sm font-semibold tracking-wide text-rinse uppercase">
          Frequently Asked Questions
        </p>
        <h1 className="mt-3 font-display text-5xl text-ink">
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
    </div>
  );
}
