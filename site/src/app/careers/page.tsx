import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: siteUrl("/careers") },
  title: "Careers at Simply Maid | Join Our Cleaning Team",
  description:
    "Flexible hours, paid training, and competitive pay — join the Simply Maid cleaning team in Tulsa or Bartlesville, OK.",
};

const BENEFITS = [
  "No working nights or weekends",
  "Training & support provided",
  "Performance bonuses",
  "Holidays off",
  "Competitive pay",
  "Full-time and part-time positions",
  "A job that helps you grow",
];

export default function CareersPage() {
  return (
    <div>
      <section className="mx-auto max-w-3xl px-6 py-16 text-center lg:py-24">
        <h1 className="text-balance font-display text-5xl text-ink">
          Flexible hours &amp; competitive pay
        </h1>
        <p className="mt-4 text-ink/70">
          Interested in working at a fun workplace with flexible schedules
          and competitive pay? With Simply Maid, you&rsquo;ll become part of
          a close-knit team that works together to provide the best
          cleaning solutions and customer service. We offer paid training,
          an excellent work-life balance, and opportunities for
          advancement — from cleaner to team captain, trainer, quality
          assurance supervisor, or manager.
        </p>
        <div className="mt-8">
          <a
            href="https://go.simplymaid.co/Application"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-rinse px-6 py-3 text-base font-semibold text-ink shadow-lg shadow-rinse/30 transition duration-200 hover:-translate-y-0.5 hover:bg-fresh hover:shadow-fresh/40"
          >
            Join Today
          </a>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:py-20">
          <h2 className="text-balance text-center font-display text-3xl text-ink">
            Benefits of Working for Simply Maid
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {BENEFITS.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-3 rounded-xl border border-slate/15 bg-cloud/45 p-4"
              >
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-fresh text-sm font-bold text-ink"
                >
                  {"\u2713"}
                </span>
                <span className="text-sm font-medium text-ink/80">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16 text-center lg:py-20">
        <h2 className="text-balance font-display text-3xl text-ink">Meet Some of the Team</h2>
        <p className="mt-4 text-ink/70">
          Get to know the people you&rsquo;d be working alongside.
        </p>
        <Link
          href="/staff"
          className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-rinse hover:text-ink"
        >
          Meet the team →
        </Link>
      </section>
    </div>
  );
}