"use client";

import Image from "next/image";
import { motion } from "motion/react";

const TRUST_POINTS = [
  "Trusted by Bartlesville and Metro Tulsa homeowners",
  "Known for punctual, reliable cleaning service",
  "Praised for eco-friendly, family-safe products",
  "Recognized for outstanding customer satisfaction",
];

export function TrustSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
            <Image
              src="/photos/cleaning-made-simple.webp"
              alt="The Simply Maid team celebrating by the lake"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 42vw, 90vw"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 flex items-center gap-3 rounded-2xl bg-rinse px-5 py-4 shadow-xl shadow-ink/20 sm:-right-10">
            <span className="font-display text-3xl text-ink">5.0★</span>
            <span className="text-sm leading-tight text-ink/70">
              Rated on Google
              <br />
              by local homeowners
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h2 className="font-display text-4xl text-ink">
            Best maid service in Bartlesville, OK since 2015 —{" "}
            <span className="text-rinse">now serving Tulsa too</span>
          </h2>
          <p className="mt-4 text-ink/70">
            Improve your home&rsquo;s comfort, health, and appearance with a
            team known for consistency, reliability, and outstanding
            customer service.
          </p>

          <ul className="mt-6 space-y-3">
            {TRUST_POINTS.map((point, index) => (
              <motion.li
                key={point}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.08 }}
                className="flex items-start gap-3"
              >
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-fresh" />
                <span className="text-ink/80">{point}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
