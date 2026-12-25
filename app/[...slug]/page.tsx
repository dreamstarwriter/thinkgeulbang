import { ApplicationContact } from "@/components/application-contact";
import { BlogFeedPage } from "@/components/blog-feed-page";
import { blogFeeds, blogRoutes } from "@/content/blog-feeds";
import { ReadingConsultation } from "@/components/reading-consultation";
import { ReadingGrowth } from "@/components/reading-growth";
import { SeasonalReading } from "@/components/seasonal-reading";
import { seasonalDescription, seasonalPath, seasonalTitle } from "@/content/seasonal-classes";
import { MiddleReading, middleReadingMetadata, middleReadingPath } from "@/components/middle-reading";
import { ElementaryReading, elementaryReadingMetadata, elementaryReadingPath } from "@/components/elementary-reading";
import { ReadingCenter } from "@/components/reading-center";
import { readingCenterMetadata, readingCenterPath } from "@/content/reading-center";
import { ReviewPage, ProgramReviewList } from "@/components/review-page";
import { reviewGroups } from "@/content/review-groups";
import Link from "next/link";
import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WritingJourney } from "@/components/writing-journey";
import { OneSentence } from "@/components/one-sentence";
import { WritingChallenge } from "@/components/writing-challenge";
import { challengeMetadata } from "@/content/writing-challenge";
import { EbookClass } from "@/components/ebook-class";
import { BrunchProgram, brunchProgram } from "@/components/brunch-program";
import { ebookMetadata } from "@/content/ebook-class";
import { writingJourneyMetadata } from "@/content/writing-journey";
import { AboutDetail } from "@/components/about-detail";
import { BookWritingClass } from "@/components/book-writing-class";
import { FreeBookWritingClass } from "@/components/free-book-writing-class";
import { PublishedAuthors } from "@/components/published-authors";
import { FamilyReadingClass } from "@/components/family-reading-class";
import { GeulplusClass } from "@/components/geulplus-class";
import { BookClub } from "@/components/bookclub";
import { bookClubMetadata, bookClubPath } from "@/content/bookclub";
import { geulplusMetadata } from "@/content/geulplus-class";
import { geulplusPath, routes, sectionForPath, sections, writingJourneyPath } from "@/content/routes";
import { metadataFor } from "@/content/metadata";
import { growthClasses } from "@/content/growth-classes";
import { PersonalGrowthClass } from "@/components/personal-growth-class";
import { AiGrowthClass } from "@/components/ai-growth-class";
import { programGroups, programs, resources, site } from "@/content/site";

type Props = {params: Promise<{slug:string[]}>; searchParams: Promise<{q?: string | string[]; page?: string | string[]}>};
const pathOf = (slug: string[]) => "/" + slug.join("/");
export const dynamicParams = false;

export function generateStaticParams() {
  return routes.map(route => ({slug:route.path.slice(1).split("/")}));
}

export async function generateMetadata({params}: Props) {
  const path = pathOf((await params).slug);
  const route = routes.find(item => item.path === path);
  if (!route) return {};
  if (path === "/apply" || path === "/contact") return metadataFor(path, (path === "/apply" ? "신청 및 문의" : "강의 및 협업 문의") + " | " + site.name, "생각글방의 프로그램 신청, 독서논술 상담, 강의와 협업 문의를 안내합니다.");
  const blog = blogRoutes.find(entry => entry.path === path);
  if (blog) return metadataFor(path, blog.title, blogFeeds[blog.key].description);
  if (path === "/reading/consultation") return metadataFor(path, "신도림 독서논술 상담 및 등록 안내 | 생각글방 독서논술", "신도림 생각글방 독서논술의 상담, 읽기·쓰기 진단 및 등록 절차를 안내합니다.");
  if (path === "/reading/reviews") return metadataFor(path, "신도림 독서논술 수업 후기 및 성장 사례 | 생각글방", "생각글방 독서논술 수업 후기와 학생 글쓰기 성장 사례를 소개합니다.");
  if (path === seasonalPath) return metadataFor(path, seasonalTitle, seasonalDescription);
  if (path === middleReadingPath) return metadataFor(path, middleReadingMetadata.title, middleReadingMetadata.description);
  if (path === elementaryReadingPath) return metadataFor(path, elementaryReadingMetadata.title, elementaryReadingMetadata.description);
  if (path === readingCenterPath) return metadataFor(path, readingCenterMetadata.title, readingCenterMetadata.description);
  if (path === bookClubPath) {
    return metadataFor(path, bookClubMetadata.title, bookClubMetadata.description);
  }
  if (path === geulplusPath) {
    return {...metadataFor(path, geulplusMetadata.title, geulplusMetadata.description), robots:{index:false,follow:true}};
  }
  if (path === "/writing/brunch") {
    return {...metadataFor(path, brunchProgram.title + " | " + site.name, brunchProgram.description), robots:{index:false,follow:true}};
  }
  if (path === "/writing/ebook") {
    return {...metadataFor(path, ebookMetadata.title, ebookMetadata.description), robots:{index:false,follow:true}};
  }
  if (path === "/writing/challenge") {
    return {...metadataFor(path, challengeMetadata.title, challengeMetadata.description), robots:{index:false,follow:true}};
  }
  if (path === writingJourneyPath) {
    return {...metadataFor(path, writingJourneyMetadata.title, writingJourneyMetadata.description), robots:{index:false,follow:true}};
  }
  if (path === "/writing/one-sentence") {
    return {...metadataFor(path,"1일 1문장 – 나를 쓰는 일주일 | " + site.name,"7일 동안 매일 한 문단씩 자신의 생각과 일상을 글로 표현하는 생각글방 온라인 글쓰기 입문 프로그램입니다."),robots:{index:false,follow:true}};
  }
  const routeTitle = route.title;
  const summary = [...programs, ...programGroups, ...growthClasses].find(entry => entry.path === path)?.description ?? resources.find(entry => entry.path === path)?.description ?? routeTitle + " 안내 · 생각글방 글쓰기연구소";
  return {...metadataFor(path,routeTitle + " | " + site.name,summary),robots:{index:growthClasses.some(entry => entry.path === path),follow:true}};
}

export default async function RoutePage({params, searchParams}: Props) {
  const path = pathOf((await params).slug);
  const route = routes.find(item => item.path === path);
  if (!route) notFound();
  if (path === "/apply" || path === "/contact") return <ApplicationContact lecture={path === "/contact"} />;
  const blog = blogRoutes.find(entry => entry.path === path);
  if (blog) return <BlogFeedPage feedKey={blog.key} query={await searchParams} />;
  const section = sectionForPath(path);
  const firstChild = section?.children[0]?.path;
  if (section?.path === path && firstChild && firstChild !== path) permanentRedirect(firstChild);
  if (path === "/reading/reviews") return <ReadingGrowth />;
  const reviewGroup = reviewGroups.find(group => path === "/reviews/" + group.slug);
  if (reviewGroup) return <ReviewPage group={reviewGroup} />;
  if (path === readingCenterPath) return <ReadingCenter />;
  if (path === "/reading/consultation") return <ReadingConsultation />;
  if (path === seasonalPath) return <SeasonalReading />;
  if (path === middleReadingPath) return <MiddleReading />;
  if (path === elementaryReadingPath) return <ElementaryReading />;
  if (path === "/about" || path.startsWith("/about/")) return <AboutDetail path={path} />;

  const program = programs.find(item => item.path === path);
  if (path === "/book-writing/regular") return <BookWritingClass />;
  if (path === "/book-writing/free-class") return <FreeBookWritingClass />;
  if (path === "/book-writing/published") return <PublishedAuthors />;
  if (path === "/bookclub/family") return <FamilyReadingClass />;
  if (path === bookClubPath) return <BookClub />;
  if (path === geulplusPath) return <GeulplusClass />;
  if (path === writingJourneyPath) return <WritingJourney />;
  if (path === "/writing/one-sentence") return <OneSentence />;
  if (path === "/writing/challenge") return <WritingChallenge />;
  if (path === "/writing/ebook") return <EbookClass />;
  if (path === "/writing/brunch") return <BrunchProgram />;
  if (path === "/growth/self-development") return <PersonalGrowthClass />;
  if (path === "/growth/ai") return <AiGrowthClass />;
  const programGroup = programGroups.find(item => item.path === path);
  const resource = resources.find(item => item.path === path);
  const reading = path === "/reading" || path.startsWith("/reading/");
  let childLinks = sections.find(item => item.path === path)?.children ?? [];

  if (path === "/programs") childLinks = programs;
  if (programGroup) childLinks = programGroup.courses.map(course => programs.find(item => item.path === course)!);
  const application = program?.applicationUrl;
  const routeTitle = route.title;
  const title = path === "/reading/about" ? "읽고 쓰는 힘이 성적을 바꿉니다." : routeTitle;

  return <><Header reading={reading}/><main id="main">
    <section className="inner-hero"><div className="wrap">
      <p className="eyebrow">{reading ? "생각글방 독서논술" : site.name}</p><h1>{title}</h1>
      {path === "/reading/about" ? <><strong>정독 · 질문 · 토론 · 쓰기</strong><p>초등부터 중등까지 깊이 읽고 스스로 생각하며 자신의 언어로 표현하는 힘을 기릅니다.</p></> :
        <p>{program?.description ?? programGroup?.description ?? resource?.description ?? (path === "/about" ? site.description : "")}</p>}
    </div></section>
    <div className="wrap inner">
      {program && <section className="route-program">
        <Image src={"/images/" + program.image + ".png"} alt="" width={360} height={164}/>
        <div>
          {program.recruitment && <p>{program.recruitment}</p>}
          {program.schedule && <p>{program.schedule}</p>}
          {program.price && <p>{program.price}</p>}
          {program.curriculum?.length ? <><h2>커리큘럼</h2><ol>{program.curriculum.map(topic => <li key={topic}>{topic}</li>)}</ol></> : null}
          {application ? <a className="pill filled" href={application}>신청하기</a> : <p className="notice">일정과 신청 경로는 확정 후 안내합니다.</p>}
        </div>
      </section>}
      {resource && (resource.accessUrl ? <a className="pill filled" href={resource.accessUrl}>자료 이용하기</a> : <p className="notice">자료 또는 참여 링크가 등록되면 이곳에서 안내합니다.</p>)}


      {!program && !resource && !childLinks.length && path !== "/reading/about" && <p className="notice">이 페이지의 상세 안내를 준비하고 있습니다.</p>}
      {childLinks.length > 0 && <div className="route-grid">{childLinks.map(child => <Link className="route-card" href={child.path} key={child.path}>{child.title}</Link>)}</div>}
      {/^(?:\/book-writing\/|\/bookclub\/|\/reading\/|\/writing\/coauthor$)/.test(path) && <ProgramReviewList path={path} />}
      <Link href={reading ? "/reading" : "/"} className="plain-link">{reading ? "독서논술 홈" : "홈페이지"}</Link>
    </div>
  </main><Footer reading={reading}/></>;
}
