// @ts-check
import { defineConfig, fontProviders } from "astro/config";

/**
 * The landing site is served on the main domain through the main site's rewrites (multi-zone).
 * So every built file lives under /_content/, which the main site forwards, and the page itself is /services.
 */
try {
  process.loadEnvFile(".env"); // the config is read before Astro loads .env, so read it here (Node's own loader)
} catch {
  // no .env: use the host's environment variables
}
const SITE_URL = process.env.SITE_URL || "https://newwingssolutions.com"; // the main domain, where the page is shown at /services

export default defineConfig({
  site: SITE_URL,
  trailingSlash: "never",
  build: {
    format: "file", // /services → services.html, no slash at the end (same as Next.js)
    assets: "_content",
    inlineStylesheets: "always", // no render-blocking CSS request
  },
  redirects: {
    // Only for opening the landing host on its own. On the main domain, / is the 3D site.
    "/": "/services",
  },
  devToolbar: { enabled: false },
  // Type with print history, so the page reads like an old cinema advert in a newspaper, not a web template:
  // Libre Franklin is the open revival of Franklin Gothic (1902), the classic newspaper headline face;
  // Libre Caslon Text is a revival of Caslon, the letterpress text face. Both are OFL.
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Libre Caslon Text",
      cssVariable: "--font-body",
      fallbacks: ["Georgia", "serif"],
      options: {
        variants: [
          { src: ["@fontsource/libre-caslon-text/files/libre-caslon-text-latin-400-normal.woff2"], weight: "400", style: "normal" },
          { src: ["@fontsource/libre-caslon-text/files/libre-caslon-text-latin-700-normal.woff2"], weight: "700", style: "normal" },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Libre Franklin",
      cssVariable: "--font-display",
      fallbacks: ["Arial", "sans-serif"],
      options: {
        variants: [
          {
            src: ["@fontsource-variable/libre-franklin/files/libre-franklin-latin-wght-normal.woff2"],
            weight: "100 900",
            style: "normal",
          },
        ],
      },
    },
  ],

});
