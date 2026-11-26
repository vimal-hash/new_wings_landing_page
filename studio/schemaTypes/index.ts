import { landingPage } from "./landingPage";
import { project } from "./project";
import { siteSettings } from "./siteSettings";
import { testimonial } from "./testimonial";

export const schemaTypes = [landingPage, siteSettings, project, testimonial];
export const SINGLETONS = new Set(["landingPage", "siteSettings"]);
