import type { MetadataRoute } from "next";
import { baseUrl } from "@/content/metadata";
import { growthClasses } from "@/content/growth-classes";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = baseUrl;
  if (!origin) return [];
  return ["/", "/site-map", ...growthClasses.map(({path}) => path)].map(path => ({url:new URL(path,origin).href}));
}
