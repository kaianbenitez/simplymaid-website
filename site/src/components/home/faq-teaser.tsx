import Link from "next/link";
import { FaqAccordion } from "@/components/faq-accordion";

const FAQS = [
  {
    question: "What areas do you serve in Metro Tulsa and Bartlesville?",
    answer:
      "We serve Tulsa, Bartlesville, Owasso, Skiatook, Collinsville, Barnsdall, Copan, Dewey, Nowata, Ochelata, Oologah, and Ramona.",
  },
  {
    question: "What is included in a standard residential cleaning service?",
    answer:
      "Kitchens, bathrooms, living areas, and bedrooms are dusted, vacuumed, and mopped, with counters and high-touch surfaces wiped down. Frequency and add-ons are tailored to your home.",
  },
  {
    question: "Do you bring your own cleaning supplies and equipment?",
    answer:
      "Yes — our team brings all supplies and equipment, including eco-friendly, family-safe products on request.",
  },
  {
    question: "Are your cleaners background-checked and trained?",
    answer:
      "Yes. Every Simply Maid technician is background-checked and trained before joining a client's regular cleaning schedule.",
  },
];

export function FaqTeaser() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
        <p className="text-center text-sm font-semibold tracking-wide text-rinse uppercase">
          Common Questions
        </p>
        <h2 className="mt-3 text-center font-display text-4xl text-ink">
          Got questions? We&rsquo;ve got answers.
        </h2>

        <div className="mt-10">
          <FaqAccordion items={FAQS} />
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/faqs"
            className="text-sm font-semibold text-rinse hover:text-ink"
          >
            Explore more FAQs →
          </Link>
        </div>
      </div>
    </section>
  );
}
