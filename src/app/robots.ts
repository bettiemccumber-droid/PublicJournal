import type { MetadataRoute } from "next";

/**
 * Robots.txt configuration for search engine crawlers.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://publicjournal.com/sitemap.xml",
  };
}
