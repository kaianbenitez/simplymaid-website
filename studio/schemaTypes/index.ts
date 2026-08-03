import type { SchemaTypeDefinition } from "sanity";

import { siteSettings } from "./siteSettings";
import { city } from "./city";
import { service } from "./service";
import { cityServicePage } from "./cityServicePage";
import { page } from "./page";
import { post } from "./post";
import { faqItem } from "./faqItem";
import { testimonial } from "./testimonial";
import { staffMember } from "./staffMember";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    siteSettings,
    city,
    service,
    cityServicePage,
    page,
    post,
    faqItem,
    testimonial,
    staffMember,
  ],
};
