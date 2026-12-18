import { reviewGroups } from "./review-groups";
import { programGroups } from "./site";

export const writingJourneyPath = "/writing/21-day";

export type Route = { path: string; title: string; summary?: string };
export type Section = Route & { children?: Route[] };

function group(path: string, title: string, pages: [string, string][]): Section {
  return { path, title, children: pages.map(([slug, title]) => ({ path: path + "/" + slug, title })) };
}

export const sections: Section[] = [
  group("/about", "생각글방", [["author","대표 작가 소개"],["books","저서 소개"],["lecture","강의 및 특강 의뢰"]]),
  group("/book-writing", "책쓰기 클래스", [["regular","책쓰기 정규과정"],["free-class","책쓰기 무료 특강"],["published","수강생 출간 사례"]]),
  group("/writing", "글쓰기 프로그램", [["coauthor","공저 프로젝트"], ...programGroups.map(({path,title}): [string,string] => [path.split("/").at(-1)!,title]),["one-sentence","1일 1문장"],["challenge","글쓰기 챌린지"],["ebook","전자책 출간 과정"],["brunch","브런치 작가 도전"]]),
  group("/growth", "성장 클래스", [["self-development","자기계발 강의"],["ai","AI 활용 클래스"]]),
  group("/reviews", "수강 후기", [["book-writing","책쓰기 수강 후기"],["writing","글쓰기 수강 후기"],["published","출간 후기 및 인터뷰"]]),
  group("/bookclub", "독서 모임", [["adult","생각글방 북클럽"],["family","엄마와 아이 독서 클래스"]]),
  group("/reading", "독서논술", [["about","수업 소개"],["elementary","초등 독서논술"],["middle","중등 독서논술"],["curriculum","학년별 커리큘럼"],["online","글플러스 온라인 글쓰기"],["global","해외 수강 안내"],["special","방학 특강"],["schedule","시간표 및 교육비"],["growth","학부모 성장 리포트"],["reviews","독서논술 후기"],["consultation","글쓰기 진단 및 상담"],["location","오시는 길"]]),
  group("/blog", "블로그", [["writing","글쓰기 칼럼"],["book-writing","책쓰기 이야기"],["reading","독서교육 이야기"],["news","모집 및 연구소 소식"]]),
  group("/resources", "무료 자료", [["ebook-guide","전자책 쓰는 법 A to Z"],["book-topic","내 책 주제 찾기 워크시트"],["diagnosis","우리 아이 글쓰기 진단"],["community","카톡 예비작가방"]]),
];

export const admissions: Route[] = [
  { path: "/programs", title: "모집 중인 프로그램" },
  { path: "/apply", title: "프로그램 신청" },
  { path: "/contact", title: "상담 및 문의" },
  { path: "/faq", title: "자주 묻는 질문" },
  { path: "/refund", title: "교육비 반환 기준" },
  { path: "/privacy", title: "개인정보처리방침" },
  { path: "/terms", title: "이용약관" },
];

export const writingJourneyRoute = { path: writingJourneyPath, title: "쓰다 보면 작가" };
const extraReviewRoutes = reviewGroups.filter(group => ["bookclub", "growth", "reading"].includes(group.slug)).map(group => ({path: "/reviews/" + group.slug, title: group.title}));
export const routes = [...sections.flatMap(section => [section, ...section.children ?? []]), writingJourneyRoute, ...extraReviewRoutes, ...admissions];
