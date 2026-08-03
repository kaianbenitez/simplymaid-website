import { defineField, defineType } from "sanity";

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "name" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "description", type: "text" }),
    defineField({
      name: "highlights",
      title: "What's included",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({ name: "icon", type: "string", description: "Icon key used by the frontend" }),
    defineField({
      name: "seoTitleTemplate",
      title: "SEO title template",
      description: "Use {city} as a placeholder, e.g. \"Weekly House Cleaning in {city}, OK\"",
      type: "string",
    }),
    defineField({
      name: "seoDescriptionTemplate",
      title: "SEO description template",
      type: "text",
      rows: 2,
    }),
  ],
  preview: {
    select: { title: "name" },
  },
});
