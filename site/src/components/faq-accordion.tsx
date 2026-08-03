"use client";

import { useState } from "react";

export type FaqItem = { question: string; answer: string };

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate/15 border-t border-b border-slate/15">
      {items.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={faq.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="font-medium text-ink">{faq.question}</span>
              <span className="shrink-0 text-xl text-rinse">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && <p className="pb-5 text-sm text-ink/70">{faq.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}
