import type { MetadataRoute } from "next";
import { baseUrl } from "@/content/metadata";
import { growthClasses } from "@/content/growth-classes";
import { blogRoutes } from "@/content/blog-feeds";
import { bookClubPath } from "@/content/bookclub";
import { readingCenterPath, readingConsultationPath } from "@/content/reading-center";
import { seasonalPath } from "@/content/seasonal-classes";
import { routes } from "@/content/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = baseUrl;
  if (!origin) return [];
  // Match the existing indexable detail pages in generateMetadata.
  // Do not list redirect-only parents, legacy routes, or noindex pages.
  const defined = new Set(["/", "/site-map", ...routes.map(route => route.path)]);
  const paths = [
    "/", "/site-map",
    ...growthClasses.map(({path}) => path),
    ...blogRoutes.map(({path}) => path),
    bookClubPath,
    readingCenterPath, "/reading/elementary", "/reading/middle",
    seasonalPath, "/reading/reviews", readingConsultationPath,
    "/apply", "/contact",
  ];
  return [...new Set(paths)].filter(path => defined.has(path))
    .map(path => ({url: new URL(path, origin).href}));
}
