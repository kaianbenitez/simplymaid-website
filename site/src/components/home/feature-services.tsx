"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const SERVICES = [
  {
    title: "Residential Cleaning",
    badge: "Most requested",
    description:
      "You'll feel so relieved when you come home to a clean home. Every visit leaves your space lightly scented, refreshed, and scrubbed — done for you.",
    photo: "/photos/residential-cleaning.webp",
    alt: "A Simply Maid technician detail-cleaning an oven in a Tulsa home",
  },
  {
    title: "Weekly & Bi-Weekly Cleaning",
    description:
      "A reliable, consistent schedule tailored to busy households. Enjoy a sparkling clean home every week without lifting a finger.",
    photo: "/photos/team-high-five.webp",
    alt: "Two Simply Maid technicians celebrating after a Bartlesville cleaning job",
  },
  {
    title: "Move-In / Move-Out Cleaning",
    description:
      "Perfect for transitions. We deep clean every room, appliance, and surface so the place looks spotless — whether you're settling in or moving out.",
    photo: "/photos/move-in-out-detail.webp",
    alt: "A Simply Maid technician detail-cleaning cabinetry during a move-out clean",
  },
];

export function FeatureServices() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
      <div className="max-w-2xl">
        <h2 className="font-display text-4xl text-ink sm:text-5xl">
          Our most trusted cleaning services for your home
        </h2>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="group overflow-hidden rounded-2xl bg-white ring-1 ring-slate/10 transition-shadow hover:ring-rinse/30 hover:shadow-lg lg:col-span-2"
        >
          <div className="grid h-full sm:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto">
              <Image
                src={SERVICES[0].photo}
                alt={SERVICES[0].alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(min-width: 1024px) 40vw, 90vw"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <span className="inline-flex w-fit items-center rounded-full bg-fresh/20 px-3 py-1 text-xs font-semibold text-ink">
                {SERVICES[0].badge}
              </span>
              <h3 className="mt-4 font-display text-2xl text-ink">
                {SERVICES[0].title}
              </h3>
              <p className="mt-3 text-sm text-ink/70">
                {SERVICES[0].description}
              </p>
              <Link
                href="/cleaning-services"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-rinse group-hover:text-ink"
              >
                Explore more →
              </Link>
            </div>
          </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="group overflow-hidden rounded-2xl bg-white ring-1 ring-slate/10 transition-shadow hover:ring-rinse/30 hover:shadow-lg"
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={SERVICES[1].photo}
              alt={SERVICES[1].alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(min-width: 1024px) 20vw, 90vw"
            />
          </div>
          <div className="p-6">
            <h3 className="font-display text-xl text-ink">
              {SERVICES[1].title}
            </h3>
            <p className="mt-3 text-sm text-ink/70">
              {SERVICES[1].description}
            </p>
            <Link
              href="/cleaning-services"
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-rinse group-hover:text-ink"
            >
              Explore more →
            </Link>
          </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="group overflow-hidden rounded-2xl bg-white ring-1 ring-slate/10 transition-shadow hover:ring-rinse/30 hover:shadow-lg lg:col-span-3"
        >
          <div className="grid sm:grid-cols-[1fr_1.2fr] sm:grid-flow-col-dense">
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <h3 className="font-display text-2xl text-ink">
                {SERVICES[2].title}
              </h3>
              <p className="mt-3 max-w-md text-sm text-ink/70">
                {SERVICES[2].description}
              </p>
              <Link
                href="/cleaning-services"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-rinse group-hover:text-ink"
              >
                Explore more →
              </Link>
            </div>
            <div className="relative aspect-[16/9] overflow-hidden sm:aspect-auto sm:min-h-64">
              <Image
                src={SERVICES[2].photo}
                alt={SERVICES[2].alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(min-width: 1024px) 45vw, 90vw"
              />
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
