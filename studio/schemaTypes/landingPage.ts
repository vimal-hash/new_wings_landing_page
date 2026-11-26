import { defineArrayMember, defineField, defineType } from "sanity";
import { noImaxName, photoFields } from "./rules";

export const landingPage = defineType({
  name: "landingPage",
  title: "Landing page",
  type: "document",
  groups: [
    { name: "top", title: "Top of page", default: true },
    { name: "services", title: "What we do" },
    { name: "work", title: "Work and clients" },
    { name: "questions", title: "Questions" },
    { name: "google", title: "Google" },
  ],
  fields: [
    defineField({
      name: "heading",
      title: "Big heading",
      type: "string",
      group: "top",
      validation: (r) => [r.required().max(70), noImaxName(r)],
    }),
    defineField({
      name: "intro",
      title: "Intro",
      type: "text",
      rows: 3,
      group: "top",
      validation: (r) => [r.required().max(280), noImaxName(r)],
    }),
    defineField({
      name: "heroPhoto",
      title: "Main photo",
      type: "image",
      group: "top",
      options: { hotspot: true },
      fields: [...photoFields, defineField({ name: "caption", title: "Caption", type: "string" })],
    }),
    defineField({
      name: "services",
      title: "Services",
      type: "array",
      group: "services",
      of: [
        defineArrayMember({
          type: "object",
          name: "service",
          fields: [
            defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
            defineField({
              name: "text",
              title: "Two or three lines",
              type: "text",
              rows: 3,
              validation: (r) => [r.required().max(320), noImaxName(r)],
            }),
            defineField({ name: "photo", title: "Photo", type: "image", options: { hotspot: true }, fields: photoFields }),
          ],
        }),
      ],
    }),
    defineField({
      name: "projects",
      title: "Projects to show",
      type: "array",
      group: "work",
      of: [{ type: "reference", to: [{ type: "project" }] }],
      validation: (r) => r.max(9),
    }),
    defineField({
      name: "testimonials",
      title: "Testimonials to show",
      type: "array",
      group: "work",
      of: [{ type: "reference", to: [{ type: "testimonial" }] }],
    }),
    defineField({
      name: "faqs",
      title: "Common questions",
      type: "array",
      group: "questions",
      of: [
        defineArrayMember({
          type: "object",
          name: "faq",
          fields: [
            defineField({ name: "question", type: "string", validation: (r) => r.required() }),
            defineField({ name: "answer", type: "text", rows: 4, validation: (r) => [r.required(), noImaxName(r)] }),
          ],
        }),
      ],
    }),
    defineField({ name: "seoTitle", title: "Title in Google", type: "string", group: "google", validation: (r) => r.required().max(60) }),
    defineField({
      name: "seoDescription",
      title: "Description in Google",
      type: "text",
      rows: 3,
      group: "google",
      validation: (r) => r.required().max(160),
    }),
  ],
  preview: { prepare: () => ({ title: "Landing page" }) },
});
