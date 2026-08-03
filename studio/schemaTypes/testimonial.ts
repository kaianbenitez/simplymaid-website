import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "authorName", type: "string", validation: (r) => r.required() }),
    defineField({ name: "location", type: "string" }),
    defineField({
      name: "rating",
      type: "number",
      validation: (r) => r.min(1).max(5),
      initialValue: 5,
    }),
    defineField({ name: "quote", type: "text", validation: (r) => r.required() }),
    defineField({
      name: "source",
      type: "string",
      options: { list: ["Google", "Facebook", "Yelp", "Direct"] },
    }),
  ],
  preview: {
    select: { title: "authorName", subtitle: "quote" },
  },
});
