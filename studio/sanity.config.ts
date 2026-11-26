import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes, SINGLETONS } from "./schemaTypes";

// The project id comes from sanity.io/manage once the Sanity project exists (see ../README.md).
const projectId = process.env.SANITY_STUDIO_PROJECT_ID || "replace-me";
const dataset = process.env.SANITY_STUDIO_DATASET || "production";

export default defineConfig({
  name: "new-wings",
  title: "New Wings Solutions",
  projectId,
  dataset,
  plugins: [
    structureTool({
      // The landing page and the business details are single documents, so they open straight away.
      structure: (S) =>
        S.list()
          .title("Website")
          .items([
            S.listItem()
              .title("Landing page")
              .id("landingPage")
              .child(S.document().schemaType("landingPage").documentId("landingPage")),
            S.listItem()
              .title("Business details")
              .id("siteSettings")
              .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
            S.divider(),
            S.documentTypeListItem("project").title("Projects"),
            S.documentTypeListItem("testimonial").title("Testimonials"),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    // Nobody should make a second landing page or a second set of business details.
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETONS.has(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      SINGLETONS.has(schemaType)
        ? actions.filter(({ action }) => action !== "duplicate" && action !== "delete")
        : actions,
  },
});
