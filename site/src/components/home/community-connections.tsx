"use client";

import Image from "next/image";
import { motion } from "motion/react";

const PARTNERS = [
  {
    src: "/partners/bartlesville-chamber-of-commerce.png",
    alt: "Simply Maid and Bartlesville Chamber of Commerce partnership for cleaning services in Tulsa.",
    width: 300,
    height: 78,
  },
  {
    src: "/partners/collinsville-chamber-of-commerce.png",
    alt: "Simply Maid and the Collinsville Chamber of Commerce logo.",
    width: 1276,
    height: 319,
  },
];

export function CommunityConnections() {
  return (
    <section className="bg-cloud">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-6xl px-6 py-14 text-center lg:py-16"
      >
        <h2 className="font-display text-3xl text-ink sm:text-4xl">
          We&apos;re Connected to Northeast Oklahoma
        </h2>
        <p className="mt-3 text-ink/70">
          Proud members of the local business community we serve.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {PARTNERS.map((partner, index) => (
            <motion.div
              key={partner.src}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
            >
              <Image
                src={partner.src}
                alt={partner.alt}
                width={partner.width}
                height={partner.height}
                className="h-16 w-auto sm:h-20"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}