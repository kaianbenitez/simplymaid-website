import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";
import Image from "next/image";

export const metadata: Metadata = {
  alternates: { canonical: siteUrl("/cleaning-for-a-reason") },
  title: "Cleaning For A Reason | Simply Maid Cares",
  description: "Simply Maid partners with Cleaning for a Reason to provide complimentary house cleaning to cancer patients in the Bartlesville, OK area.",
};

export default function CleaningForAReasonPage() {
  return (
    <div>
      <section className="bg-fresh/25"><div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div><div className="inline-flex items-center gap-2 rounded-full bg-white/75 px-4 py-2 text-sm font-semibold text-ink"><span className="h-2 w-2 rounded-full bg-fresh" />A partnership rooted in care</div><h1 className="mt-5 text-balance font-display text-5xl text-ink sm:text-6xl">Charitable giving is <span className="text-rinse">in our DNA</span></h1><p className="mt-6 max-w-xl text-pretty text-ink/75">With the help of approximately 1,100 cleaning service partners, Cleaning for a Reason has provided over $4.6 million in complimentary house cleaning services to cancer patients since 2006. As one of those partners, Simply Maid shares similar values.</p></div>
        <div className="relative aspect-4/3 overflow-hidden rounded-2xl"><Image src="/photos/team-high-five.webp" alt="Simply Maid cleaning technicians celebrating together" fill className="object-cover" sizes="(min-width: 1024px) 42vw, 90vw" /></div>
      </div></section>
      <section className="mx-auto max-w-3xl px-6 py-16 text-center lg:py-20"><p className="text-pretty text-ink/70">We at Simply Maid believe in helping the community as a whole, as well as lending a helping hand when needed. Cleaning for a Reason really touched our hearts. As part of our commitment to providing assistance to those in need in the Bartlesville, OK area, Simply Maid continues to work alongside Cleaning for a Reason.</p><p className="mt-4 text-pretty text-ink/70">Visit our partner&rsquo;s site to find out more about the complimentary services of Cleaning for a Reason and nominate a cancer patient in need.</p><div className="mt-8"><a href="https://www.cleaningforareason.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-rinse px-6 py-3 text-base font-semibold text-ink shadow-lg shadow-rinse/25 transition duration-200 hover:-translate-y-0.5 hover:bg-fresh hover:shadow-fresh/35">Learn More &amp; Nominate</a></div></section>
    </div>
  );
}