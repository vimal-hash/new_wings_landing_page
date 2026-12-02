# New Wings landing page

The plain, fast landing page for New Wings Solutions, made to bring in clients from Google.
Built with Astro (and Sanity, once connected). It runs on its own host and is shown on the main domain at
`newwingssolutions.com/services`: the main Next.js site forwards that path here. The 3D site stays at `/`.

## Folders

| Path | What |
|---|---|
| `src/pages/services.astro` | The page |
| `src/lib/page-content.ts` | The page's text and photos (used while Sanity is not connected) |
| `src/assets/photos/` | Photos. The build makes AVIF/WebP copies at the right sizes |
| `src/lib/content.ts` | Reads the content from Sanity at build time, or uses `page-content.ts` |
| `src/components/Picture.astro` | Photos (local or Sanity), always sized |
| `src/scripts/enquiry-form.ts` | The enquiry form: checks the fields and sends them to the main site's `/api/enquiry` |
| `src/styles/site.css` | All styles and motion |
| `studio/` | Sanity Studio, for editing the page later (not connected yet) |
| `public/_content/` | Static files. Everything public lives under `/_content/` so the main site forwards one folder |
| `public/robots.txt` | Blocks this host itself. Google sees the page through the main domain only |

## Run it

```powershell
pnpm install
pnpm dev        # http://localhost:4321/services
pnpm build      # static files in dist/
pnpm preview    # http://localhost:4321/services, the built files
```

The enquiry form only sends on the main domain. Opened here on its own, `/api/enquiry` does not exist and the
form shows its failure line.

## Going live (Vercel)

1. Import this repo as a new Vercel project. Vercel detects Astro; no settings are needed.
   `vercel.json` turns on `cleanUrls`, so `/services` serves `services.html` (without it, `/services` is a 404).
2. In the **main site's** Vercel project, set `LANDING_URL` to this project's address
   (for example `https://new-wings-content.vercel.app`) and redeploy the main site.
3. Open `https://newwingssolutions.com/services`.

## Settings (all optional)

| Variable | What |
|---|---|
| `SITE_URL` | The main domain, used for the canonical link and share image. Default `https://newwingssolutions.com` |
| `SANITY_PROJECT_ID` | Sanity project. Unset = `src/lib/page-content.ts` |
| `SANITY_DATASET` | Default `production` |

## Connecting Sanity later

1. `cd studio`, `pnpm install`, then `npx sanity login` and `npx sanity init --bare`. Note the project id.
2. Put the id in `studio/.env` as `SANITY_STUDIO_PROJECT_ID=...`, then `pnpm deploy` for the hosted Studio.
3. In the Studio, fill in **Landing page** and **Business details**, add projects and testimonials and publish.
   Only testimonials with "The client agreed to show this" switched on appear.
4. Set `SANITY_PROJECT_ID` in this project's Vercel settings and redeploy.
5. A Sanity webhook to a Vercel deploy hook rebuilds the page on every publish.

## Rules

- Plain design and plain words. No glows, blur, light spots or effects; no slogans or "X, not Y".
- Motion is short and is off with reduced motion. Scroll reveals are CSS scroll timelines, not JavaScript, so a
  browser without them or a crawler sees everything.
- The only scripts are the structured data for Google and the enquiry form (inlined, no extra request).
- The enquiry field rules copy `validateEnquiry` in the main site's `components/corridor/enquiry.ts`. Change both together.
- Official Galalite dealer: use the Galalite name. IMAX words for the technology only, never the IMAX name.
- No tracking scripts or chat widgets. Lighthouse 100 is the target.
