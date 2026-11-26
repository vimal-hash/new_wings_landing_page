# SEO notes (2026-11-26)

The user asked what I thought from an SEO point of view, then said "do it".

## Changed on the page

- **Title:** "Cinema & Home Theatre Installation | Chennai, Bangalore, Andhra, Kerala" (71 characters). The key words come first, because Google cuts titles at about 60 characters. The business name appears beside the result as the site name.
- **Description:** leads with "Official Galalite screen dealer", then the cities, then "all over India" (163 characters).
- **Main heading:** unchanged ("…across India"), as the user asked. The cities carry the local signal through the title, the service lines and "Where we work".
- **Service lines:**
  - Home theatre names the four places.
  - Commercial cinema says "from Chennai to Kerala".
  - Screens says "official Galalite screen dealer … sent all over India".
- **Questions:** "Which screens do you supply?" is now "Are you an official Galalite dealer?". People search with those words, and the answer names the cities.
- **Structured data:**
  - Places use full names Google matches: Bangalore → Bengaluru (City), Andhra → Andhra Pradesh (State), Kerala (State).
  - India is added as a Country.
  - The intro is added as the business description.
  - The lookup (`PLACES` in `services.astro`) also covers Hyderabad, Telangana, Karnataka and Tamil Nadu, in case they are added to "Where we work" later.
- **Words on the page:** Galalite 6, Chennai 11, Bangalore 9, Andhra 7, Kerala 12, India 6. These are natural counts, not stuffed.
- **Lighthouse:** 100 / 100 / 100 on phone and desktop. SEO fails only "is-crawlable", which is this test host's own robots.txt block on purpose.

## Left out on purpose

- **No review or star markup on the testimonials.** Google ignores reviews a business shows about itself, and it can count against the site. Stars come from Google Business Profile reviews.
- **The FAQ markup is kept, but it will most likely not show as dropdowns in results.** Google mostly limits those to government and health sites. It does no harm.

## Needs New Wings (not code)

- **Google Business Profile:** create it or claim it. Use the same name, address and phone as the page, and ask clients for reviews there. This matters most for "near me" searches.
- **Office address:** without it, the LocalBusiness markup is weaker.
- **Andhra:** which cities? People search for city names, such as Vijayawada or Visakhapatnam. Hyderabad is in Telangana, not Andhra.
- **Real photos:** use descriptive file names and alt text, for example `jothi-cinema-chennai-galalite-silver-screen.jpg`.

## Step 2 (main site, done 2026-11-26)

The 3D home page has almost no readable text, so `/services` is the page meant to rank. On the main site (`new_site_three`):

- **Join:** `next.config.ts` rewrites `/services` and `/_content/:path+` to `LANDING_URL` (dev fallback `http://localhost:4322`).
- **robots.txt** (`app/robots.ts`): everything open, except `/api/` and the review and study pages (`/eye-study`, `/film-study`, `/rope-*`, `/sections`, `/theatre`, `/object-colour-key.html`). It names the sitemap.
- **sitemap.xml** (`app/sitemap.ts`): `/` and `/services`. Add later landing pages here too.
- **Home page title:** "New Wings Solutions | Cinema & Home Theatre Installation". The description names the four places and the Galalite dealership. The same lines are used for shared links. The canonical link is `/`.
- **Link to `/services`:** a plain `<a>` at the top of the home page HTML, "Skip the 3D tour: see our services". Google sees it, and it shows only when a keyboard user tabs to it, so the 3D opening looks the same.
- **Checked on the dev server:** `/`, `/services`, `/robots.txt`, `/sitemap.xml` and every `/_content/` file return 200. Pressing Tab then Enter on the home page opens the landing page through the rewrite.
- **Main-site settings before launch:** `LANDING_URL` (this site's host) and `NEXT_PUBLIC_SITE_URL` (the main domain). Without `NEXT_PUBLIC_SITE_URL`, robots.txt and the sitemap fall back to the Vercel address or localhost.
