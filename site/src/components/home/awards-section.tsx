"use client";

import Image from "next/image";
import { motion } from "motion/react";

const AWARDS = [
  { src: "/awards/2025-community-choice.png", alt: "Simply Maid — 2025 Community's Choice Award, Best Cleaning Service Company, Bartlesville" },
  { src: "/awards/2024-community-choice.png", alt: "Simply Maid — 2024 Community's Choice Award, Best Cleaning Service Company, Bartlesville" },
  { src: "/awards/2023-community-choice.png", alt: "Simply Maid — 2023 Community's Choice Award, Best Cleaning Service Company, Bartlesville" },
  { src: "/awards/2022-community-choice.png", alt: "Simply Maid — 2022 Community's Choice Award, Best Cleaning Service Company, Bartlesville" },
  { src: "/awards/2021-best-of-the-best.png", alt: "Simply Maid — 2021 Best of the Best Award, Examiner-Enterprise, Bartlesville" },
  { src: "/awards/2020-best-of-the-best.png", alt: "Simply Maid — 2020 Best of the Best Award, Examiner-Enterprise, Bartlesville" },
  { src: "/awards/2019-best-of-the-best.png", alt: "Simply Maid — 2019 Best of the Best Award, Examiner-Enterprise, Bartlesville" },
];

export function AwardsSection() {
  const track = [...AWARDS, ...AWARDS];

  return (
    <section className="overflow-hidden bg-cloud py-16 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-6xl px-6 text-center"
      >
        <h2 className="font-display text-4xl text-ink sm:text-5xl">
          Award-Winning Service, Year After Year
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-ink/70">
          Recognized by the Examiner-Enterprise&apos;s Community&apos;s Choice
          Awards as Bartlesville&apos;s top cleaning service, seven years running.
        </p>
      </motion.div>

      <div className="mt-10 flex flex-nowrap gap-8 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] sm:mt-12">
        <div className="animate-marquee flex flex-nowrap items-center gap-8 motion-reduce:animate-none">
          {track.map((award, index) => (
            <Image
              key={`${award.src}-${index}`}
              src={award.src}
              alt={award.alt}
              width={1200}
              height={1650}
              className="h-64 w-auto shrink-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
