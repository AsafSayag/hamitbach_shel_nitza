import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// One page only. No lastModified on purpose: a made-up date is worse than none.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/` }];
}
