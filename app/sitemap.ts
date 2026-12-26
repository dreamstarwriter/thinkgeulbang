import type { MetadataRoute } from "next";
import { baseUrl } from "@/content/seo-origin";
import { indexablePaths, lastModifiedByPath } from "@/content/seo-paths";
import { routes } from "@/content/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = baseUrl;
  if (!origin) return [];
  const defined = new Set(["/", "/site-map", ...routes.map(route => route.path)]);
  return indexablePaths.filter(path => defined.has(path)).map(path => ({
    url: new URL(path, origin).href,
    lastModified: lastModifiedByPath[path],
  }));
}
