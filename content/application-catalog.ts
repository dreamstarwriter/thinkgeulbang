import { classApplicationLinks } from "./book-writing-class";
import { bookClubPath, bookClubSessions } from "./bookclub";
import { ebookClassTerms } from "./ebook-class";
import { geulplusApplicationUrl } from "./geulplus-class";
import { readingConsultationPath } from "./reading-center";
import { geulplusPath, writingJourneyPath } from "./routes";
import { seasonalPath, type SeasonalClass } from "./seasonal-classes";
import { programs } from "./site";
import { challenges } from "./writing-challenge";
import { journeyApplicationUrl } from "./writing-journey";
import { consultationForm } from "./application-channels";
import { coauthorApplicationUrl, coauthorPath } from "./coauthor-project";

export const applicationGroups = ["책쓰기 클래스", "글쓰기 프로그램", "성장 클래스", "독서 클래스", "생각글방 독서논술"] as const;
export type ApplicationGroup = typeof applicationGroups[number];
export const applicationColumns = ["프로그램 ID", "프로그램명", "분류", "모집 상태", "신청 URL", "안내 URL", "공개 여부", "노출 순서"] as const;
export const dateColumns = ["모집 시작일", "모집 마감일"] as const;
export const contactColumns = ["문의 URL", "모집 알림 URL"] as const;
type Status = "상시 문의" | "상담 후 등록" | "상시 모집" | "모집 중" | "모집 예정" | "모집 마감";
export type Registration = {
  id: string;
  name: string;
  group: ApplicationGroup;
  path: string;
  status: Status;
  url?: string;
  notice?: string;
  inquiry?: string;
  alertUrl?: string;
  visible: boolean;
  order: number;
  managed?: boolean;
  opens?: string;
  ends?: string;
};

const currentClub = [...bookClubSessions].sort((a, b) => Date.parse(b.startsAt) - Date.parse(a.startsAt)).find(session => session.status === "open");
const [books, writing, growth, reading, center] = applicationGroups;

function entry(id: string, group: ApplicationGroup, name: string, path: string, url?: string | null, notice?: string): Registration {
  // A dated form can still accept responses after the course has started.
  let status: Status = "상시 모집";
  if (id === "challenge-30") status = "모집 마감";
  if (id === "challenge-100" || id === "seasonal" || id === "bookclub") status = "모집 예정";
  return {id, group, name, path, status, url: url || undefined, notice, visible: true, order: 0};
}

// Keep the existing course content as the default source of application links.
export const applicationDefaults: Registration[] = [
  entry("free-class", books, "책쓰기 무료 특강", "/book-writing/free-class", classApplicationLinks.freeClass),
  entry("regular", books, "책쓰기 정규과정", "/book-writing/regular", classApplicationLinks.regular),
  {...entry("coauthor", books, "공저 프로젝트", coauthorPath), status: "모집 예정" as const, inquiry: coauthorApplicationUrl},
  entry("journey", writing, "쓰다 보면 작가", writingJourneyPath, journeyApplicationUrl),
  entry("ebook", writing, "전자책 출간 과정", "/writing/ebook", ebookClassTerms.applicationUrl),
  entry("brunch", writing, "브런치 작가 도전", "/writing/brunch", programs.find(p => p.path === "/writing/brunch")?.applicationUrl),
  entry("one-sentence", writing, "1일 1문장", "/writing/one-sentence"),
  ...challenges.map(item => entry("challenge-" + item.days, writing, "글쓰기 챌린지 · " + item.days + "일", "/writing/challenge", item.applicationUrl)),
  entry("self-development", growth, "자기계발 강의", "/growth/self-development"),
  entry("ai", growth, "AI 활용 클래스", "/growth/ai"),
  entry("family", reading, "엄마와 아이 독서클래스", "/bookclub/family"),
  entry("geulplus", reading, "글플러스 온라인 독서논술", geulplusPath, geulplusApplicationUrl),
  entry("bookclub", reading, "생각글방 북클럽", bookClubPath, currentClub?.applicationUrl, currentClub?.announcementUrl),
  entry("consultation", center, "초등·중등 정규반 상담", readingConsultationPath, consultationForm),
  entry("seasonal", center, "방학 특강 신청", seasonalPath),
].map((program, index) => ({...program, order: (index + 1) * 10}));

// Each class keeps its own form. Its last class day is an upper bound, not an inferred opening date.
export function seasonalRegistration(program: Registration, item: SeasonalClass, today = koreanDay()): Registration {
  const year = item.season.match(/\b(20\d{2})/)?.[1];
  const last = item.period.match(/(?:(20\d{2})[.\/-])?(\d{1,2})[.\/-](\d{1,2})\s*$/);
  let ends: string | undefined;
  if (last && (last[1] || year)) {
    try {
      ends = parseDay([last[1] || year, last[2].padStart(2,"0"), last[3].padStart(2,"0")].join("-"));
    } catch { /* An unknown end date cannot enable a form. */ }
  }
  if (item.status === "마감" || (ends && today > ends)) return {...program, status: "모집 마감"};
  if (program.managed) return program;
  const course: Registration = {...program, name: item.name, url: item.application || undefined, ends,
    status: item.status};
  return {...course, status: recruitmentStatus(course, today)};
}

export function applySeasonalInfo(program: Registration, items: readonly SeasonalClass[]): Registration {
  if (program.managed) return program;
  const courses = items.map(item => seasonalRegistration(program, item));
  const open = courses.filter(item => item.status === "모집 중");
  if (open.length) {
    const links = new Set(open.map(item => item.url));
    if (links.size === 1 && open[0].url) return {...program, status: "모집 중", ends: open.map(x => x.ends).sort().at(-1), url: open[0].url};
    return {...program, status: "상시 모집", url: seasonalPath};
  }
  if (items.length && courses.every(item => item.status === "모집 마감")) return {...program, status: "모집 마감"};
  return {...program, notice: undefined};
}

// Reject a malformed link independently, keeping the other channels and actual status.
function optionalLink(raw: string, parse = safeUrl) {
  try {
    return parse(raw);
  } catch {
    return undefined;
  }
}

function inquiryUrl(raw: string) {
  if (/^(?:tel|sms):\+?[0-9-]{7,20}$/.test(raw) || /^mailto:[^\s?@]+@[^\s?@]+\.[^\s?@]+$/.test(raw)) return raw;
  return safeUrl(raw);
}

function safeUrl(raw: string) {
  if (!raw) return undefined;
  if (/[\\\\\u0000-\u001f]/.test(raw)) throw new Error("Invalid link");
  if (/^\/(?!\/)[a-zA-Z0-9/_-]*(?:[?#][^\s\\]*)?$/.test(raw)) return raw;
  const url = new URL(raw);
  if (url.protocol !== "https:" || url.username || url.password) throw new Error("Invalid application URL");
  return url.href;
}

export function readApplicationRows(data: unknown): Registration[] {
  if (!Array.isArray(data) || !Array.isArray(data[0]) || !applicationColumns.every((col, i) => col === String(data[0][i]).trim())) {
    throw new Error("Invalid application headers");
  }
  const header = data[0].map((cell: unknown) => String(cell ?? "").trim());
  const dated = dateColumns.every((col,i) => header[8+i] === col ||
    (i === 1 && ["모집 종료일", "종료일"].includes(header[9])));
  if (!dated && header.slice(8).some(Boolean)) throw new Error("Invalid date headers");
  const inquiryColumn = header.indexOf(contactColumns[0],10);
  const alertColumn = header.indexOf(contactColumns[1],10);
  const records = new Map(applicationDefaults.map(entry => [entry.id, entry]));
  const seen = new Set<string>();
  for (const row of data.slice(1)) {
    if (!Array.isArray(row)) throw new Error("Invalid registration row");
    const [id, name, group, status, url, notice, visible, order] = applicationColumns.map((_, i) => String(row[i] ?? "").trim());
    const base = records.get(id);
    if (!base) continue;
    if (seen.has(id) || visible !== "Y") {
      seen.add(id);
      records.set(id, {...base, visible: false, managed: true});
      continue;
    }
    seen.add(id);
    if (!name || !applicationGroups.some(value => value === group) ||
      (status !== "상담 후 등록" && status !== "상시 문의" && status !== "상시 모집" && status !== "모집 중" && status !== "모집 예정" && status !== "모집 마감")) {
      records.set(id, {...base, visible: false, managed: true});
      continue;
    }
    try {
      const [opens, ends] = dateColumns.map((_, i) => dated ? parseDay(String(row[8+i] ?? "").trim()) : undefined);
      if (opens && ends && ends < opens) throw new Error("Invalid date order");
      records.set(id, {...base, name, group: group as ApplicationGroup, status, opens, ends,
        url: optionalLink(url), notice: optionalLink(notice), managed: true,
        inquiry: optionalLink(String(row[inquiryColumn] ?? "").trim(), inquiryUrl),
        alertUrl: optionalLink(String(row[alertColumn] ?? "").trim()),
        order: order && Number.isFinite(Number(order)) ? Number(order) : base.order});
    } catch {
      records.set(id, {...base, status: "모집 예정", url: undefined, notice: undefined, managed: true});
    }
  }
  // A removed management row must not reactivate its old form.
  return [...records.values()].map(item => !seen.has(item.id) && item.id !== "seasonal"
    ? {...item, visible: false, managed: true} : item).sort((a,b) => a.order - b.order);
}

function parseDay(value: string) {
  if (!value) return undefined;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || new Date(value).toISOString().slice(0,10) !== value) {
    throw new Error("Expected YYYY-MM-DD");
  }
  return value;
}

export function koreanDay(now = Date.now()) {
  return new Date(now + 9 * 3600000).toISOString().slice(0,10);
}

export function recruitmentStatus(program: Registration, today: string): Status {
  if (program.status === "모집 마감" || (program.ends && today > program.ends)) return "모집 마감";
  if (program.opens && today < program.opens) return "모집 예정";
  if (program.status === "모집 중" && !program.ends) return "모집 예정";
  return program.status;
}

export function registrationAction(program: Registration, today = koreanDay()) {
  if (!program.visible) return null;
  const status = recruitmentStatus(program, today);
  const inquiry = program.inquiry || "/contact#program-inquiry";
  const display = status === "상시 모집" && !program.url ? "상시 문의" : status;
  if (status === "모집 마감") return {status: display, label: "다음 기수 문의", href: inquiry, outline: true};
  if (status === "모집 예정") {
    return program.alertUrl && program.alertUrl !== program.url && program.alertUrl !== program.path
      ? {status: display, label: "모집 알림 신청", href: program.alertUrl, outline: true}
      : {status: display, label: "문의하기", href: inquiry, outline: true};
  }
  if (status === "상담 후 등록" || program.id === "consultation") {
    return {status: display, label: "상담 신청", href: program.url || inquiry, outline: false};
  }
  if (status !== "상시 문의" && program.url) return {status: display, label: "신청하기", href: program.url, outline: false};
  return {status: display, label: "문의하기", href: inquiry, outline: false};
}
