"use client";

import Image from "next/image";
import { motion } from "motion/react";

const HUBS = [
  {
    city: "Tulsa Metro",
    areas: [
      "Tulsa",
      "Bixby",
      "Broken Arrow",
      "Collinsville",
      "Glenpool",
      "Jenks",
      "Owasso",
      "Skiatook",
      "Sperry",
    ],
  },
  {
    city: "Bartlesville Area",
    areas: [
      "Bartlesville",
      "Avant",
      "Barnsdall",
      "Bowring",
      "Copan",
      "Delaware",
      "Dewey",
      "Nowata",
      "Ochelata",
      "Oologah",
      "Ramona",
      "Talala",
      "Vera",
      "Wann",
    ],
  },
];

export function ServiceAreas() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
            <Image
              src="/photos/about-us-team.webp"
              alt="The Simply Maid team, locally owned and operated in Oklahoma"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 42vw, 90vw"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="order-1 lg:order-2"
        >
          <h2 className="font-display text-4xl text-ink">
            Proudly serving Metro Tulsa &amp; Bartlesville
          </h2>
          <p className="mt-4 text-ink/70">
            Locally owned and operated across two Oklahoma hubs, from big-city
            neighborhoods to the small towns around them.
          </p>

          <div className="mt-8 space-y-6">
            {HUBS.map((hub, hubIndex) => (
              <div key={hub.city}>
                <p className="text-sm font-semibold text-rinse">{hub.city}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {hub.areas.map((area, index) => (
                    <motion.span
                      key={area}
                      initial={{ opacity: 0, y: 6 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{
                        duration: 0.3,
                        delay: 0.15 + hubIndex * 0.15 + index * 0.04,
                      }}
                      className="rounded-full border border-slate/25 bg-cloud px-4 py-1.5 text-sm font-medium text-ink/80"
                    >
                      {area}
                    </motion.span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
