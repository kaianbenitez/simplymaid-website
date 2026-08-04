"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { FaqAccordion } from "@/components/faq-accordion";

const FAQS = [
  {
    question: "What areas do you serve in Metro Tulsa and Bartlesville?",
    answer:
      "From our Tulsa office, we serve Tulsa, Bixby, Broken Arrow, Collinsville, Glenpool, Jenks, Owasso, Skiatook, and Sperry. From our Bartlesville office, we serve Bartlesville, Avant, Barnsdall, Bowring, Copan, Delaware, Dewey, Nowata, Ochelata, Oologah, Ramona, Talala, Vera, and Wann.",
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
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center font-display text-4xl text-ink"
        >
          Got questions? We&rsquo;ve got answers.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10"
        >
          <FaqAccordion items={FAQS} />
        </motion.div>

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
