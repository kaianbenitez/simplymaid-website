import { defineField, defineType } from "sanity";
import { seoFields } from "./seo";

export const city = defineType({
  name: "city",
  title: "City",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "name" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "state", type: "string", initialValue: "OK" }),
    defineField({ name: "intro", type: "text" }),
    defineField({ name: "heroImage", type: "image" }),
    ...seoFields,
  ],
  preview: {
    select: { title: "name", subtitle: "state" },
  },
});
