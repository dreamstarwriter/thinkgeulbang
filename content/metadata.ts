import type { Metadata } from "next";
import { site } from "@/content/site";

export const baseUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL) : null;
export function metadataFor(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: baseUrl ? {canonical: new URL(path, baseUrl)} : undefined,
    openGraph: {title,description,locale:"ko_KR",type:"website",siteName:site.name,
      ...(baseUrl ? {url: new URL(path,baseUrl),images:[{url:new URL("/images/hero.png",baseUrl),alt:"생각글방 글쓰기연구소 책상 풍경"}]} : {})},
  };
}
