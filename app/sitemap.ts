import type { MetadataRoute } from "next";
import { baseUrl } from "@/content/seo-origin";
import { indexablePaths, lastModifiedByPath } from "@/content/seo-paths";
import { publishedSitemapPosts } from "@/lib/boards/data";
import { postPath } from "@/lib/boards/model";
import { routes } from "@/content/routes";

export const dynamic="force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = baseUrl;
  if (!origin) return [];
  const defined = new Set(["/", "/site-map", ...routes.map(route => route.path)]);
  const fixed = indexablePaths.filter(path => defined.has(path)).map(path => ({
    url: new URL(path, origin).href,
    lastModified: lastModifiedByPath[path],
  }));
  const posts = await publishedSitemapPosts();
  return [...fixed,...posts.map(post=>({url:new URL(postPath(post),origin).href,lastModified:post.updated_at}))];
}
