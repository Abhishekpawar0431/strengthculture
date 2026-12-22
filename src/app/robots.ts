import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  // Crawling stays allowed in demoMode so search engines can read the page's noindex tag.
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    ...(site.demoMode ? {} : { sitemap: `${site.url}/sitemap.xml` }),
  };
}
