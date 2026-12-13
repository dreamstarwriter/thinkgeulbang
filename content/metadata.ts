import type { Metadata } from "next";
import { site } from "@/content/site";

const siteUrl = process.env.SITE_URL
  ?? (process.env.VERCEL_ENV === "production" ? "https://thinkgeulbang.vercel.app" : undefined);
export const baseUrl = siteUrl ? new URL(siteUrl) : null;
export function metadataFor(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: baseUrl ? {canonical: new URL(path, baseUrl)} : undefined,
    openGraph: {title,description,locale:"ko_KR",type:"website",siteName:site.name,
      ...(baseUrl ? {url: new URL(path,baseUrl),images:[{url:new URL("/images/hero.png",baseUrl),alt:"생각글방 글쓰기연구소 책상 풍경"}]} : {})},
  };
}
