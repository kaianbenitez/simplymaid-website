import { defineField, defineType } from "sanity";
import { seoFields } from "./seo";

export const page = defineType({
  name: "page",
  title: "Page",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "heroHeading", type: "string" }),
    defineField({ name: "heroSubtitle", type: "text" }),
    defineField({ name: "heroImage", type: "image" }),
    defineField({
      name: "body",
      type: "array",
      of: [{ type: "block" }, { type: "image" }],
    }),
    ...seoFields,
  ],
  preview: {
    select: { title: "title" },
  },
});
