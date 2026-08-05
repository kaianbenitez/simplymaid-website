import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You! | Simply Maid Cleaning Services",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <div aria-hidden="true" className="mx-auto mb-6 h-px w-12 bg-rinse" />
      <h1 className="font-display text-5xl text-ink text-balance">
        Thank you! Simply Maid will confirm your cleaning request.
      </h1>
      <p className="mt-6 text-pretty leading-7 text-ink/70">
        One of our friendly agents will be reaching out to you soon to
        confirm your request.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-1 text-sm font-semibold text-rinse hover:text-ink"
      >
        ← Back to home
      </Link>
    </div>
  );
}
