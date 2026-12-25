export const seasonalPath = "/reading/special";
export const seasonalTitle = "신도림 초등·중등 방학 특강 | 생각글방 독서논술";
export const seasonalDescription = "신도림 생각글방 독서논술의 방학 특강 일정, 학년별 대상, 교재와 신청 방법을 안내합니다.";

export const seasonalColumns = [
  "특강 ID", "모집 시즌", "특강명", "대상 학년", "수업 기간", "요일 및 시간", "수업 횟수",
  "교재명", "교재 이미지 URL", "수업 내용", "휴강 및 보강 안내", "신청 링크", "모집 상태", "공개 여부", "노출 순서",
] as const;

export type SeasonalClass = {
  id: string;
  season: string;
  name: string;
  audience: string;
  period: string;
  times: string;
  sessions: string;
  books: string;
  image: string;
  description: string;
  notice: string;
  application: string;
  status: "모집 중" | "마감" | "모집 예정";
};

function httpsUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}

export function parseSeasonalClasses(values: unknown): SeasonalClass[] {
  if (!Array.isArray(values) || !Array.isArray(values[0])) throw new Error("sheet_headers");
  const headers = values[0].map(cell => String(cell ?? "").trim());
  if (!seasonalColumns.every((label, index) => headers[index] === label)) throw new Error("sheet_headers");

  const seen = new Set<string>();
  const items: { entry: SeasonalClass; order: number }[] = [];
  for (const row of values.slice(1)) {
    if (!Array.isArray(row)) continue;
    const [id, season, name, audience, period, times, sessions, books, image, description, notice, application, status, published, order]
      = seasonalColumns.map((_, index) => String(row[index] ?? "").trim());
    if (published.toUpperCase() !== "Y" || !id || !season || !name || seen.has(id)) continue;
    if (status !== "모집 중" && status !== "마감" && status !== "모집 예정") continue;
    seen.add(id);
    items.push({
      entry: { id, season, name, audience, period, times, sessions, books,
        image: /^\/images\/seasonal\/(history-a|history-b|world-history|classics|grammar)\.webp$/.test(image) ? image : httpsUrl(image),
        description, notice, status, application: status === "모집 중" ? httpsUrl(application) : "" },
      order: order && Number.isFinite(Number(order)) ? Number(order) : Number.MAX_SAFE_INTEGER,
    });
  }
  return items.sort((a, b) => a.order - b.order).map(({ entry }) => entry);
}

const apply = "https://m.site.naver.com/2mYy9";
const winter = "2027 겨울방학 특강";
const imageRoot = "/images/seasonal/";

export const winterClasses = parseSeasonalClasses([
  seasonalColumns,
  ["winter-2027-history-a", winter, "한국사 특강 A", "예비 초4~예비 중1", "1/11~1/27", "월·수 09:00~10:30 (80~90분)", "6회", "EBS 스토리 한국사 1·2", imageRoot + "history-a.webp", "", "", apply, "모집 중", "Y", 1],
  ["winter-2027-history-b", winter, "한국사 특강 B", "예비 초5~예비 중1", "1/12~1/28", "화·목 10:00~11:30 (80~90분)", "6회", "용선생 교과서 한국사 1·2", imageRoot + "history-b.webp", "", "", apply, "모집 중", "Y", 2],
  ["winter-2027-world", winter, "세계사 특강", "예비 초6~예비 중1", "2/1~2/24", "월·수 09:00~10:30 (80~90분)", "8회", "용선생 교과서 세계사 1·2", imageRoot + "world-history.webp", "", "설 연휴 보강 2/8 → 2/5 · 2/10 → 2/12", apply, "모집 중", "Y", 3],
  ["winter-2027-classics", winter, "고전인문논술 글쓰기 특강", "예비 초4~예비 중1", "1/12~1/28", "화·목 11:30~12:40 (70분)", "6회", "안네의 일기 · 오디세이아", imageRoot + "classics.webp", "독서감상문 2편 · 논설문 · 설명문 · 편지 · 논술문", "", apply, "모집 중", "Y", 4],
  ["winter-2027-grammar", winter, "문법·개념어 특강", "예비 초5~예비 중2", "1/9~2/13", "토요일 10:00~11:00 (60분)", "4회", "빠작 중학 국어 첫 문법 · 중1 교과서 개념 한자", imageRoot + "grammar.webp", "", "1/16, 2/6 휴강", apply, "모집 중", "Y", 5],
]);
