export type BlogPost = {
  id: string;
  url: string;
  title: string;
  summary: string;
  categories: string[];
  date: string;
  image?: string;
};

const entities: Record<string, string> = {amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—"};
export function decode(value: string) {
  return value.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (match, part: string) => {
    if (part[0] !== "#") return entities[part] ?? match;
    const hex = part[1].toLowerCase() === "x";
    const code = Number.parseInt(part.slice(hex ? 2 : 1), hex ? 16 : 10);
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : "";
  });
}

function fields(xml: string, name: string, keepCdata = false) {
  // Protect embedded descriptions from being interpreted as RSS elements.
  const blocks: string[] = [];
  const structuralXml = xml.replace(/<!\[CDATA\[[\s\S]*?\]\]>|<!--[\s\S]*?-->/g, block => {
    blocks.push(block);
    return "\uE000" + (blocks.length - 1) + "\uE001";
  });
  const pattern = new RegExp("<" + name + "(?:\\s[^>]*?)?\\s*>([\\s\\S]*?)<\\/" + name + "\\s*>", "gi");
  return Array.from(structuralXml.matchAll(pattern), match =>
    match[1].replace(/\uE000(\d+)\uE001/g, (_, index: string) => {
      const original = blocks[Number(index)];
      if (!original) return "";
      if (keepCdata) return original;
      return original.startsWith("<![CDATA[") ? original.slice(9, -3) : "";
    }).trim());
}

export function plainText(html: string) {
  return decode(html)
    .replace(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function postId(value: string, account: string) {
  try {
    const url = new URL(decode(value));
    if (url.protocol !== "https:" && url.protocol !== "http:") return;
    if (!["blog.naver.com", "m.blog.naver.com"].includes(url.hostname)) return;
    const [, blog, id] = url.pathname.split("/");
    if (blog === account && /^\d+$/.test(id ?? "")) return id;
    if (url.searchParams.get("blogId") === account) {
      const log = url.searchParams.get("logNo") ?? "";
      if (/^\d+$/.test(log)) return log;
    }
  } catch {
    return;
  }
}

function thumbnail(source: string) {
  const candidates = [
    ...source.matchAll(/<(?:media:thumbnail|media:content|enclosure)\b[^>]*?\burl=\s*(?:"([^"]+)"|'([^']+)')/gi),
    ...source.matchAll(/<img\b[^>]*?\s(?:data-src|src)=\s*(?:"([^"]+)"|'([^']+)')/gi),
  ];
  for (const [, double, single] of candidates) {
    const image = naverImage(double ?? single ?? "");
    if (image) return image;
  }
}

export function naverImage(value: string) {
  const address = decode(value);
  try {
    const url = new URL(address.startsWith("//") ? "https:" + address : address);
    if (url.protocol === "https:" && url.hostname.endsWith(".pstatic.net") && !url.username && !url.password) return url.href;
  } catch {
    return;
  }
}

export function parseNaverRss(xml: string, account: string): BlogPost[] {
  if (!/<rss\b/i.test(xml) || !/<channel\b/i.test(xml) || /<!DOCTYPE|<!ENTITY/i.test(xml)) throw new Error("Invalid RSS");

  const posts = new Map<string, BlogPost>();
  for (const item of fields(xml, "item", true)) {
    const id = postId(fields(item, "link")[0] ?? "", account);
    const title = plainText(fields(item, "title")[0] ?? "");
    const timestamp = Date.parse(fields(item, "pubDate")[0] ?? "");
    if (!id || !title || !Number.isFinite(timestamp) || posts.has(id)) continue;
    const description = fields(item, "description")[0] ?? "";
    posts.set(id, {
      id, url: `https://blog.naver.com/${account}/${id}`, title,
      summary: plainText(description),
      categories: [...new Set(fields(item, "category").map(plainText).filter(Boolean))],
      date: new Date(timestamp).toISOString(),
      image: thumbnail(item + decode(description)),
    });
  }
  return [...posts.values()].sort((a, b) => b.date.localeCompare(a.date));
}

export function selectBlogPosts(posts: readonly BlogPost[], approved: ReadonlySet<string>, hidden: ReadonlySet<string>) {
  const sensitive = /(?:01[016789][\s.-]?\d{3,4}[\s.-]?\d{4}|\b\d{6}[- ]?[1-4]\d{6}\b|[\w.+-]+@[\w.-]+\.[a-z]{2,}|개인정보|학생 실명)/i;
  const recruiting = /모집|선착순|접수\s*(?:중|마감)|등록\s*마감|신청\s*(?:안내|마감)|마감\s*임박/;
  return posts.filter(post =>
    post.categories.length > 0 &&
    post.categories.every(category => approved.has(category)) &&
    !hidden.has(post.id) &&
    !sensitive.test(post.title + " " + post.summary) &&
    !recruiting.test([post.title, ...post.categories].join(" "))
  ).sort((a, b) => b.date.localeCompare(a.date)).map(post => ({
    ...post,
    summary: post.summary.length > 300 ? post.summary.slice(0, 300).trimEnd() + "…" : post.summary,
  }));
}
