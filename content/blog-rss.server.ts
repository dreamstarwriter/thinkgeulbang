import "server-only";

import { getBlogArchive } from "./blog-reading-archive.server";
import { archiveCategories } from "./naver-category";
import { blogFeeds, type BlogFeedKey } from "./blog-feeds";
import { parseNaverRss, selectBlogPosts, type BlogPost } from "./naver-rss";

type Result = { state: "pending" | "unavailable" | "ready"; posts: BlogPost[] };

function list(value: string | undefined) {
  try {
    const parsed: unknown = JSON.parse(value ?? "[]");
    if (Array.isArray(parsed) && parsed.every(item => typeof item === "string")) {
      return new Set<string>(parsed.map(item => item.trim()).filter(Boolean));
    }
  } catch {
    // A malformed setting never makes a category public.
  }
  return new Set<string>();
}

export async function getBlogPosts(key: BlogFeedKey): Promise<Result> {
  const category = archiveCategories[key];
  const setting = key === "writing" ? process.env.BLOG_WRITING_PUBLIC_CATEGORIES : process.env.BLOG_READING_PUBLIC_CATEGORIES;
  // Only the two explicitly approved categories are defaults on a new deployment.
  const allow = setting === undefined ? new Set([category.title]) : list(setting);
  if (!allow.has(category.title)) return {state: "pending", posts: []};

  const hiddenValue = key === "writing" ? process.env.BLOG_WRITING_HIDDEN_POST_IDS : process.env.BLOG_READING_HIDDEN_POST_IDS;
  let hidden: Set<string>;
  try {
    const ids: unknown = JSON.parse(hiddenValue ?? "[]");
    if (!Array.isArray(ids) || !ids.every(id => typeof id === "string" && /^\d+$/.test(id))) throw new Error("Invalid hidden list");
    hidden = new Set(ids);
  } catch {
    return {state: "unavailable", posts: []};
  }
  const feed = blogFeeds[key];
  let posts: BlogPost[] = [];
  try {
    const response = await fetch(feed.rss, {
      next: {revalidate: 3600},
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("RSS request failed");
    const xml = await response.text();
    if (xml.length > 2_000_000) throw new Error("RSS too large");
    posts = parseNaverRss(xml, feed.account);
  } catch {
    // The public category can still serve archived posts without RSS.
  }
  const approved = new Set([category.title]);
  try {
    const merged = await getBlogArchive(key, posts, hidden);
    return {state: "ready", posts: selectBlogPosts(merged, approved, hidden)};
  } catch {
    return {state: "unavailable", posts: []};
  }
}
