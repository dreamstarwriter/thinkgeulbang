import "server-only";

import reading from "./blog-reading-archive.json";
import writing from "./blog-writing-archive.json";
import type { BlogFeedKey } from "./blog-feeds";
import {
  archiveCategories, categoryPageUrl, parseCategoryPage, parseCategoryPost,
  postDetailsUrl, postExcerpt, type ArchiveCategory, type CategoryEntry,
} from "./naver-category";
import {selectBlogPosts, type BlogPost} from "./naver-rss";

// Bundled, independently reviewed summaries survive cold starts and deployments.
// Only the live public category decides which archived IDs are still eligible.
const snapshots = {writing, reading};
const excluded = {
  writing: new Set(["223890918434"]), // Author profile: contact information in the public text.
  reading: new Set<string>(),
};

async function readPublicPage(url: string) {
  const response = await fetch(url, {
    next: {revalidate: 3600},
    redirect: "error",
    signal: AbortSignal.timeout(7500),
  });
  if (!response.ok) throw new Error("Naver public listing unavailable");
  return response.text();
}

async function publicIndex(category: ArchiveCategory, read: typeof readPublicPage) {
  const index = new Map<string, CategoryEntry>();
  const first = parseCategoryPage(await read(categoryPageUrl(1, category)), category);
  const pages = Math.ceil(first.total / 30);
  if (pages > 100) throw new Error("Unexpected category page count");
  for (let page = 1; page <= pages; page++) {
    const result = page === 1 ? first : parseCategoryPage(await read(categoryPageUrl(page, category)), category);
    // Never treat an incomplete or inconsistent listing as a complete archive.
    if (result.total !== first.total || !result.count) throw new Error("Incomplete category page");
    for (const entry of result.entries) index.set(entry.id, entry);
  }
  return index;
}

export async function getBlogArchive(
  key: BlogFeedKey,
  feed: readonly BlogPost[],
  hidden: ReadonlySet<string>,
  read = readPublicPage,
): Promise<BlogPost[]> {
  const category = archiveCategories[key];
  const allowed = new Set([category.title]);
  let index: Map<string, CategoryEntry>;
  const archived = new Map<string, BlogPost>(snapshots[key].map(post => [post.id, post]));
  const recent = new Map(feed.map(post => [post.id, post]));
  const blocked = new Set([...hidden, ...excluded[key]]);
  const approved = selectBlogPosts(feed, allowed, blocked);
  const latest = new Map(approved.map(post => [post.id, post]));
  try {
    index = await publicIndex(category, read);
  } catch {
    if (!feed.length) throw new Error("No public index or feed");
    return approved.map(post => {
      const saved = archived.get(post.id);
      return saved?.title === post.title ? {...saved, image: post.image ?? saved.image} : {...post, summary: postExcerpt(post.summary)};
    }).filter(post => Array.from(post.summary).length >= 100);
  }
  const result: BlogPost[] = [];

  let detailsAvailable = true;
  for (const entry of index.values()) {
    if (blocked.has(entry.id)) continue;
    const current = latest.get(entry.id);
    // A newly restricted RSS item must not reappear from the snapshot.
    if (!current && recent.has(entry.id)) continue;
    const saved = archived.get(entry.id);
    if (saved && saved.title === entry.title && (!current || current.title === saved.title)) {
      result.push({...saved, date: current?.date ?? saved.date, image: current?.image ?? saved.image});
      continue;
    }

    // Recent posts normally have everything in the RSS. Older posts beyond
    // the RSS window can still be recovered by their public category entry.
    const summary = postExcerpt(current?.summary ?? "");
    if (current?.image && Array.from(summary).length >= 100) {
      result.push({...current, summary});
      continue;
    }
    if (!detailsAvailable) continue;
    try {
      const html = await read(postDetailsUrl(entry.id, category));
      const detail = parseCategoryPost(html, entry, category);
      const excerpt = Array.from(detail.summary).length >= 100 ? detail.summary : summary;
      if (Array.from(excerpt).length >= 100) {
        result.push({...detail, summary: excerpt, date: current?.date ?? detail.date, image: current?.image ?? detail.image});
      }
    } catch {
      // Stop requesting details on access errors. No retry against alternate hosts.
      detailsAvailable = false;
    }
  }
  return result;
}
