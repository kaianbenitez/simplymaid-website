// One-time content seed: 12 cities + service types, from real site content
// captured off simplymaid.co. Run with: node seed.mjs
// Requires SANITY_STUDIO_PROJECT_ID, SANITY_STUDIO_DATASET, and
// SANITY_WRITE_TOKEN (an Editor-permission API token) in studio/.env
import { createClient } from "@sanity/client";
import "dotenv/config";

const token = process.env.SANITY_WRITE_TOKEN;
if (!token) {
  console.error("Missing SANITY_WRITE_TOKEN in studio/.env");
  process.exit(1);
}

const client = createClient({
  projectId: process.env.SANITY_STUDIO_PROJECT_ID,
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  apiVersion: "2025-01-01",
  token,
  useCdn: false,
});

const CITIES = [
  { name: "Tulsa", slug: "tulsa-ok", state: "OK" },
  { name: "Bartlesville", slug: "bartlesville-ok", state: "OK" },
  { name: "Owasso", slug: "owasso-ok", state: "OK" },
  { name: "Skiatook", slug: "skiatook-ok", state: "OK" },
  { name: "Collinsville", slug: "collinsville-ok", state: "OK" },
  { name: "Barnsdall", slug: "barnsdall-ok", state: "OK" },
  { name: "Copan", slug: "copan-ok", state: "OK" },
  { name: "Dewey", slug: "dewey-ok", state: "OK" },
  { name: "Nowata", slug: "nowata-ok", state: "OK" },
  { name: "Ochelata", slug: "ochelata-ok", state: "OK" },
  { name: "Oologah", slug: "oologah-ok", state: "OK" },
  { name: "Ramona", slug: "ramona-ok", state: "OK" },
];

const SERVICES = [
  {
    name: "Weekly House Cleaning",
    slug: "weekly-house-cleaning",
    description:
      "A reliable, consistent cleaning schedule tailored to busy households. Enjoy a sparkling clean home every week without lifting a finger.",
    highlights: [
      "Oven & refrigerator cleaning",
      "Window cleaning",
      "Porch & garage cleaning",
      "Steam cleaning",
      "Deep/spring cleaning add-ons",
      "Cabinet & surface wipe downs",
    ],
  },
  {
    name: "Bi-Weekly House Cleaning",
    slug: "bi-weekly-house-cleaning",
    description:
      "A full refresh every two weeks to keep buildup under control — dusting, vacuuming, and bathroom/kitchen cleaning with a focus on high-traffic zones.",
    highlights: [
      "Kitchen & bathroom deep wipe-down",
      "Floor vacuuming & mopping",
      "High-traffic zone focus",
      "Trash removal & light organizing",
    ],
  },
  {
    name: "Monthly House Cleaning",
    slug: "monthly-house-cleaning",
    description:
      "A thorough monthly clean that keeps your home comfortable between lighter upkeep — perfect for households that handle daily tidying themselves.",
    highlights: [
      "Full-home deep clean",
      "Baseboards & vents",
      "Kitchen & bathroom sanitizing",
      "Floor care throughout",
    ],
  },
  {
    name: "Move-In / Move-Out Cleaning",
    slug: "move-in-move-out-cleaning",
    description:
      "Perfect for transitions — whether you're settling in or moving out, we deep clean every room, appliance, and surface so the place looks spotless.",
    highlights: [
      "Inside cabinets, drawers & appliances",
      "Floors & baseboards scrubbed",
      "Bathrooms deep-sanitized",
      "Move-out residue removed",
    ],
  },
  {
    name: "Residential Cleaning",
    slug: "residential-cleaning",
    description:
      "You'll feel so relieved when you come home to a clean home. Each visit leaves your space lightly scented, refreshed, and scrubbed — done for you.",
    highlights: [
      "Kitchens, bathrooms & living areas",
      "Custom plan for your home's layout",
      "Weekly, bi-weekly, or monthly frequency",
      "Family- and pet-safe products",
    ],
  },
  {
    name: "Specialized Cleaning",
    slug: "specialized-cleaning",
    description:
      "Detail-focused cleaning for the jobs regular service doesn't cover — from deep seasonal refreshes to one-off requests tailored to your space.",
    highlights: [
      "Deep/spring cleaning",
      "Post-construction cleanup",
      "Appliance detailing",
      "Custom one-time requests",
    ],
  },
  {
    name: "Commercial Cleaning",
    slug: "commercial-cleaning",
    description:
      "Health, safety, and a strong first impression for your business — consistent commercial cleaning that reduces risks and keeps high-touch areas under control.",
    highlights: [
      "High-touch surface sanitizing",
      "Restroom & break room cleaning",
      "Floor care for offices & storefronts",
      "Flexible after-hours scheduling",
    ],
  },
  {
    name: "Office Cleaning",
    slug: "office-cleaning",
    description:
      "Reliable small-office cleaning so your workspace always feels client-ready — scheduling, supplies, and quality follow-ups handled locally.",
    highlights: [
      "Desks & common area wipe-down",
      "Trash removal",
      "Restroom sanitizing",
      "Consistent scheduling",
    ],
  },
  {
    name: "Film & Movie Cleaning",
    slug: "film-movie-cleaning",
    description:
      "Cleaning built around production schedules — pre-production prep, on-set support during filming, and post-wrap restoration for studios and locations.",
    highlights: [
      "Pre-production deep cleaning",
      "On-set cleaning during breaks",
      "Post-wrap restoration",
      "Flexible night & weekend scheduling",
    ],
  },
];

const FAQS = [
  {
    question: "Do you give a military, police, or fire department discount?",
    answer:
      "Yes — we're proud to offer a 5% discount to anyone who has served or is currently serving in the military, police, or fire department. Just let us know when requesting your quote.",
  },
  {
    question: "What days of the year is Simply Maid closed?",
    answer:
      "We're closed on New Year's Day, Memorial Day, the 4th of July, Thanksgiving Day, Black Friday, Christmas Eve, and Christmas Day. If your regular cleaning falls on one of these days, we'll move it so your home still gets cleaned that week.",
  },
  {
    question: "Do I have to be home?",
    answer:
      "That's up to your comfort level — plenty of clients aren't home during their cleaning. If you won't be there, just let us know how our team should get in: a lockbox key, a garage code, or a door code all work. If we're unable to access your home at the scheduled time, a lockout fee may apply.",
  },
  {
    question: "What form of payment does Simply Maid accept?",
    answer:
      "We accept check, money order, and cash, as well as all major credit cards (Visa, Mastercard, American Express, and Discover). A card must be kept on file for recurring service, and a 3.75% fee applies to card payments.",
  },
  {
    question: "Do I have to provide any supplies for Simply Maid to clean?",
    answer:
      "No — our team brings everything needed to clean your home. We do ask that you have a vacuum on hand just in case. If you'd like us to use a specific product you provide, let us know and we'll note it on your work order.",
  },
  {
    question: "Do I have to sign a contract?",
    answer:
      "No — we want you to stay with us because you're happy with the service, not because you're locked into a contract.",
  },
  {
    question: "What is the cancellation policy?",
    answer:
      "As a courtesy, we ask for at least 48 hours' notice to cancel or reschedule. This gives us time to fill your spot and make sure your cleaning tech still gets the work. Cancellations with less notice may incur a $50 fee — we waive this for illness. See our Terms & Conditions for details, or call 918-770-6346 with any questions.",
  },
];

const STAFF_MEMBERS = [
  { name: "Stephanie", role: "Chief Shine Coordinator" },
  { name: "Jason", role: "Chief Tech Support" },
  { name: "Anthony", role: "General Support" },
  { name: "DeDe E.", role: "Chaos Coordinator — Scheduler" },
  { name: "Brittney R.", role: "Shine Coordinator — Sales" },
  { name: "Kaian", role: "Flow Coordinator" },
  { name: "Anita", role: "Knowledge Navigator (Trainer)" },
  { name: "Danyell", role: "Knowledge Navigator (Trainer)" },
  { name: "Jaelie", role: "Knowledge Navigator (Trainer)" },
  { name: "Stephanie S.", role: "Knowledge Navigator (Trainer)" },
  { name: "Charity", role: "Sparkle Technician" },
  { name: "Hallie", role: "Sparkle Technician" },
  { name: "Jeanette", role: "Sparkle Technician" },
  { name: "Kelcee", role: "Sparkle Technician" },
  { name: "Kori", role: "Sparkle Technician" },
  { name: "Olivia", role: "Sparkle Technician" },
  { name: "Shannon", role: "Sparkle Technician" },
];

async function seed() {
  console.log(`Seeding ${CITIES.length} cities...`);
  for (const city of CITIES) {
    await client.createOrReplace({
      _id: `city-${city.slug}`,
      _type: "city",
      name: city.name,
      slug: { _type: "slug", current: city.slug },
      state: city.state,
    });
    console.log(`  ✓ ${city.name}`);
  }

  console.log(`Seeding ${SERVICES.length} services...`);
  for (const service of SERVICES) {
    await client.createOrReplace({
      _id: `service-${service.slug}`,
      _type: "service",
      name: service.name,
      slug: { _type: "slug", current: service.slug },
      description: service.description,
      highlights: service.highlights,
    });
    console.log(`  ✓ ${service.name}`);
  }

  console.log(`Seeding ${FAQS.length} FAQs...`);
  for (const [index, faq] of FAQS.entries()) {
    await client.createOrReplace({
      _id: `faq-${index}`,
      _type: "faqItem",
      question: faq.question,
      answer: faq.answer,
      order: index,
    });
    console.log(`  ${faq.question}`);
  }

  console.log(`Seeding ${STAFF_MEMBERS.length} staff members...`);
  for (const [index, staffMember] of STAFF_MEMBERS.entries()) {
    await client.createOrReplace({
      _id: `staff-${staffMember.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
      _type: "staffMember",
      name: staffMember.name,
      role: staffMember.role,
      order: index,
    });
    console.log(`  ${staffMember.name}`);
  }

  console.log("Done.");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
