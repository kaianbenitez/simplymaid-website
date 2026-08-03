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

  console.log("Done.");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
