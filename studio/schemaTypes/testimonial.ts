import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Client name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "place", title: "Business and town", type: "string", description: "e.g. Jothi Cinema, Chennai" }),
    defineField({ name: "quote", title: "What they said", type: "text", rows: 5, validation: (r) => r.required().max(600) }),
    defineField({ name: "project", title: "Project", type: "reference", to: [{ type: "project" }] }),
    defineField({
      name: "approved",
      title: "The client agreed to show this",
      type: "boolean",
      initialValue: false,
      description: "Only testimonials with this switched on appear on the website.",
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "place", approved: "approved" },
    prepare: ({ title, subtitle, approved }) => ({
      title,
      subtitle: `${approved ? "" : "(not approved) "}${subtitle ?? ""}`,
    }),
  },
});
