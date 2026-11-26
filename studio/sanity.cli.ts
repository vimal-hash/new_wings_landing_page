import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || "replace-me",
    dataset: process.env.SANITY_STUDIO_DATASET || "production",
  },
  // The hosted Studio address is <studioHost>.sanity.studio. It is only the editing screen and is never indexed.
  studioHost: "new-wings",
});
