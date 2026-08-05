import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";
import { getCities, getPosts, getServices } from "@/sanity/queries";

const staticPaths = [
  "/",
  "/about-us",
  "/careers",
  "/faqs",
  "/staff",
  "/reviews",
  "/cleaning-for-a-reason",
  "/detailed-quote",
  "/reschedule",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cities, services, posts] = await Promise.all([
    getCities(),
    getServices(),
    getPosts(),
  ]);

  return [
    ...staticPaths.map((path) => ({ url: siteUrl(path) })),
    ...cities.map((city) => ({ url: siteUrl(`/cleaning-services/${city.slug}`) })),
    ...cities.flatMap((city) =>
      services.map((service) => ({
        url: siteUrl(`/cleaning-services/${city.slug}/${service.slug}`),
      }))
    ),
    ...posts.map((post) => ({
      url: siteUrl(`/blog/${post.slug}`),
      lastModified: post.publishedAt,
    })),
  ];
}

