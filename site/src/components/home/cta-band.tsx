"use client";

import { motion } from "motion/react";
import { QuoteButton } from "@/components/quote-button";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-fresh">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sunlit/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-rinse/40 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-4xl px-6 py-16 text-center lg:py-20"
      >
        <h2 className="font-display text-4xl text-ink sm:text-5xl">
          Cleaning made simple.
          <br />
          Results made remarkable.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-ink/70">
          Enjoy peace of mind with Bartlesville and Metro Tulsa&rsquo;s most
          trusted cleaning team — rated 5.0★ on Google.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <QuoteButton variant="onGreen" size="lg" />
          <a
            href="tel:+19187706346"
            className="text-base font-semibold text-ink underline decoration-rinse decoration-2 underline-offset-4 hover:decoration-ink"
          >
            Call 918-770-6346
          </a>
        </div>
        <p className="mt-5 text-sm font-medium text-ink/70">
          100% satisfaction guaranteed &mdash; cancel or reschedule anytime.
        </p>
      </motion.div>
    </section>
  );
}
