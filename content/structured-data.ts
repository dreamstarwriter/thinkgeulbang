import { canonicalUrl } from "./seo-origin";
import { site } from "./site";
import { author } from "./home";
import { authorDirectorships, authorCareer } from "./about";
import { catalog } from "./about-books";
import { publishedAuthorBooks } from "./published-authors";
import { blogFeeds, blogRoutes } from "./blog-feeds";
import { sectionMenus, sectionForPath, routes, applicationMenu } from "./routes";
import { growthClasses } from "./growth-classes";
import { readingCenterMetadata } from "./reading-center";
import { phone } from "./application-channels";

type Node = Record<string, unknown>;
const id = (fragment: string) => canonicalUrl("/#" + fragment);
const orgId = id("organization");
const personId = id("author");
const centerId = id("reading-center");
const websiteId = id("website");
const logo = canonicalUrl("/images/writing-brand-logo.png");
const orgRef = {"@id": orgId};
const personRef = {"@id": personId};
const centerRef = {"@id": centerId};

export const searchEntities: Node[] = [
  {"@type":"EducationalOrganization", "@id":orgId, name:site.name, url:canonicalUrl("/"), logo,
    description:site.description, sameAs:[blogFeeds.writing.home, blogFeeds.writing.instagram, blogFeeds.writing.threads]},
  {"@type":"Person", "@id":personId, name:author.name, url:canonicalUrl("/about/author"),
    image:canonicalUrl("/images/about/lee-hyunkyung.jpg"), jobTitle:authorDirectorships,
    description:authorCareer.join(" · "), worksFor:[orgRef,centerRef]},
  {"@type":"WebSite", "@id":websiteId, name:site.name, url:canonicalUrl("/"), inLanguage:"ko-KR", publisher:orgRef},
  // Use the exact address already published in the reading-center footer and directions.
  {"@type":["LocalBusiness","EducationalOrganization"], "@id":centerId, name:"생각글방 독서논술",
    url:canonicalUrl("/reading/about"), logo:canonicalUrl("/images/reading-center/brand-logo.png"),
    description:readingCenterMetadata.description, telephone:phone,
    address:{"@type":"PostalAddress",streetAddress:"경인로59길 8, 태영프라자 4층",addressLocality:"구로구",addressRegion:"서울특별시",addressCountry:"KR"},
    sameAs:[blogFeeds.reading.home, blogFeeds.reading.instagram, blogFeeds.reading.threads]},
];

const courseDescriptions: Record<string,string> = {
  "/book-writing/regular":"내 경험에서 책의 주제를 찾고 목차를 구성해 한 꼭지씩 씁니다. 집필과 퇴고부터 투고, 출간 준비까지 코칭합니다.",
  "/book-writing/free-class":"책쓰기의 첫걸음. 무료로 시작해 보세요.",
  "/writing/21-day":"21일 동안 꾸준히 글을 쓰며 글쓰기 습관을 만드는 프로그램입니다.",
  "/writing/one-sentence":"매일 기록하며 글쓰기 습관을 만드는 프로그램입니다.",
  "/writing/challenge":"주제에 맞게 쓰며 꾸준함을 키우는 실전 챌린지",
  "/writing/ebook":"내 경험과 지식을 전자책으로 출간하기",
  "/writing/brunch":"내 글을 세상과 나누는 브런치 작가 되기",
  "/reading/elementary":"책의 내용을 이해하고 자신의 질문과 생각을 짧은 글로 표현합니다.",
  "/reading/middle":"문학과 비문학을 깊이 읽고 근거를 들어 설명하고 주장하는 글을 씁니다.",
  "/reading/online":"읽고 생각을 나누고 자신의 생각을 글로 표현하는 온라인 독서논술",
  "/bookclub/family":"엄마와 아이가 함께 독서 습관을 기르는 독서 클래스",
  ...Object.fromEntries(growthClasses.map(x=>[x.path,x.description])),
};
const realPages = new Set([
  "/","/site-map","/apply","/contact",
  ...sectionMenus.flatMap(s=>s.children.map(x=>x.path)),
  ...Object.keys(courseDescriptions),
]);
const routeTitle = (path: string) =>
  path === "/site-map" ? "사이트맵" :
  sectionMenus.flatMap(s=>s.children).find(x=>x.path===path)?.title ??
  applicationMenu.find(x=>x.path===path)?.title ??
  routes.find(r=>r.path===path)?.title ?? site.name;

function breadcrumbs(path:string): Node {
  const section = sectionForPath(path);
  const first = section?.children[0]?.path;
  const trail = [{"name":"홈","item":canonicalUrl("/")}];
  // The first child is the real landing URL for parent menus that redirect.
  if (section && first && first!==path) {
    const parent = section.path==="/about" ? "/about" : first;
    if (parent!==path) trail.push({name:section.title,item:canonicalUrl(parent)});
  }
  trail.push({name:routeTitle(path),item:canonicalUrl(path)});
  return {"@type":"BreadcrumbList","@id":canonicalUrl(path+"#breadcrumb"),
    itemListElement:trail.map((x,i)=>({"@type":"ListItem",position:i+1,...x}))};
}

function bookNode(book: typeof catalog[number]): Node {
  return {"@type":"Book","@id":id("book-"+book.id), name:book.title,
    ...(book.cover ? {image:canonicalUrl(book.cover)} : {}),
    ...(book.buyUrl ? {url:book.buyUrl} : {}),
    ...(book.categories.some(c=>c==="personal"||c==="coauthor"||c==="ebook") ? {author:personRef} : {})};
}

export function pageStructuredData(path: string): object | null {
  if (!realPages.has(path)) return null;
  const section = sectionForPath(path);
  if (section?.path===path && section.children[0]?.path!==path) return null;
  const url=canonicalUrl(path);
  const blog=blogRoutes.find(x=>x.path===path);
  const group=path.startsWith("/reading/") && path!=="/reading/online" ? centerRef : orgRef;
  const page:Node={"@type": blog || path==="/about/books" || path==="/book-writing/published" ? "CollectionPage" : "WebPage",
    "@id":url+"#webpage", url, name:path==="/" ? site.name : routeTitle(path), inLanguage:"ko-KR",
    isPartOf:{"@id":websiteId}, about:group};
  const includePerson = path === "/" || path.startsWith("/about") || path === "/book-writing/published";
  const includeCenter = path === "/" || path.startsWith("/reading/") || includePerson;
  const graph:Node[] = [...searchEntities.filter(node => (node["@id"]!==personId && node["@id"]!==centerId) || (includePerson && node["@id"]===personId) || (includeCenter && node["@id"]===centerId)).map(node => {
    if(node["@id"]===centerId && (!path.startsWith("/reading/") || path==="/reading/online")) {
      const {address,telephone,...publicSummary}=node; return {...publicSummary,"@type":"EducationalOrganization"};
    }
    return node;
  }),page];
  if(path!=="/") {
    const crumb=breadcrumbs(path);
    page.breadcrumb={"@id":crumb["@id"]};
    graph.push(crumb);
  }
  if(path==="/about/author") page.mainEntity=personRef;
  if(path==="/reading/about" || path==="/reading/consultation") page.mainEntity=centerRef;
  const description=courseDescriptions[path];
  if(description) {
    const course:Node={"@type":"Course","@id":url+"#course",name:routeTitle(path),description,url,provider:group};
    page.mainEntity={"@id":course["@id"]};
    graph.push(course);
  }
  if(path==="/about/books" || path==="/book-writing/published") {
    const selected=path==="/about/books" ? catalog : catalog.filter(b=>publishedAuthorBooks.some(p=>p.catalogId===b.id));
    const books=selected.map(bookNode);
    const list:Node={"@type":"ItemList","@id":url+"#books",itemListElement:books.map((b,i)=>({"@type":"ListItem",position:i+1,item:{"@id":b["@id"]}}))};
    page.mainEntity={"@id":list["@id"]};graph.push(list,...books);
  }
  if(blog) page.description=blogFeeds[blog.key].description;
  return {"@context":"https://schema.org","@graph":graph};
}
