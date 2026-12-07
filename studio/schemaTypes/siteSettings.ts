import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Business details",
  type: "document",
  fields: [
    defineField({
      name: "businessName",
      title: "Business name",
      type: "string",
      initialValue: "New Wings Solutions",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "phone",
      title: "Phone",
      type: "string",
      description: "With country code, e.g. +91 98400 00000",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp number",
      type: "string",
      description: "Digits only, with country code, e.g. 919840000000",
      validation: (r) => r.regex(/^\d{10,15}$/),
    }),
    defineField({ name: "email", title: "Email", type: "string", validation: (r) => r.required().email() }),
    defineField({
      name: "address",
      title: "Office address",
      type: "object",
      fields: [
        defineField({ name: "street", title: "Street", type: "string" }),
        defineField({ name: "city", title: "City", type: "string" }),
        defineField({ name: "state", title: "State", type: "string" }),
        defineField({ name: "postcode", title: "PIN code", type: "string" }),
      ],
    }),
    defineField({ name: "hours", title: "Opening hours", type: "string", description: "e.g. Mon to Sat, 9:30 am to 7 pm" }),
    defineField({ name: "mapLink", title: "Google Maps link", type: "url" }),
    defineField({ name: "gstin", title: "GSTIN", type: "string", description: "GST registration number, e.g. 33ALJPM9793J1ZD" }),
    defineField({
      name: "areas",
      title: "Where you work",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
  ],
  preview: { prepare: () => ({ title: "Business details" }) },
});
