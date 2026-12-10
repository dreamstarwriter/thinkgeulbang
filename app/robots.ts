import type { MetadataRoute } from "next";
import { baseUrl } from "@/content/metadata";
export default function robots(): MetadataRoute.Robots {
  return {rules:baseUrl ? {userAgent:"*",allow:"/"} : {userAgent:"*",disallow:"/"},sitemap:baseUrl ? new URL("/sitemap.xml",baseUrl).href : undefined};
}
