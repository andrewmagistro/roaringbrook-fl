import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // All crawlers, including AI search crawlers (GPTBot, OAI-SearchBot,
    // ClaudeBot, PerplexityBot, Google-Extended), may read the public pages.
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
