import type { MetadataRoute } from "next";
import { baseUrl } from "@/content/seo-origin";

export default function robots(): MetadataRoute.Robots {
  if (!baseUrl) return { rules: {userAgent:"*", disallow:"/"} };
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...["Googlebot", "Bingbot", "OAI-SearchBot", "PerplexityBot", "Claude-SearchBot"].map(userAgent => ({userAgent, allow:"/"})),
      // Owner selected search only: explicitly opt out of model-training uses.
      ...["GPTBot", "ClaudeBot", "Google-Extended"].map(userAgent => ({userAgent, disallow:"/"})),
    ],
    sitemap: new URL("/sitemap.xml", baseUrl).href,
  };
}
