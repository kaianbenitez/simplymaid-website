import { defineField, defineType } from "sanity";

export const staffMember = defineType({
  name: "staffMember",
  title: "Staff Member",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", type: "string" }),
    defineField({ name: "photo", type: "image" }),
    defineField({ name: "bio", type: "text" }),
  ],
  preview: {
    select: { title: "name", subtitle: "role" },
  },
});
