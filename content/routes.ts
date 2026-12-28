import { blogRoutes } from "./blog-feeds";
import { boardPaths } from "@/lib/boards/model";
import { aboutNavigation } from "./about";
import { reviewGroups } from "./review-groups";
import { programGroups } from "./site";
import { classicsBookClubPath } from "./classics-bookclub";

export const writingJourneyPath = "/writing/21-day";
export const geulplusPath = "/reading/online";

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
  { path: "/bookclub", title: "독서 클래스", children: [
    { path: "/bookclub/family", title: "엄마와 아이 독서클래스" },
    { path: geulplusPath, title: "글플러스 온라인 독서논술" },
    { path: "/bookclub/adult", title: "생각글방 북클럽" },
    { path: classicsBookClubPath, title: "북적북적 북클럽" },
  ] },
  group("/reading", "독서논술", [
    ["about", "생각글방 독서논술 소개"],
    ["elementary", "초등 독서논술"],
    ["middle", "중등 독서논술"],
    ["special", "방학 특강"],
    ["reviews", "수업 후기 및 성장 사례"],
    ["consultation", "상담 및 등록 안내"],
  ]),
  group("/blog", "블로그", [["writing","글쓰기 칼럼"],["book-writing","책쓰기 이야기"],["reading","독서교육 이야기"],["news","모집 및 연구소 소식"]]),
  group("/resources", "무료 자료", [["ebook-guide","전자책으로 글쓰기 연습하는 법"],["book-topic","내 책 주제 찾기 워크시트"],["diagnosis","우리 아이 글쓰기 진단"],["community","카톡 예비작가방"]]),
];

export const applicationMenu: Route[] = [
  { path: "/apply", title: "프로그램 신청" },
  { path: "/consultation", title: "상담 신청" },
  { path: "/reading/consultation", title: "독서논술 상담" },
  { path: "/contact", title: "강의 및 협업 문의" },
];

export const admissions: Route[] = [
  { path: "/apply", title: "프로그램 신청" },
  { path: "/consultation", title: "상담 신청" },
  { path: "/contact", title: "강의 및 협업 문의" },
  { path: "/faq", title: "자주 묻는 질문" },
  { path: "/refund", title: "교육비 반환 기준" },
  { path: "/privacy", title: "개인정보처리방침" },
  { path: "/terms", title: "이용약관" },
];

export const writingJourneyRoute = { path: writingJourneyPath, title: "쓰다 보면 작가" };
const writingMenuPaths = [writingJourneyPath, "/writing/ebook", "/writing/brunch", "/writing/one-sentence", "/writing/challenge"];

export const sectionMenus = sections.filter(section => section.path !== "/resources").map(section => {
  const children = section.children ?? [];
  if (section.path === "/blog") return {path:"/news", title:"소식·자료", children:[...boardPaths,...blogRoutes]};
  if (section.path === "/about") {
    return {...section, children: aboutNavigation.map(({href, label}) => ({path: href, title: label}))};
  }
  if (section.path === "/writing") {
    const courses = [writingJourneyRoute, ...children];
    return {...section, children: writingMenuPaths.flatMap(path => courses.filter(course => course.path === path))};
  }
  if (section.path === "/reviews") {
    return {...section, children: [
      ...children,
      ...reviewGroups.filter(group => !children.some(child => child.path === "/reviews/" + group.slug))
        .map(group => ({path: "/reviews/" + group.slug, title: group.title})),
    ]};
  }
  return {...section, children};
});

export function sectionForPath(path: string) {
  return sectionMenus.find(section => section.children.some(child => child.path === path || (child.path.startsWith("/news/") && path.startsWith(child.path + "/"))))
    ?? sectionMenus.find(section => section.path === path || path.startsWith(section.path + "/"));
}

const extraReviewRoutes = reviewGroups.filter(group => ["bookclub", "growth", "reading"].includes(group.slug)).map(group => ({path: "/reviews/" + group.slug, title: group.title}));
export const routes = [...sections.flatMap(section => [section, ...section.children ?? []]), writingJourneyRoute, ...extraReviewRoutes, ...blogRoutes, ...boardPaths, {path:"/news",title:"소식·자료"}, ...admissions];
