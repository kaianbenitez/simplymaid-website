"use client";

import { useState } from "react";
import Link from "next/link";
import { QuoteButton } from "@/components/quote-button";

export type NavigationLink = {
  href: string;
  label: string;
  external?: boolean;
};

export function MobileNav({
  links,
}: {
  links: NavigationLink[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Toggle menu"
        className="flex h-11 w-11 flex-col items-center justify-center gap-1.5"
      >
        <span
          className={`h-0.5 w-6 bg-ink transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
        />
        <span
          className={`h-0.5 w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`}
        />
        <span
          className={`h-0.5 w-6 bg-ink transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
        />
      </button>

      {open && (
        <nav className="absolute inset-x-0 top-full border-b border-slate/15 bg-cloud px-6 py-4">
          <ul className="flex flex-col gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  className="block text-base font-medium text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="tel:+19187706346"
                className="block text-base font-semibold text-rinse"
              >
                Call 918-770-6346
              </a>
            </li>
          </ul>
          <div className="mt-5">
            <QuoteButton size="md" className="w-full justify-center" onClick={() => setOpen(false)} />
          </div>
        </nav>
      )}
    </div>
  );
}