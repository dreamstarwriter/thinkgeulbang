import { ReviewPage, ProgramReviewList } from "@/components/review-page";
import { reviewGroups } from "@/content/review-groups";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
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
import { admissions, routes, sections, writingJourneyPath } from "@/content/routes";
import { metadataFor } from "@/content/metadata";
import { growthClasses } from "@/content/growth-classes";
import { PersonalGrowthClass } from "@/components/personal-growth-class";
import { AiGrowthClass } from "@/components/ai-growth-class";
import { programGroups, programs, resources, site } from "@/content/site";

type Props = {params: Promise<{slug:string[]}>};
const pathOf = (slug: string[]) => "/" + slug.join("/");
export const dynamicParams = false;

export function generateStaticParams() {
  return routes.map(route => ({slug:route.path.slice(1).split("/")}));
}

export async function generateMetadata({params}: Props) {
  const path = pathOf((await params).slug);
  const route = routes.find(item => item.path === path);
  if (!route) return {};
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
  const summary = [...programs, ...programGroups, ...growthClasses].find(entry => entry.path === path)?.description ?? resources.find(entry => entry.path === path)?.description ?? route.title + " 안내 · 생각글방 글쓰기연구소";
  return {...metadataFor(path,route.title + " | " + site.name,summary),robots:{index:growthClasses.some(entry => entry.path === path),follow:true}};
}

export default async function RoutePage({params}: Props) {
  const path = pathOf((await params).slug);
  const route = routes.find(item => item.path === path);
  if (!route) notFound();
  const reviewGroup = reviewGroups.find(group => path === "/reviews/" + group.slug || (path === "/reading/reviews" && group.slug === "reading"));
  if (reviewGroup) return <ReviewPage group={reviewGroup} />;
  if (path === "/about" || path.startsWith("/about/")) return <AboutDetail path={path} />;

  const program = programs.find(item => item.path === path);
  if (path === "/book-writing/regular") return <BookWritingClass />;
  if (path === "/book-writing/free-class") return <FreeBookWritingClass />;
  if (path === "/book-writing/published") return <PublishedAuthors />;
  if (path === writingJourneyPath) return <WritingJourney />;
  if (path === "/writing/one-sentence") return <OneSentence />;
  if (path === "/writing/challenge") return <WritingChallenge />;
  if (path === "/writing/ebook") return <EbookClass />;
  if (path === "/writing/brunch") return <BrunchProgram applicationUrl={program?.applicationUrl} />;
  if (path === "/growth/self-development") return <PersonalGrowthClass />;
  if (path === "/growth/ai") return <AiGrowthClass />;
  const programGroup = programGroups.find(item => item.path === path);
  const resource = resources.find(item => item.path === path);
  const reading = path === "/reading" || path.startsWith("/reading/");
  let childLinks = sections.find(item => item.path === path)?.children ?? [];
  if (path === "/reviews") childLinks = reviewGroups.map(group => ({path: "/reviews/" + group.slug, title: group.title}));
  if (path === "/contact") childLinks = admissions.filter(item => item.path !== path);
  if (path === "/programs") childLinks = programs;
  if (programGroup) childLinks = programGroup.courses.map(course => programs.find(item => item.path === course)!);
  const application = program?.applicationUrl;
  const title = path === "/reading" ? "읽고 쓰는 힘이 성적을 바꿉니다." : route.title;

  return <><Header reading={reading}/><main id="main">
    <section className="inner-hero"><div className="wrap">
      <p className="eyebrow">{reading ? "생각글방 독서논술" : site.name}</p><h1>{title}</h1>
      {path === "/reading" ? <><strong>정독 · 질문 · 토론 · 쓰기</strong><p>초등부터 중등까지 깊이 읽고 스스로 생각하며 자신의 언어로 표현하는 힘을 기릅니다.</p></> :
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
      {path === "/contact" && (site.contactChannels.length ? <ul>{site.contactChannels.map(item => <li key={item.label}><a href={item.url}>{item.label}</a></li>)}</ul> : <p className="notice">상담 채널 연결을 준비하고 있습니다.</p>)}
      {path === "/apply" && <p className="notice">프로그램의 신청 링크가 등록되면 과정 페이지에서 안내합니다.</p>}
      {!program && !resource && !childLinks.length && path !== "/apply" && <p className="notice">이 페이지의 상세 안내를 준비하고 있습니다.</p>}
      {childLinks.length > 0 && <div className="route-grid">{childLinks.map(child => <Link className="route-card" href={child.path} key={child.path}>{child.title}</Link>)}</div>}
      {/^(?:\/book-writing\/|\/bookclub\/|\/reading\/|\/writing\/coauthor$)/.test(path) && <ProgramReviewList path={path} />}
      <Link href={reading ? "/reading" : "/"} className="plain-link">{reading ? "독서논술 홈" : "홈페이지"}</Link>
    </div>
  </main><Footer reading={reading}/></>;
}
