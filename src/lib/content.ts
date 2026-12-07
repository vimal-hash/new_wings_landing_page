import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
import { pageContent } from "./page-content";
import type { PageContent, Photo, SanityImageSource } from "./types";

/**
 * The page reads New Wings' content from Sanity when building. With no Sanity project set (SANITY_PROJECT_ID),
 * it builds from page-content.ts instead.
 */
const projectId = import.meta.env.SANITY_PROJECT_ID as string | undefined;
const dataset = (import.meta.env.SANITY_DATASET as string | undefined) || "production";

const client = projectId ? createClient({ projectId, dataset, apiVersion: "2026-11-01", useCdn: false }) : null;
const builder = projectId ? createImageUrlBuilder({ projectId, dataset }) : null;

/** A sized URL from Sanity's image service: right width, AVIF/WebP picked by the browser's Accept header. */
export function sanityImageUrl(ref: SanityImageSource, width: number, height?: number) {
  if (!builder) throw new Error("Sanity is not configured");
  let image = builder.image(ref).width(width).auto("format").quality(72);
  if (height) image = image.height(height).fit("crop");
  return image.url();
}

// Photo fields come with their pixel size, so every <img> gets width and height (no layout shift).
const PHOTO = `{ ..., "alt": alt, "caption": caption, "dimensions": asset->metadata.dimensions }`;
const QUERY = `{
  "page": *[_id == "landingPage"][0]{
    heading, intro, seoTitle, seoDescription,
    heroPhoto ${PHOTO},
    services[]{ name, text, photo ${PHOTO} },
    projects[]->{ title, place, kind, year, fitted, note, "photo": photos[0] ${PHOTO} },
    testimonials[]->[approved == true]{ name, place, quote },
    faqs[]{ question, answer }
  },
  "business": *[_id == "siteSettings"][0]
}`;

type RawPhoto = SanityImageSource & { alt?: string; caption?: string; dimensions?: { width: number; height: number } };

function toPhoto(raw: RawPhoto | null | undefined): Photo | undefined {
  if (!raw?.asset || !raw.dimensions) return undefined;
  return {
    kind: "sanity",
    ref: raw,
    alt: raw.alt ?? "",
    caption: raw.caption,
    width: raw.dimensions.width,
    height: raw.dimensions.height,
  };
}

export async function getContent(): Promise<PageContent> {
  if (!client) return pageContent;
  const { page, business } = await client.fetch(QUERY);
  if (!page || !business) throw new Error("Sanity: the landing page or business details are not published yet");
  return {
    heading: page.heading,
    intro: page.intro,
    heroPhoto: toPhoto(page.heroPhoto),
    services: (page.services ?? []).map((s: { name: string; text: string; photo?: RawPhoto }) => ({ ...s, photo: toPhoto(s.photo) })),
    projects: (page.projects ?? []).map((p: Record<string, unknown> & { photo?: RawPhoto }) => ({
      ...p,
      fitted: p.fitted ?? [],
      photo: toPhoto(p.photo),
    })),
    testimonials: (page.testimonials ?? []).filter(Boolean),
    faqs: page.faqs ?? [],
    seoTitle: page.seoTitle,
    seoDescription: page.seoDescription,
    business: {
      name: business.businessName,
      phone: business.phone,
      whatsapp: business.whatsapp,
      email: business.email,
      address: business.address,
      hours: business.hours,
      mapLink: business.mapLink,
      areas: business.areas ?? [],
      // The GST number from Sanity once it is filled in there; until then the one on file.
      gstin: business.gstin || pageContent.business.gstin,
    },
  };
}
