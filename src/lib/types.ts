import type { ImageMetadata } from "astro";

/** A photo either sits in this project (test photos) or comes from Sanity's image service. */
export type Photo =
  | { kind: "local"; src: ImageMetadata; alt: string; caption?: string }
  | { kind: "sanity"; ref: SanityImageSource; alt: string; caption?: string; width: number; height: number };

// The parts of a Sanity image field the URL builder needs.
export type SanityImageSource = {
  asset: { _ref: string } | { _id: string };
  crop?: unknown;
  hotspot?: unknown;
};

export type Service = { name: string; text: string; photo?: Photo };
export type Project = { title: string; place: string; kind: string; year?: number; fitted: string[]; note?: string; photo?: Photo };
export type Testimonial = { name: string; place?: string; quote: string };
export type Faq = { question: string; answer: string };

export type Business = {
  name: string;
  phone: string;
  whatsapp: string; // digits with country code
  email: string;
  address?: { street?: string; city?: string; state?: string; postcode?: string };
  hours?: string;
  mapLink?: string;
  areas: string[];
};

export type PageContent = {
  heading: string;
  intro: string;
  heroPhoto?: Photo;
  services: Service[];
  projects: Project[];
  testimonials: Testimonial[];
  faqs: Faq[];
  seoTitle: string;
  seoDescription: string;
  business: Business;
  /** True while the page shows test content instead of New Wings' own (shows a small notice in dev only). */
  isTest: boolean;
};
