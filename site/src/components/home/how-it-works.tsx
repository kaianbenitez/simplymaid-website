"use client";

import { motion } from "motion/react";
import { QuoteButton } from "@/components/quote-button";

const STEPS = [
  {
    number: "1",
    title: "Tell us about your home",
    description:
      "Answer a few quick questions on the free quote form. It takes about a minute.",
    badgeClass: "bg-rinse",
  },
  {
    number: "2",
    title: "Pick a day that works",
    description:
      "We match your schedule with no long-term contract required. Reschedule or cancel anytime.",
    badgeClass: "bg-fresh",
  },
  {
    number: "3",
    title: "Relax, it's handled",
    description:
      "Background-checked pros show up on time and leave your home spotless, every visit.",
    badgeClass: "bg-sunlit",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-cloud">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-4xl text-ink sm:text-5xl">
            Here&apos;s exactly what to expect.
          </h2>
          <p className="mt-4 text-ink/70">
            From your first question to a spotless home, getting started is
            simple and on your schedule.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full font-display text-xl text-ink ${step.badgeClass}`}
              >
                {step.number}
              </div>
              <h3 className="mt-5 font-display text-2xl text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-ink/70">{step.description}</p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <QuoteButton size="lg" />
        </motion.div>
      </div>
    </section>
  );
}