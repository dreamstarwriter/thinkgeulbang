import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BookTabs, LectureGallery } from "@/components/about-interactive";
import { aboutNavigation, activities, authorCareer, authorDirectorships, educationAreas, featuredLectures, lectures, lectureTopics, qualifications } from "@/content/about";
import { activityStats } from "@/content/activity-stats";
import { BookOpen, Lightbulb, Pencil, Users } from "lucide-react";
import "./about.css";

const instituteValues = [
  { title: "깊이 읽기", description: "세상을 이해하는 힘", icon: BookOpen },
  { title: "깊이 생각하기", description: "질문하고 탐구하는 힘", icon: Lightbulb },
  { title: "나만의 글쓰기", description: "자신의 언어로 표현하는 힘", icon: Pencil },
  { title: "함께 성장하기", description: "가능성을 넓혀 가는 힘", icon: Users },
];

function Institute() {
  return <div className="institute">
    <section className="institute-lead">
      <p className="eyebrow">ABOUT THINKGEULBANG</p>
      <h1>생각을 글로 쓰다, 글로 삶을 바꾸다.</h1>
      <p className="institute-tagline">읽는 힘, 생각하는 힘, 쓰는 힘.</p>
      <div className="institute-copy">
        <p>생각글방은 읽고 쓰는 힘으로 삶의 가능성을 넓혀 가는 교육 공간입니다.</p>
        <p>책을 읽으며 세상을 이해하고, 질문을 통해 생각을 확장하며, 글쓰기를 통해 자신만의 언어를 발견합니다.</p>
        <p>아이들에게는 스스로 읽고 생각하고 표현하는 힘을, 어른들에게는 자신의 경험을 기록하고 새로운 가능성을 발견하는 힘을 길러 줍니다.</p>
        <p>한 문장의 기록이 한 권의 책이 되고, 작은 배움이 삶의 변화로 이어질 수 있도록 생각글방이 함께합니다.</p>
      </div>
    </section>
    <section className="institute-section">
      <p className="eyebrow">OUR PHILOSOPHY</p>
      <h2>생각글방이 추구하는 가치</h2>
      <ul className="institute-values">{instituteValues.map(({title, description, icon: Icon}) => <li key={title}>
        <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
        <h3>{title}</h3><p>{description}</p>
      </li>)}</ul>
    </section>
    <section className="institute-section">
      <p className="eyebrow">OUR PROGRAMS</p>
      <h2>생각글방과 함께하는 배움</h2>
      <ol className="institute-areas">{educationAreas.map((area, index) => <li key={area.title}>
        <span className="institute-index" aria-hidden="true">0{index + 1}</span>
        <Image className="institute-thumbnail" src={area.image} alt="" width={112} height={74} sizes="(max-width: 760px) 56px, 112px" />
        <h3>{area.href ? <Link href={area.href}>{area.title}</Link> : area.title}</h3>
        <p>{area.description}</p>
        <p className="institute-programs">{area.programs}</p>
      </li>)}</ol>
    </section>
    <section className="institute-section institute-close">
      <h2>읽고 쓰는 사람이 더 넓은 세상을 만납니다.</h2>
      <div className="institute-copy">
        <p>AI 시대에도 스스로 읽고, 질문하고, 생각하고, 표현하는 힘은 중요합니다.</p>
        <p>아이부터 어른까지, 배움이 일상이 되고 성장이 삶의 습관이 되는 곳.</p>
        <p>생각글방이 함께합니다.</p>
      </div>
      <div className="institute-actions">
        <Link className="pill" href="/about/author">이현경 작가 소개</Link>
        <Link className="pill filled" href="/programs">프로그램 알아보기</Link>
      </div>
    </section>
  </div>;
}

function Author() {
  return <>
    <div className="about-portrait-row">
      <Image src="/images/about/lee-hyunkyung.jpg" alt="이현경 작가 프로필" width={216} height={270}
        sizes="(max-width: 620px) 144px, 216px" preload />
      <div className="about-lead">
        <p className="eyebrow">FOUNDER &amp; WRITER</p>
        <h1>이현경 작가</h1>
        <p className="about-role">{authorDirectorships.join(" · ")}</p>
        <p className="about-role">작가 · 글쓰기 강사 · 독서교육 전문가 · KAC 인증코치</p>
        <h2>읽고 쓰며 성장하는 삶을 함께 만들어 갑니다.</h2>
        <p>교육 콘텐츠 기획 경험과 독서교육 경험을 바탕으로 아이들에게는 읽고 생각하고 표현하는 힘을, 성인에게는 자신의 경험을 글과 책으로 완성하는 힘을 길러 주고 있습니다.</p>
      </div>
    </div>
    <section className="about-section">
      <h2>활동 실적 <small>2027년 기준</small></h2>
      <dl className="about-achievements">{activityStats.map(({value, label}) => <div key={label}>
        <dt>{label === "출간 기획 도서" ? "출간 기획" : label === "전자책 출간" ? "전자책" : label}</dt><dd>{value}</dd>
      </div>)}</dl>
    </section>
    <div className="about-areas">
      <section className="about-section">
        <h2>주요 경력</h2>
        <ul className="about-list">
          {authorCareer.map(item => <li key={item}>{item}</li>)}
          {featuredLectures.map(([host, topic]) => <li key={host}>{host} — {topic}</li>)}
        </ul>
      </section>
      <section className="about-section">
        <h2>자격</h2>
        <dl className="about-qualifications">{qualifications.map(({field, items}) => <div key={field}>
          <dt>{field}</dt><dd>{items.join(" · ")}</dd>
        </div>)}</dl>
      </section>
    </div>
  </>;
}

function Publications() {
  return <>
    <div className="about-lead"><h1>출간 도서</h1></div>
    <BookTabs />
  </>;
}

function Lectures() {
  return <>
    <div className="about-lead"><h1>강의 및 활동</h1></div>
    <section className="about-section">
      <h2>주요 강의 분야</h2>
      <ul className="about-tags">{lectureTopics.map(item => <li key={item}>{item}</li>)}</ul>
    </section>
    <section className="about-section">
      <h2>출강 기관과 강의 주제</h2>
      <dl className="about-lectures">{lectures.map(([org, topic]) => <div key={org + topic}><dt>{org}</dt><dd>{topic}</dd></div>)}</dl>
    </section>
    <section className="about-section">
      <h2>독서·글쓰기 모임</h2>
      <ul className="about-list">{activities.map(item => <li key={item}>{item}</li>)}</ul>
    </section>
    <section className="about-section">
      <h2>강의 현장</h2>
      <LectureGallery />
    </section>
  </>;
}

const aboutPages = new Map([
  ["/about", Institute],
  ["/about/author", Author],
  ["/about/books", Publications],
  ["/about/lecture", Lectures],
]);

export function AboutDetail({ path }: { path: string }) {
  const Page = aboutPages.get(path);
  if (!Page) return null;
  return <>
    <Header />
    <main id="main" className="about-pages">
      <div className="about-nav-band">
        <nav className="wrap about-nav" aria-label="생각글방 하위 메뉴">
          {aboutNavigation.map(({href, label}) => <Link key={href} href={href}
            aria-current={href === path ? "page" : undefined}>{label}</Link>)}
        </nav>
      </div>
      <div className="wrap about-content">
        <Page />
        {path !== "/about" && <div className="about-actions">
          <Link className="pill filled" href="/programs">프로그램 알아보기</Link>
          <Link className="pill" href="/contact">강의 및 출강 문의</Link>
        </div>}
      </div>
    </main>
    <Footer />
  </>;
}
