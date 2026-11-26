# New Wings landing page

The plain, fast landing page for New Wings Solutions, made to bring in clients from Google.
Built with Astro and Sanity. It is a separate site with its own host, shown on the main domain at `/services`
(the main Next.js site forwards that path here). The 3D experience stays at `/` on the main site.

Plan: `../new_site_three/docs/seo-site/PLAN.md`.

## Folders

| Path | What |
|---|---|
| `src/pages/services.astro` | The landing page |
| `src/styles/site.css` | All styles and motion |
| `src/lib/content.ts` | Reads the content from Sanity at build time, or uses the test content |
| `src/lib/test-content.ts` | Draft text used until Sanity is connected (see `CONTENT-TODO.md`) |
| `src/components/Picture.astro` | Photos (local or Sanity), always sized, AVIF with WebP fallback |
| `src/scripts/enquiry-form.ts` | The enquiry ticket: checks the fields and sends them to the main site's `/api/enquiry` |
| `studio/` | Sanity Studio, where New Wings edits the page |
| `public/_content/` | Static files. Everything public lives under `/_content/` so the main site can forward one folder |
| `public/robots.txt` | Blocks this host itself. Google sees the page through the main domain only |

## Run it

```powershell
pnpm install
pnpm dev        # http://localhost:4321/services
pnpm build      # static files in dist/
pnpm preview    # http://localhost:4321/services, the built files
```

Studio (after the Sanity project exists):

```powershell
cd studio
pnpm install
pnpm dev        # http://localhost:3333
```

## Connecting Sanity (not done yet: needs the client's or your Sanity account)

1. `cd studio`, then `npx sanity login` and `npx sanity init --bare` to create the project. Note the project id.
2. Put the id in `studio/.env` as `SANITY_STUDIO_PROJECT_ID=...`, then `pnpm deploy` for the hosted Studio
   (`new-wings.sanity.studio`).
3. In the Studio, fill in **Landing page** and **Business details**, add projects and testimonials and publish.
   Only testimonials with "The client agreed to show this" switched on appear.
4. Put the same id in this folder's `.env` as `SANITY_PROJECT_ID=...` (see `.env.example`). The next build uses
   Sanity instead of the test content.
5. Later, a Sanity webhook to the host's deploy hook rebuilds the page on every publish.

## Settings

| Variable | Where | What |
|---|---|---|
| `SITE_URL` | build | The main domain, e.g. `https://www.example.in`. Used for the canonical link and share image. Must be set before going live |
| `SANITY_PROJECT_ID` | build | Sanity project. Unset = test content |
| `SANITY_DATASET` | build | Default `production` |

## How it joins the main site (step 2, done 2026-11-26)

The main site's `next.config.ts` forwards `/services` and `/_content/:path+` to this site's host, read from
`LANDING_URL` on the main site. In `next dev` it falls back to `http://localhost:4322` (this site's
`pnpm preview`). In a production build without `LANDING_URL` there are no rewrites, so `/services` is a 404.
Use the built site (`pnpm build && pnpm preview`) behind the rewrite. The dev server also loads files from
`/@vite`, `/src` and `/node_modules`, which the rewrite does not forward.

Before going live:

- On the main site, set `LANDING_URL` to this site's host and `NEXT_PUBLIC_SITE_URL` to the main domain.
- Here, set `SITE_URL` to the same main domain, so the canonical link points at `/services` on it.

## Rules

- Keep it from looking AI-made: read `docs/non-ai-pass.md` before adding sections or copy.
- SEO choices and what New Wings still needs to do: `docs/seo-notes.md`.

- Plain design. No glows, blur, light spots or effects. Motion is short and is off with reduced motion.
- Scroll reveals are CSS scroll timelines, not JavaScript. A browser without them, a crawler or a screenshot tool shows everything.
  A JavaScript version was tried first and left the page blank in a headless screenshot.
- The only scripts on the page are the structured data for Google and the enquiry form (about 3 KB, inlined by
  the build, so there is no extra request).

## The enquiry form (step 3, 2026-11-26)

- It posts JSON to `/api/enquiry` on the main site, the endpoint the 3D site's popup uses. That endpoint sends
  the email through Resend once `RESEND_API_KEY`, `ENQUIRY_TO` and `ENQUIRY_FROM` are set on the main site.
  Until then it answers 503 and the form shows the failure message.
- The field rules are a copy of `validateEnquiry` in `new_site_three/components/corridor/enquiry.ts`. Change both together.
- States:
  - A wrong field gets a red edge and one line under it, and the cursor moves to the first one.
  - While sending, the button reads "Sending…".
  - When sent, the ticket's label turns to "Received" and a short thank-you note replaces the fields, with a
    "Send another enquiry" button.
  - On failure, the typed details stay, and a line offers WhatsApp and email.
- Without JavaScript the send button is hidden and a note points to WhatsApp, phone and email, because the
  endpoint only reads JSON.
- A hidden `website` field catches bots. The main site drops any enquiry that fills it.
- It only works on the main domain (or through the main site's dev server). Opened on this host alone,
  `/api/enquiry` does not exist and the form shows the failure line.
- Screenshots of each state: `docs/compare/enquiry/` (kept on this computer only, not in git).
- Official Galalite dealer: use the Galalite name. IMAX words for the technology only, never the IMAX name (the Studio warns).
- No tracking scripts or chat widgets. Lighthouse 100 is the target.

## Checked (2026-11-26, local build)

Lighthouse 12, phone and desktop settings:

| Setting | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| Phone | 100 | 100 | 100 | 69* | 1.7 s | 0 |
| Desktop | 100 | 100 | 100 | 69* | 0.4 s | 0 |

\* Only "page is blocked from indexing", caused on purpose by this host's own `robots.txt`.
On the main domain, `robots.txt` comes from the main site. Re-check SEO there in step 4.
