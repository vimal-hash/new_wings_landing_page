import { defineArrayMember, defineField, defineType } from "sanity";
import { noImaxName, photoFields } from "./rules";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Name",
      type: "string",
      description: 'The name of the place, e.g. "Jothi Cinema"',
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      options: { source: "title" },
      description: "Only used later, if projects get their own pages.",
    }),
    defineField({
      name: "place",
      title: "Town or area",
      type: "string",
      description: "e.g. Tambaram, Chennai",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "kind",
      title: "Type of job",
      type: "string",
      options: { list: ["Home theatre", "Private theatre", "Commercial cinema", "Supply only"], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "year", title: "Year finished", type: "number", validation: (r) => r.min(2000).max(2100) }),
    defineField({
      name: "fitted",
      title: "What we fitted",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      description: "e.g. Galalite silver screen, 4K projector, 7.1 sound",
    }),
    defineField({ name: "note", title: "Short note", type: "text", rows: 3, validation: noImaxName }),
    defineField({
      name: "photos",
      title: "Photos",
      type: "array",
      of: [defineArrayMember({ type: "image", options: { hotspot: true }, fields: photoFields })],
      validation: (r) => r.min(1),
    }),
  ],
  preview: { select: { title: "title", subtitle: "place", media: "photos.0" } },
});
