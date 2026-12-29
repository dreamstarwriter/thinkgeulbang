import { PrivacyPolicy } from "@/components/privacy-policy";
import { LegalReview } from "@/components/legal-review";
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
import Link from "@/components/interaction-feedback";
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
import { CoauthorProject } from "@/components/coauthor-project";
import { coauthorDescription, coauthorPath, coauthorTitle } from "@/content/coauthor-project";
import { FamilyReadingClass } from "@/components/family-reading-class";
import { GeulplusClass } from "@/components/geulplus-class";
import { BookClub } from "@/components/bookclub";
import { ClassicsBookClub } from "@/components/classics-bookclub";
import { classicsBookClubMetadata, classicsBookClubPath } from "@/content/classics-bookclub";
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
  return routes.filter(route => !route.path.startsWith("/news")&&route.path!=="/consultation").map(route => ({slug:route.path.slice(1).split("/")}));
}

export async function generateMetadata({params}: Props) {
  const path = pathOf((await params).slug);
  const route = routes.find(item => item.path === path);
  if (!route) return {};
  if (path === coauthorPath) return metadataFor(path, coauthorTitle + " | " + site.name, coauthorDescription);
  if (path === "/privacy") return metadataFor(path, "개인정보처리방침 | " + site.name, "생각글방 홈페이지의 개인정보 및 방문 통계 처리 안내");
  if (path === "/apply") return metadataFor(path, "신청 및 문의 | " + site.name, "생각글방의 책쓰기·글쓰기·독서 클래스 모집 일정, 프로그램 신청 및 독서논술 상담 방법을 안내합니다.");
  if (path === "/contact") return metadataFor(path, "강의 및 협업 문의 | " + site.name, "이현경 대표의 기관 출강, 학부모 교육, 글쓰기 강의 및 협업 제안 연락 방법을 안내합니다.");
  if (path === "/refund") return metadataFor(path, "교육비 반환 기준 | " + site.name, "독서논술 교습소 및 온라인 프로그램의 교육비 반환 기준 검토용 안내입니다.");
  if (path === "/terms") return metadataFor(path, "이용약관 | " + site.name, "생각글방 홈페이지와 프로그램 신청 및 이용에 관한 약관 검토용 안내입니다.");
  const blog = blogRoutes.find(entry => entry.path === path);
  if (blog) return metadataFor(path, blog.title, blogFeeds[blog.key].description);
  if (path === "/reading/consultation") return metadataFor(path, "신도림 독서논술 상담 및 등록 안내 | 생각글방 독서논술", "신도림 생각글방 독서논술의 상담, 읽기·쓰기 진단 및 등록 절차를 안내합니다.");
  if (path === "/reading/reviews") return metadataFor(path, "신도림 독서논술 수업 후기 및 성장 사례 | 생각글방", "생각글방 독서논술 수업 후기와 학생 글쓰기 성장 사례를 소개합니다.");
  if (path === seasonalPath) return metadataFor(path, seasonalTitle, seasonalDescription);
  if (path === middleReadingPath) return metadataFor(path, middleReadingMetadata.title, middleReadingMetadata.description);
  if (path === elementaryReadingPath) return metadataFor(path, elementaryReadingMetadata.title, elementaryReadingMetadata.description);
  if (path === readingCenterPath) return metadataFor(path, readingCenterMetadata.title, readingCenterMetadata.description);
  if (path === classicsBookClubPath) {
    return metadataFor(path, classicsBookClubMetadata.title, classicsBookClubMetadata.description);
  }
  if (path === bookClubPath) {
    return metadataFor(path, bookClubMetadata.title, bookClubMetadata.description);
  }
  if (path === geulplusPath) {
    return metadataFor(path, geulplusMetadata.title, geulplusMetadata.description);
  }
  if (path === "/writing/brunch") {
    return metadataFor(path, brunchProgram.title + " | " + site.name, brunchProgram.description);
  }
  if (path === "/writing/ebook") {
    return metadataFor(path, ebookMetadata.title, ebookMetadata.description);
  }
  if (path === "/writing/challenge") {
    return metadataFor(path, challengeMetadata.title, challengeMetadata.description);
  }
  if (path === writingJourneyPath) {
    return metadataFor(path, writingJourneyMetadata.title, writingJourneyMetadata.description);
  }
  if (path === "/writing/one-sentence") {
    return metadataFor(path,"1일 1문장 – 나를 쓰는 일주일 | " + site.name,"7일 동안 매일 한 문단씩 자신의 생각과 일상을 글로 표현하는 생각글방 온라인 글쓰기 입문 프로그램입니다.");
  }
  const detailedDescriptions: Record<string, string> = {
    "/about": "생각글방 글쓰기연구소의 책쓰기, 글쓰기, 독서교육과 자기계발 교육 방향을 소개합니다.",
    "/about/author": "이현경 작가의 글쓰기·독서논술 교육 경력과 저서, 강의 분야 및 자격을 소개합니다.",
    "/about/books": "이현경 작가의 개인 저서와 공저, 출간 기획 도서, 전자책을 소개합니다.",
    "/about/lecture": "독서교육, 학부모 교육, 책쓰기와 글쓰기, 자기계발 분야의 기관 강의 및 활동을 소개합니다.",
    "/book-writing/regular": "8주 책쓰기 정규과정에서 주제 선정, 목차, 집필, 퇴고, 투고와 출간 준비를 코칭합니다.",
    "/book-writing/free-class": "내 경험을 한 권의 책으로 발전시키는 책쓰기 무료 특강과 참여 방법을 안내합니다.",
    "/book-writing/published": "생각글방 수강생이 함께 집필하거나 개인 저서를 출간한 실제 도서와 출간 사례를 소개합니다.",
    "/bookclub/family": "엄마와 아이가 함께 독서를 생활 속 습관으로 만드는 독서 클래스와 참여 방법을 안내합니다.",
  };
  if (detailedDescriptions[path]) return metadataFor(path, route.title + " | " + site.name, detailedDescriptions[path]);
  const routeTitle = route.title;
  const summary = [...programs, ...programGroups, ...growthClasses].find(entry => entry.path === path)?.description ?? resources.find(entry => entry.path === path)?.description ?? routeTitle + " 안내 · 생각글방 글쓰기연구소";
  return metadataFor(path,routeTitle + " | " + site.name,summary);
}

export default async function RoutePage({params, searchParams}: Props) {
  const path = pathOf((await params).slug);
  const route = routes.find(item => item.path === path);
  if (!route) notFound();
  if (path === "/privacy") return <PrivacyPolicy />;
  if (path === "/refund" || path === "/terms") return <LegalReview kind={path === "/refund" ? "refund" : "terms"} />;
  if (path === "/apply" || path === "/contact") return <ApplicationContact lecture={path === "/contact"} />;
  const blog = blogRoutes.find(entry => entry.path === path);
  if (blog) return <BlogFeedPage feedKey={blog.key} query={await searchParams} />;
  if (path === "/blog") permanentRedirect(blogRoutes[0].path);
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
  if (path === coauthorPath) return <CoauthorProject />;
  if (path === "/book-writing/regular") return <BookWritingClass />;
  if (path === "/book-writing/free-class") return <FreeBookWritingClass />;
  if (path === "/book-writing/published") return <PublishedAuthors />;
  if (path === "/bookclub/family") return <FamilyReadingClass />;
  if (path === bookClubPath) return <BookClub />;
  if (path === classicsBookClubPath) return <ClassicsBookClub />;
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
      {/^(?:\/book-writing\/|\/bookclub\/|\/reading\/)/.test(path) && <ProgramReviewList path={path} />}
      <Link href={reading ? "/reading" : "/"} className="plain-link">{reading ? "독서논술 홈" : "홈페이지"}</Link>
    </div>
  </main><Footer reading={reading}/></>;
}
