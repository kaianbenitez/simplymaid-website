import type { Metadata } from "next";
import { QuoteButton } from "@/components/quote-button";
import { FaqAccordion } from "@/components/faq-accordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Simply Maid Cleaning",
  description:
    "Answers to common questions about Simply Maid's cleaning services, scheduling, payment, and policies.",
};

// NOTE: original answer copy on these accordion items wasn't publicly visible
// (collapsed on the live site) — these are best-effort drafts grounded in
// other real pages (Reschedule, Terms & Conditions). Review before launch.
const FAQS = [
  {
    question: "Do you give a military, police, or fire department discount?",
    answer:
      "Yes — let us know your affiliation when requesting a quote and we'll apply the applicable discount.",
  },
  {
    question: "What days of the year is Simply Maid closed?",
    answer:
      "We're closed Saturdays and Sundays, plus major holidays. Reach out and we'll help schedule around any closures.",
  },
  {
    question: "Do I have to be home?",
    answer:
      "Not necessarily — many clients provide secure entry instructions. Just let us know what works best for your home and schedule.",
  },
  {
    question: "What form of payment does Simply Maid accept?",
    answer: "We accept major credit and debit cards.",
  },
  {
    question: "Do I have to provide any supplies for Simply Maid to clean?",
    answer:
      "No — our team brings all supplies and equipment, including eco-friendly, family-safe products on request.",
  },
  {
    question: "Do I have to sign a contract?",
    answer:
      "No long-term contract is required for recurring service. You can adjust or cancel in line with our cancellation policy.",
  },
  {
    question: "What is the cancellation policy?",
    answer:
      "We ask for at least 24 hours' notice to cancel or reschedule. Late cancellations or missed access may incur a fee — see our Terms & Conditions for details, or call 918-770-6346 with any questions.",
  },
];

export default function FaqsPage() {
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
          <FaqAccordion items={FAQS} />
        </div>
      </section>
    </div>
  );
}
