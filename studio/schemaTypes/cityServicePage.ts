import { defineField, defineType } from "sanity";
import { seoFields } from "./seo";

export const cityServicePage = defineType({
  name: "cityServicePage",
  title: "City + Service Page",
  type: "document",
  fields: [
    defineField({
      name: "city",
      type: "reference",
      to: [{ type: "city" }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "service",
      type: "reference",
      to: [{ type: "service" }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "overrideTitle",
      title: "Title override",
      description: "Leave blank to use the service name + city name",
      type: "string",
    }),
    defineField({
      name: "overrideIntro",
      title: "Intro override",
      type: "text",
    }),
    defineField({
      name: "overrideBody",
      title: "Body override",
      type: "array",
      of: [{ type: "block" }, { type: "image" }],
    }),
    ...seoFields,
  ],
  preview: {
    select: { city: "city.name", service: "service.name" },
    prepare({ city, service }) {
      return { title: `${service ?? "Service"} — ${city ?? "City"}` };
    },
  },
});
