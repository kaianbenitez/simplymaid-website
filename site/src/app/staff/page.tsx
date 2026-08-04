import type { Metadata } from "next";
import Image from "next/image";
import { QuoteButton } from "@/components/quote-button";
import { urlForImage } from "@/sanity/image";
import { getStaffMembers } from "@/sanity/queries";

export const metadata: Metadata = {
  title: "Cleaning Technicians | Meet the Simply Maid Team",
  description:
    "Meet the Simply Maid team — carefully selected, fully trained, and committed to delivering the highest standard of cleaning.",
};

const AVATAR_COLORS = ["bg-rinse", "bg-fresh", "bg-sunlit"];

export default async function StaffPage() {
  const staffMembers = await getStaffMembers();

  return (
    <div>
      <section className="relative">
        <div className="relative h-64 w-full overflow-hidden sm:h-80">
          <Image
            src="/photos/cleaning-made-simple.webp"
            alt="The Simply Maid cleaning technicians"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-ink/40" />
          <h1 className="absolute inset-0 flex items-center justify-center text-center font-display text-4xl text-cloud sm:text-5xl">
            Cleaning Technicians
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16 text-center">
        <h2 className="font-display text-3xl text-ink">
          Meet the Simply Maid Team
        </h2>
        <p className="mt-4 text-ink/70">
          At Simply Maid, our team is the heart of everything we do. Each
          member is carefully selected, fully trained, and committed to
          delivering the highest standard of cleaning with care, respect,
          and attention to detail. We believe in building trust with every
          visit — and it all starts with the amazing people who make your
          home shine.
        </p>
        <div className="mt-8 flex justify-center">
          <QuoteButton />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          {staffMembers.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {staffMembers.map((member, index) => (
                <div
                  key={member._id}
                  className="rounded-2xl border border-slate/15 p-6 text-center"
                >
                  {member.photo ? (
                    <div className="relative mx-auto h-16 w-16 overflow-hidden rounded-full">
                      <Image
                        src={urlForImage(member.photo).width(128).height(128).url()}
                        alt={member.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <span
                      className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full font-display text-xl text-ink/80 ${AVATAR_COLORS[index % AVATAR_COLORS.length]}`}
                    >
                      {member.name.charAt(0)}
                    </span>
                  )}
                  <h3 className="mt-4 font-medium text-ink">{member.name}</h3>
                  <p className="mt-1 text-sm text-ink/60">{member.role}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-ink/60">
              Staff members are managed in the CMS &mdash; add team members in Sanity
              Studio to feature them here.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
