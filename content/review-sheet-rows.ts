import type { PublicReview, ReviewImage } from "./public-reviews";
import { reviewGroups } from "./review-groups";

export const sheetHeaders = [
  "후기 고유 ID", "등록일", "프로그램 대분류", "세부 프로그램명", "후기 유형", "참여 기수",
  "후기 제목", "후기 본문", "작성자 표시명", "이미지 주소", "원본 블로그 링크",
  "공개 동의 여부", "공개 여부", "대표 후기 여부", "표시 순서",
] as const;

const categoryLabels = {
  "book-writing": ["책쓰기 클래스"], writing: ["글쓰기 프로그램"], bookclub: ["독서 클래스"],
  growth: ["성장 클래스"], reading: ["독서논술"], published: ["출간", "출간 후기"],
};

const reviewTypes = {
  text: "text", "텍스트": "text", "텍스트 후기": "text",
  image: "image", "이미지": "image", "이미지 후기": "image",
  blog: "blog", "블로그": "blog", "블로그 후기": "blog",
  case: "case", "성장 사례": "case", "인터뷰": "case", "성장 사례 및 인터뷰": "case",
} as const;

const normalize = (value: string) => value.normalize("NFKC").trim();
const read = (value: unknown) => typeof value === "string" || typeof value === "number" ? String(value).trim() : "";

function publicUrl(value: string, allowLocal = false) {
  if (allowLocal && /^\/images\/[a-z0-9][a-z0-9/_.-]*$/i.test(value) && !value.includes("..")) return value;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch { /* An empty or malformed URL is not public content. */ }
}

function programPath(category: string, program: string) {
  if (category === "bookclub" && program === "online") return "/reading/online";
  if (category === "published") return "/book-writing/published";
  if (category === "book-writing" && program === "coauthor") return "/book-writing/coauthor";
  return "/" + category + "/" + program;
}

function reviewColumns(header: unknown) {
  if (!Array.isArray(header)) return undefined;

  const names = header.map(value => normalize(read(value)));
  const columns = sheetHeaders.map(name => names.indexOf(name));
  if (columns.some(index => index < 0) || sheetHeaders.some(name => names.indexOf(name) !== names.lastIndexOf(name))) return undefined;
  return columns;
}

export function reviewHeaderStatus(values: unknown) {
  const header = Array.isArray(values) && Array.isArray(values[0]) ? values[0] : [];
  const names = header.map(value => normalize(read(value)));
  const missing = sheetHeaders.flatMap((name, index) => names.includes(name) ? [] : [index + 1]);
  const duplicate = sheetHeaders.flatMap((name, index) => names.indexOf(name) === names.lastIndexOf(name) ? [] : [index + 1]);
  return {valid: Boolean(reviewColumns(header)), columns: names.length, missing, duplicate};
}

export function parseReviewRows(values: unknown): PublicReview[] {
  if (!Array.isArray(values)) return [];
  const [header, ...rows] = values;
  const columns = reviewColumns(header);
  if (!columns) return [];

  // A duplicate ID can include a revoked row. Exclude every occurrence.
  const idCounts = new Map<string, number>();
  for (const row of rows) {
    if (!Array.isArray(row)) continue;
    const id = read(row[columns[0]]);
    if (id) idCounts.set(id, (idCounts.get(id) ?? 0) + 1);
  }
  const reviews: PublicReview[] = [];
  for (const row of rows) {
    if (!Array.isArray(row)) continue;
    const [id, date, category, program, type, cohort, title, body, author, imageUrls, source, consent, visible, featured, rawOrder] =
      columns.map(index => read(row[index]));
    if (consent !== "Y" || visible !== "Y" || !id || idCounts.get(id) !== 1 || !title) continue;
    // Exact legacy guide/sample row: hide it from public review lists without modifying the owner's Sheet.
    if (normalize(title) === "실제 후기 내용을 반영한 제목" && normalize(body) === "카카오톡 후기 내용") continue;

    const group = reviewGroups.find(group => [group.slug, group.title, ...categoryLabels[group.slug]].some(label => normalize(label) === normalize(category)));
    const programId = group?.programs.find(([id, label]) => id === program || normalize(label) === normalize(program))?.[0];
    const kind = reviewTypes[normalize(type) as keyof typeof reviewTypes];
    if (!group || !programId || !kind) continue;

    const images: ReviewImage[] = imageUrls.split(/\r?\n/).flatMap(value => {
      const src = publicUrl(value.trim(), true);
      return src ? [{src, alt: title, width: 800, height: 600}] : [];
    });
    const blogUrl = publicUrl(source);
    const order = rawOrder && Number.isFinite(Number(rawOrder)) ? Number(rawOrder) : Number.MAX_SAFE_INTEGER;
    const entry = {id, category: group.slug, program: programId, programPath: programPath(group.slug, programId), title, body, author, cohort, date, order, featured: featured === "Y"};

    if (kind === "text" && body) reviews.push({...entry, type: kind});
    if (kind === "image" && images.length) reviews.push({...entry, type: kind, images});
    if (kind === "blog" && blogUrl) reviews.push({...entry, type: kind, images, blogUrl});
    if (kind === "case" && (body || images.length || blogUrl)) reviews.push({...entry, type: kind, images, blogUrl});
  }

  return reviews.sort((a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order || (b.date ?? "").localeCompare(a.date ?? ""));
}
