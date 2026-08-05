import type { SanityImageSource } from "@sanity/image-url";
import type { PortableTextBlock } from "@portabletext/react";
import { client } from "./client";

export type City = {
  _id: string;
  name: string;
  slug: string;
  state: string;
  intro?: string;
  heroImage?: SanityImageSource;
  seoTitle?: string;
  seoDescription?: string;
};

export type Service = {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  highlights?: string[];
  icon?: string;
  seoTitleTemplate?: string;
  seoDescriptionTemplate?: string;
};

export type StaffMember = {
  _id: string;
  name: string;
  role?: string;
  photo?: SanityImageSource;
  bio?: string;
  order?: number;
};

export type FaqItem = {
  _id: string;
  question: string;
  answer: string;
  order?: number;
};

export type CityServicePage = {
  _id: string;
  city: City;
  service: Service;
  overrideTitle?: string;
  overrideIntro?: string;
  overrideBody?: PortableTextBlock[];
  seoTitle?: string;
  seoDescription?: string;
};

const CITY_PROJECTION = `{
  _id,
  name,
  "slug": slug.current,
  state,
  intro,
  heroImage,
  seoTitle,
  seoDescription
}`;

const SERVICE_PROJECTION = `{
  _id,
  name,
  "slug": slug.current,
  description,
  highlights,
  icon,
  seoTitleTemplate,
  seoDescriptionTemplate
}`;

const STAFF_MEMBER_PROJECTION = `{
  _id,
  name,
  role,
  photo,
  bio,
  order
}`;

const FAQ_ITEM_PROJECTION = `{
  _id,
  question,
  answer,
  order
}`;

export async function getCities(): Promise<City[]> {
  return client.fetch(`*[_type == "city"] | order(name asc) ${CITY_PROJECTION}`);
}

export async function getCityBySlug(slug: string): Promise<City | null> {
  return client.fetch(
    `*[_type == "city" && slug.current == $slug][0] ${CITY_PROJECTION}`,
    { slug }
  );
}

export async function getServices(): Promise<Service[]> {
  return client.fetch(
    `*[_type == "service"] | order(name asc) ${SERVICE_PROJECTION}`
  );
}

export async function getStaffMembers(): Promise<StaffMember[]> {
  return client.fetch(
    `*[_type == "staffMember"] | order(order asc) ${STAFF_MEMBER_PROJECTION}`
  );
}

export async function getFaqItems(): Promise<FaqItem[]> {
  return client.fetch(
    `*[_type == "faqItem"] | order(order asc) ${FAQ_ITEM_PROJECTION}`
  );
}

export type SiteSettings = { title?: string; logo?: SanityImageSource; phone?: string; email?: string; address?: unknown; socialLinks?: unknown; };

export async function getSiteSettings(): Promise<SiteSettings | null> { return client.fetch(`*[_type == "siteSettings"][0]{ title, logo, phone, email, address, socialLinks }`); }

export type Testimonial = {
  _id: string;
  authorName: string;
  location?: string;
  rating?: number;
  quote: string;
  source?: string;
};

export async function getTestimonials(): Promise<Testimonial[]> {
  return client.fetch(
    `*[_type == "testimonial"] | order(_createdAt desc){ _id, authorName, location, rating, quote, source }`
  );
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  return client.fetch(
    `*[_type == "service" && slug.current == $slug][0] ${SERVICE_PROJECTION}`,
    { slug }
  );
}

export type Post = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  mainImage?: SanityImageSource;
  body?: PortableTextBlock[];
  publishedAt?: string;
  seoTitle?: string;
  seoDescription?: string;
};

const POST_PROJECTION = `{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  mainImage,
  publishedAt,
  seoTitle,
  seoDescription
}`;

export async function getPosts(): Promise<Post[]> {
  return client.fetch(
    `*[_type == "post"] | order(publishedAt desc) ${POST_PROJECTION}`
  );
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  return client.fetch(
    `*[_type == "post" && slug.current == $slug][0]{
      _id,
      title,
      "slug": slug.current,
      excerpt,
      mainImage,
      body,
      publishedAt,
      seoTitle,
      seoDescription
    }`,
    { slug }
  );
}

export async function getCityServicePage(
  citySlug: string,
  serviceSlug: string
): Promise<CityServicePage | null> {
  return client.fetch(
    `*[_type == "cityServicePage" && city->slug.current == $citySlug && service->slug.current == $serviceSlug][0]{
      _id,
      "city": city-> ${CITY_PROJECTION},
      "service": service-> ${SERVICE_PROJECTION},
      overrideTitle,
      overrideIntro,
      overrideBody,
      seoTitle,
      seoDescription
    }`,
    { citySlug, serviceSlug }
  );
}
