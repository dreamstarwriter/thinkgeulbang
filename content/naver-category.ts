import { blogFeeds } from "./blog-feeds";
import { decode, plainText, naverImage, type BlogPost } from "./naver-rss";

export const archiveCategories = {
  writing: {account: blogFeeds.writing.account, number: "134", title: "독서, 글쓰기 코칭"},
  reading: {
    account: blogFeeds.reading.account,
    number: "9",
    title: "독서논술, 글쓰기 팁",
  },
} as const;
export type ArchiveCategory = (typeof archiveCategories)[keyof typeof archiveCategories];

export function categoryPageUrl(page: number, category: ArchiveCategory) {
  const {account, number} = category;
  return "https://blog.naver.com/PostTitleListAsync.naver?blogId=" + account +
    "&currentPage=" + page + "&categoryNo=" + number + "&countPerPage=30";
}

export type CategoryEntry = { id: string; title: string; date?: string };

export function parseCategoryPage(raw: string, category: ArchiveCategory) {
  const result = JSON.parse(raw.replace(/\\'/g, "'"));
  const total = Number(result.totalCount);
  if (result.resultCode !== "S" || !Array.isArray(result.postList) || !Number.isSafeInteger(total) || total < 0) {
    throw new Error("Invalid Naver category response");
  }
  const entries: CategoryEntry[] = [];
  for (const post of result.postList) {
    if (String(post.categoryNo) !== category.number || String(post.openType) !== "2" ||
      String(post.isPostNotOpen) !== "0" || String(post.isPostBlocked) !== "0" || !/^\d+$/.test(post.logNo)) continue;
    if (typeof post.title !== "string") continue;
    try {
      const title = plainText(decodeURIComponent(post.title.replace(/\+/g, " ")));
      if (title) entries.push({id: post.logNo, title, date: publicationDate(post.addDate)});
    } catch { /* A malformed title must not hide the other public entries. */ }
  }
  return {entries, total, count: result.postList.length};
}

export function postDetailsUrl(id: string, category: ArchiveCategory) {
  return "https://blog.naver.com/PostView.naver?blogId=" + category.account + "&logNo=" + id;
}

// A recent title list can show relative dates; prefer the feed or the public byline.
function publicationDate(value: string) {
  const match = /^(\d{4})\.\s*(\d{1,2})\.\s*(\d{1,2})\.\s*(?:(\d{1,2}):(\d{2}))?/.exec(value);
  if (!match) return undefined;
  const [, year, month, day, hours = "0", minutes = "00"] = match;
  const timestamp = Date.parse(year + "-" + month.padStart(2, "0") + "-" + day.padStart(2, "0") +
    "T" + hours.padStart(2, "0") + ":" + minutes + ":00+09:00");
  return Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : undefined;
}

// For posts published after the editorial snapshot, keep a short public text excerpt.
export function postExcerpt(value: string) {
  const text = value.replace(/[\u200b-\u200d\ufeff]/g, "").replace(/\s+/g, " ").trim();
  const chars = Array.from(text);
  if (chars.length <= 150) return text;
  const excerpt = chars.slice(0, 149).join("");
  const boundary = Math.max(excerpt.lastIndexOf(". "), excerpt.lastIndexOf("? "), excerpt.lastIndexOf("! "));
  if (boundary >= 99) return excerpt.slice(0, boundary + 1);
  const space = excerpt.lastIndexOf(" ");
  return (space >= 100 ? excerpt.slice(0, space) : excerpt) + "…";
}

export function parseCategoryPost(html: string, entry: CategoryEntry, category: ArchiveCategory): BlogPost {
  const metadata = new Map<string, string>();
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const property = /\bproperty="(og:[^"]+)"/i.exec(tag)?.[1];
    const content = /\bcontent="([^"]*)"/i.exec(tag)?.[1];
    if (property && content && !metadata.has(property)) metadata.set(property, decode(content));
  }
  const url = "https://blog.naver.com/" + category.account + "/" + entry.id;
  if (metadata.get("og:url")?.split("?")[0] !== url) throw new Error("Unexpected Naver post");
  const stamp = /se_publishDate[^>]*>\s*([\d. :]+)/.exec(html)?.[1];
  const date = (stamp && publicationDate(stamp)) || entry.date;
  if (!date) throw new Error("Missing publication date");
  const body = html.split("se-main-container", 2)[1] ?? "";
  const paragraphs: string[] = [];
  let length = 0;
  for (const part of body.matchAll(/<p\b[^>]*class="[^"]*se-text-paragraph[^"]*"[^>]*>([\s\S]*?)<\/p>/gi)) {
    const line = plainText(part[1]).replace(/[\u200b-\u200d\ufeff]/g, "").trim();
    if (line) paragraphs.push(line);
    length += line.length;
    if (length >= 300) break;
  }
  return {
    ...entry,
    date,
    url,
    summary: postExcerpt(paragraphs.join(" ") || plainText(metadata.get("og:description") ?? "")),
    categories: [category.title],
    image: naverImage(metadata.get("og:image") ?? ""),
  };
}
