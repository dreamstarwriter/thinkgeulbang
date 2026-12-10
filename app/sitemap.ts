import type { MetadataRoute } from "next";
import { baseUrl } from "@/content/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = baseUrl;
  if (!origin) return [];
  return ["/","/site-map"].map(path => ({url:new URL(path,origin).href}));
}
