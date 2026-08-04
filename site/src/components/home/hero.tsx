"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { QuoteButton } from "@/components/quote-button";
import { AnimatedStat } from "@/components/home/animated-stat";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();

  const rise = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: EASE },
        };

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-fresh/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute top-40 -left-24 h-72 w-72 rounded-full bg-rinse/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <motion.span
            {...rise(0)}
            className="inline-flex items-center gap-2 rounded-full bg-rinse px-4 py-1.5 text-sm font-semibold text-ink"
          >
            <span className="h-2 w-2 rounded-full bg-white" />
            Serving Tulsa &amp; Bartlesville, OK
          </motion.span>

          <motion.h1
            {...rise(0.08)}
            className="mt-5 text-balance font-display text-5xl leading-[1.03] text-ink sm:text-6xl lg:text-[4.5rem]"
          >
            Come home to clean, every time.
          </motion.h1>

          <motion.p
            {...rise(0.16)}
            className="mt-6 max-w-lg text-lg text-ink/70"
          >
            Simply Maid was founded in October 2015 by Stephanie Ramsey — a
            wife, mother, and country girl on a mission to make life easier
            for busy families. We handle the chores so you can spend more
            time with the people you love.
          </motion.p>

          <motion.div
            {...rise(0.24)}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <QuoteButton />
            <a
              href="tel:+19187706346"
              className="text-base font-semibold text-ink underline decoration-fresh decoration-2 underline-offset-4 hover:text-rinse"
            >
              Call 918-770-6346
            </a>
          </motion.div>

          <motion.dl
            {...rise(0.32)}
            className="mt-10 grid grid-cols-3 gap-6 border-t border-slate/20 pt-6 text-sm"
          >
            <AnimatedStat value={5} decimals={1} suffix="★" label="Rated on Google" />
            <AnimatedStat value={2015} label="Founded & local" />
            <AnimatedStat value={100} suffix="%" label="Background-checked" />
          </motion.dl>
        </div>

        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative"
        >
          <div
            className="relative aspect-4/3 overflow-hidden rounded-[2rem]"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 92%, 0% 100%)" }}
          >
            <Image
              src="/photos/team-hero.webp"
              alt="The Simply Maid cleaning team"
              fill
              preload
              className="object-cover"
              sizes="(min-width: 1024px) 42vw, 90vw"
            />
          </div>
          <div
            className="absolute inset-x-0 bottom-0 h-3 rounded-b-[2rem]"
            style={{
              background:
                "linear-gradient(90deg, var(--color-rinse), var(--color-fresh), var(--color-sunlit))",
            }}
          />

          <motion.div
            {...rise(0.4)}
            className="absolute -bottom-8 -left-6 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-xl shadow-ink/15 sm:-left-10"
          >
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-cloud">
              <Image
                src="/photos/founder-stephanie.webp"
                alt="Stephanie Ramsey, founder of Simply Maid"
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
            <div className="text-sm">
              <p className="font-semibold text-ink">Stephanie Ramsey</p>
              <p className="text-slate">Founder, Simply Maid</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
