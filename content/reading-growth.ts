import type { PublicReview } from "./public-reviews";
import { parseReviewRows, sheetHeaders } from "./review-sheet-rows";

const growthBase = ["자료 ID", "등록일", "학생 학년", "제목"] as const;

export const readingTabs = {
  reviews: { name: "독서논술 후기", columns: ["후기 고유 ID", "등록일", "세부 프로그램명", "후기 유형", "후기 제목", "후기 본문", "작성자 표시명", "이미지 주소", "원본 블로그 링크", "공개 동의 여부", "공개 여부", "노출 순서"] },
  cases: { name: "글쓰기 성장 사례", columns: [...growthBase, "지도 전 이미지 URL", "지도 후 이미지 URL", "성장 포인트", "원장 지도 의견", "공개 동의 여부", "공개 여부", "노출 순서"] },
  reports: { name: "성장 리포트", columns: [...growthBase, "리포트 이미지 URL", "공개용 요약", "공개 동의 여부", "공개 여부", "노출 순서"] },
} as const;

export function parseReadingTab(tab: keyof typeof readingTabs, values: unknown): PublicReview[] {
  if (!Array.isArray(values) || !Array.isArray(values[0])) throw new Error("sheet_headers");
  const names = values[0].map(value => String(value ?? "").trim());
  const columns = readingTabs[tab].columns.map(name => names.indexOf(name));
  if (columns.some(index => index < 0) || readingTabs[tab].columns.some(name => names.indexOf(name) !== names.lastIndexOf(name))) throw new Error("sheet_headers");
  const rows: unknown[][] = values.slice(1).filter(Array.isArray).map(row => columns.map(index => String(row[index] ?? "").trim()));
  if (tab === "reviews") {
    return parseReviewRows([sheetHeaders, ...rows.map(([id, date, program, kind, title, body, author, image, link, consent, visible, order]) =>
      [id, date, "독서논술", program, kind, "", title, body, author, image, link, consent, visible, "N", order])]);
  }
  const parsed = parseReviewRows([sheetHeaders, ...rows.map(row => {
    const [id, date, grade, title, image] = row;
    const [, , , , , after, growth, opinion, caseConsent, caseVisible, caseOrder] = row;
    const [, , , , , summary, reportConsent, reportVisible, reportOrder] = row;
    const images = tab === "cases" && image && after ? [image, after].join("\n") : tab === "reports" ? image : "";
    const body = tab === "cases" ? [growth && "성장 포인트\n" + growth, opinion && "원장 지도 의견\n" + opinion].filter(Boolean).join("\n\n") : summary;
    return [id, date, "독서논술", "elementary", "이미지", /^(초등 [1-6]학년|중등 [1-3]학년)$/.test(String(grade)) ? grade : "", title, body, "", images, "",
      tab === "cases" ? caseConsent : reportConsent, tab === "cases" ? caseVisible : reportVisible, "N", tab === "cases" ? caseOrder : reportOrder];
  })]);
  return parsed.flatMap(item => {
    if (item.type !== "image" || item.images.length !== (tab === "cases" ? 2 : 1)) return [];
    const labels = tab === "cases" ? ["지도 전 글쓰기", "지도 후 글쓰기"] : ["성장 리포트"];
    return [{...item, program: "", images: item.images.map((photo, index) => ({...photo, alt: item.title + " · " + labels[index]}))}];
  });
}
