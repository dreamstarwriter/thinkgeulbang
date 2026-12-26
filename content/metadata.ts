import type { Metadata } from "next";
import { site } from "@/content/site";
import { baseUrl, canonicalUrl } from "./seo-origin";
import { isIndexablePath } from "./seo-paths";
export { baseUrl } from "./seo-origin";

export function metadataFor(path: string, title: string, description: string): Metadata {
  const url = canonicalUrl(path);
  const image = canonicalUrl("/images/hero.png");
  return {
    title,
    description,
    alternates: {canonical: url},
    robots: {index: Boolean(baseUrl) && isIndexablePath(path), follow: Boolean(baseUrl)},
    openGraph: {title, description, locale:"ko_KR", type:"website", siteName:site.name,
      url, images:[{url:image, alt:"생각글방 글쓰기연구소 책상 풍경"}]},
    twitter: {card:"summary_large_image", title, description, images:[image]},
  };
}
