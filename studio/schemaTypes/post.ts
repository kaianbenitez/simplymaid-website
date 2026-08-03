import { defineField, defineType } from "sanity";
import { seoFields } from "./seo";

export const post = defineType({
  name: "post",
  title: "Blog Post",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "excerpt", type: "text", rows: 2 }),
    defineField({ name: "mainImage", type: "image" }),
    defineField({
      name: "body",
      type: "array",
      of: [{ type: "block" }, { type: "image" }],
    }),
    defineField({ name: "publishedAt", type: "datetime" }),
    ...seoFields,
  ],
  preview: {
    select: { title: "title", subtitle: "publishedAt" },
  },
});
