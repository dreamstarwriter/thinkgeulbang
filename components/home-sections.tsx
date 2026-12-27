import { FeaturedReviewList } from "@/components/review-page";
import Image from "next/image";
import Link from "@/components/interaction-feedback";
import { BookOpen, Lightbulb, Pencil, Users, FileText, NotebookPen, MessageCircle, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { BookCarousel } from "@/components/book-carousel";
import { books, programs, resources, site, type Program } from "@/content/site";
import { activityStats } from "@/content/activity-stats";
import { author, concerns, faq, latestPosts, roadmap, values } from "@/content/home";

const regular = "/book-writing/regular";
const freeClass = "/book-writing/free-class";

function Button({ href, children, filled = false, newTab = false }: {
  href: string; children: ReactNode; filled?: boolean; newTab?: boolean;
}) {
  return <Link href={href} className={filled ? "pill filled" : "pill"}
    target={newTab ? "_blank" : undefined} rel={newTab ? "noopener" : undefined}>{children}</Link>;
}

function Heading({ label, children }: { label: string; children: ReactNode }) {
  return <div className="home-heading"><p className="eyebrow">{label}</p><h2>{children}</h2></div>;
}

export function HeroSection() {
  return <section className="hero">
    <div className="hero-art">
      <Image src="/images/hero.png" alt="햇살 드는 책상에서 펜으로 노트에 글을 쓰는 손" fill
        sizes="(max-width: 760px) 100vw, 67vw" preload />
    </div>
    <div className="hero-content">
      <p className="eyebrow">THINK · READ · WRITE</p>
      <h1>생각을 <em>글</em>로 쓰다</h1>
      <p className="hero-lead">읽는 사람에서 쓰는 사람으로,<br />쓰는 사람에서 작가로.</p>
      <p className="hero-description"><strong>당신의 경험은 이미 한 권의 책입니다.</strong><br />{site.description}</p>
      <div className="actions">
        <Button href={regular} filled>책쓰기 정규과정 알아보기</Button>
        <Button href={freeClass}>책쓰기 무료 특강 안내</Button>
      </div>
    </div>
    <p className="hero-motto">책 읽는 힘<br />생각하는 힘<br />쓰는 힘<br />더 넓은 세상으로</p>
  </section>;
}

export function ActivityStats() {
  return <section className="activity-stats" aria-label="2027년 기준 생각글방 활동 실적">
    <dl className="wrap">{activityStats.map(({ value, label }) => <div key={label}>
      <dt>{label}</dt><dd>{value}</dd>
    </div>)}</dl>
  </section>;
}

export function EmpathySection() {
  return <section className="wrap home-band empathy">
    <Heading label="YOUR STORY">이런 생각을 해본 적 있나요?</Heading>
    <ul>{concerns.map(concern => <li key={concern}>{concern}</li>)}</ul>
    <p>특별한 경험이 있어야 작가가 되는 것은 아닙니다. 당신이 살아온 이야기에서 글쓰기는 시작됩니다.</p>
  </section>;
}

export function PhilosophySection() {
  const icons = [BookOpen, Lightbulb, Pencil, Users];
  return <section className="value-strip">
    <div className="wrap philosophy">
      <div>
        <h2>읽고, 생각하고, 쓰며 성장합니다.</h2>
        <p>좋은 책은 좋은 생각을 만들고, 좋은 생각은 좋은 글을 만듭니다.<br />
          생각글방은 읽고 생각하고 쓰는 과정을 통해 자신만의 언어를 발견하도록 돕습니다.</p>
      </div>
      <ul className="values">{values.map((value, index) => {
        const Icon = icons[index];
        return <li key={value}><Icon aria-hidden /><strong>{value}</strong></li>;
      })}</ul>
    </div>
  </section>;
}

const featuredPaths = [regular, freeClass, "/writing/coauthor"];

export function ProgramSection() {
  const featuredPrograms = featuredPaths.flatMap(path => {
    const program = programs.find(item => item.path === path);
    if (!program) return [];
    if (path === freeClass) {
      return [{ ...program, description: "책쓰기의 첫걸음. 내 경험에서 책의 주제를 발견하는 시간" }];
    }
    return [program];
  });
  const cards: Program[] = [...featuredPrograms, {
    path: "/writing",
    title: "브런치, 전자책 글쓰기",
    image: "ebook",
    description: "꾸준히 글을 쓰고, 나의 경험과 지식을 콘텐츠와 책으로 완성하는 과정",
  }];

  return <section className="wrap program-section">
    <div className="section-intro"><Heading label="PROGRAM">나에게 맞는 글쓰기 프로그램</Heading>
      <Button href="/apply">전체 프로그램 보기</Button>
    </div>
    <div className="program-grid">{cards.map(program =>
      <article className={program.path === regular ? "program featured" : "program"} key={program.path}>
        <Image src={"/images/" + program.image + ".png"} width={360} height={203} alt="" />
        <div className="program-copy">
          <small className="program-label">{program.path === regular ? "대표 프로그램" : ""}</small>
          <h3><Link href={program.path}>{program.title}</Link></h3><p>{program.description}</p>
          {program.recruitment && <p className="program-label">{program.recruitment}</p>}
          <Link className="detail-link" href={program.path} aria-label={program.title + " 자세히 보기"}>자세히 보기</Link>
        </div>
      </article>)}</div>
  </section>;
}

export function RoadmapSection() {
  return <section className="wrap home-band">
    <Heading label="GROWTH ROADMAP">한 문장에서 한 권의 책까지</Heading>
    <p>관심과 목표에 맞는 단계에서 시작하세요.</p>
    <ol className="roadmap">{roadmap.map(({ title, paths }, index) =>
      <li key={title}><small>STEP 0{index + 1}</small><h3>{title}</h3>
        {programs.filter(program => paths.includes(program.path)).map(program =>
          <Link className="plain-link" key={program.path} href={program.path}>{program.title}</Link>)}
      </li>)}</ol>
  </section>;
}

export function PublishedSection() {
  return <section className="panel home-link-card home-proof-published">
    <div className="home-link-image">
      <Image src="/images/published.png" alt="책상 위에 놓인 책" fill
        sizes="(max-width: 760px) 100vw, (max-width: 1000px) 33vw, 230px" />
    </div>
    <div className="panel-copy"><Heading label="OUR BOOKS">생각글방에서, 이렇게 책을 출간했어요.</Heading>
      <p>평범한 일상의 경험이 한 권의 책으로 완성되는 순간. 생각글방에서 글쓰기를 시작하고 자신의 이야기를 책으로 완성한 사람들을 만나보세요.</p>
      <BookCarousel items={books} />
      <Button href="/book-writing/published">출간 도서 및 작가 이야기</Button>
    </div>
  </section>;
}

function StoryList({ items, base }: { items: typeof latestPosts; base: string }) {
  if (!items.length) return null;
  return <div className="home-story-list">{items.map(item => <article key={item.slug}>
    {item.image && <Image src={item.image} width={240} height={120} alt="" />}
    <h3><Link href={base + "/" + item.slug}>{item.title}</Link></h3>
    <p>{item.summary}</p><time dateTime={item.date}>{item.date}</time>
  </article>)}</div>;
}

export function ReviewSection() {
  return <section className="wrap panel home-note home-reviews">
    <div className="panel-copy"><Heading label="REVIEWS">글쓰기를 통해 달라진 사람들</Heading>
      <p>글쓰기의 시작 · 글쓰기의 변화 · 나의 첫 출간</p>
      <FeaturedReviewList />
      <Button href="/reviews">더 많은 수강 후기 보기</Button>
    </div>
  </section>;
}

export function AuthorSection() {
  return <section className="panel home-author author-profile home-proof-author" aria-labelledby="author-heading">
    <div className={author.photo ? "author-intro has-portrait" : "author-intro"}>
      {author.photo && <div className="author-portrait">
        <Image src={author.photo} alt={author.name + " 작가"} fill sizes="(max-width: 760px) 90px, 110px" />
      </div>}
      <div className="author-title">
        <p className="eyebrow">FOUNDER &amp; WRITER</p>
        <h2 id="author-heading">읽고 쓰는 힘으로 삶의 가능성을 넓힙니다.</h2>
      </div>
      <div className="author-identity">
        <p><strong>{author.name} 작가</strong> <span aria-hidden="true">|</span> 글쓰기 강사 · KAC 코치</p>
        <p>생각글방 글쓰기연구소 대표 · 생각글방 독서논술 대표</p>
      </div>
      <div className="author-description">
        <p>책을 읽으며 생각을 키우고, 글을 쓰며 삶을 발견합니다. 아이부터 어른까지 읽고 쓰는 힘으로 성장하는 공간, 생각글방입니다.</p>
        <div className="author-links">
          <Link href="/about/author">작가 소개 <span aria-hidden="true">→</span></Link>
          <Link href="/book-writing/published">출간 도서 <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </div>
  </section>;
}

export function BookclubSection() {
  return <section className="wrap home-band">
    <Heading label="BOOK CLUB">함께 읽고 함께 성장하는 시간</Heading>
    <div className="bookclubs">
      <article className="panel mini"><h3><Users aria-hidden />생각글방 북클럽</h3>
        <p>매월 선정 도서를 읽고 생각을 나누는 성인 독서 모임</p>
        <Button href="/bookclub/adult">북클럽 자세히 보기</Button></article>
      <article className="panel mini"><h3><UserRound aria-hidden />엄마와 아이 독서 클래스</h3>
        <p>부모와 아이가 함께 읽고 이야기하며 독서 습관을 만드는 시간</p>
        <Button href="/bookclub/family">클래스 자세히 보기</Button></article>
    </div>
  </section>;
}

export function ResourcesSection() {
  const icons = [FileText, NotebookPen, MessageCircle];
  return <section className="wrap resources">
    <Heading label="FREE RESOURCES">글쓰기의 첫걸음, 무료로 시작하세요.</Heading>
    <div className="resource-grid">{resources.slice(0, 3).map((resource, index) => {
      const Icon = icons[index];
      return <Link href={resource.boardPath ?? resource.path} key={resource.path}><Icon aria-hidden />
        <span><strong>{resource.title}</strong><small>{resource.description}</small></span></Link>;
    })}</div>
  </section>;
}

export function ReadingSection() {
  return <section className="panel home-link-card">
    <div className="home-link-image">
      <Image src="/images/reading.png" alt="" fill
        sizes="(max-width: 760px) 100vw, (max-width: 1000px) 33vw, 230px" />
    </div>
    <div className="panel-copy"><Heading label="THINKGEULBANG READING">우리 아이도 함께 성장하는 곳</Heading>
      <p><strong>신도림 생각글방 독서논술</strong> · 정독 · 질문 · 토론 · 쓰기</p>
      <p>초등부터 중등까지 깊이 읽고 스스로 생각하며 자신의 언어로 표현하는 힘을 기릅니다.</p>
      <Button href="/reading" newTab>독서논술 홈페이지 바로가기 (새 탭)</Button>
    </div>
  </section>;
}

export function BlogSection() {
  return <section className="panel home-link-card">
    <div className="home-link-image">
      <Image src="/images/blog.png" alt="" fill
        sizes="(max-width: 760px) 100vw, (max-width: 1000px) 33vw, 230px" />
    </div>
    <div className="panel-copy"><Heading label="BLOG & NEWS">생각글방의 새로운 이야기</Heading>
      <p>글쓰기 칼럼, 책쓰기와 독서교육 이야기, 프로그램 모집 소식</p>
      <StoryList items={latestPosts.slice(0, 4)} base="/blog" />
      <Button href="/blog">블로그 바로가기</Button>
    </div>
  </section>;
}

export function FAQSection() {
  return <section className="wrap home-band home-faq">
    <Heading label="FAQ">자주 묻는 질문</Heading>
    {faq.map(({ question, answer, href }) => <details key={question}><summary>{question}</summary>
      <p>{answer ?? "답변을 준비 중입니다."} <Link className="plain-link" href={href}>관련 안내 보기</Link></p>
    </details>)}
  </section>;
}

export function ClosingSection() {
  return <section className="wrap closing">
    <div className="closing-banner"><Pencil aria-hidden />
      <div><h2>당신의 경험은 이미 한 권의 책입니다.</h2><p>지금, 나만의 글쓰기 여정을 시작하세요.</p></div>
      <div className="actions"><Button href={regular}>책쓰기 정규과정 안내</Button>
        <Button href={freeClass}>책쓰기 무료 특강 안내</Button></div>
    </div>
  </section>;
}

export function MobileActions() {
  return <nav className="mobile-actions" aria-label="빠른 신청">
    <Button href={freeClass}>무료 특강</Button>
    <Button href="/apply" filled>수강 신청</Button>
  </nav>;
}
