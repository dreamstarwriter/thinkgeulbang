import Image from "next/image";
import Link from "next/link";
import { BookOpen, Lightbulb, Pencil, Users, FileText, NotebookPen, MessageCircle, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { BookCarousel } from "@/components/book-carousel";
import { Metrics } from "@/components/metrics";
import { books, programs, resources, site } from "@/content/site";
import { author, concerns, faq, featuredReviews, latestPosts, roadmap, values } from "@/content/home";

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
        <Button href={freeClass}>책쓰기 무료 특강 신청하기</Button>
      </div>
    </div>
    <p className="hero-motto">책 읽는 힘<br />생각하는 힘<br />쓰는 힘<br />더 넓은 세상으로</p>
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

export function ProgramSection() {
  return <section className="wrap program-section">
    <div className="section-intro"><Heading label="PROGRAM">나에게 맞는 글쓰기 프로그램</Heading>
      <Button href="/programs">전체 프로그램 보기</Button>
    </div>
    <div className="program-grid">{programs.map(program =>
      <article className={program.path === regular ? "program featured" : "program"} key={program.path}>
        <Image src={"/images/" + program.image + ".png"} width={360} height={164} alt="" />
        <div className="program-copy">
          {program.path === regular && <small className="program-label">대표 프로그램</small>}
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
  return <section className="wrap panel published home-feature">
    <Image className="panel-image" src="/images/published.png" width={294} height={154} alt="책상 위에 놓인 책" />
    <div className="panel-copy"><Heading label="OUR BOOKS">생각글방에서, 이렇게 책을 출간했어요.</Heading>
      <p>평범한 일상의 경험이 한 권의 책으로 완성되는 순간. 생각글방에서 글쓰기를 시작하고 자신의 이야기를 책으로 완성한 사람들을 만나보세요.</p>
      <Button href="/book-writing/published">출간 도서 및 작가 이야기</Button>
    </div>
    <BookCarousel items={books} />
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
  return <section className="wrap panel home-note">
    <div className="panel-copy"><Heading label="REVIEWS">글쓰기를 통해 달라진 사람들</Heading>
      <p>글쓰기의 시작 · 글쓰기의 변화 · 나의 첫 출간</p>
      <StoryList items={featuredReviews} base="/reviews" />
      <Button href="/reviews">더 많은 수강 후기 보기</Button>
    </div>
  </section>;
}

export function AuthorSection() {
  return <section className="wrap home-band home-author">
    {author.photo && <Image src={author.photo} width={180} height={220} alt={author.name + " 작가"} />}
    <div><Heading label="ABOUT THE AUTHOR">글쓰기의 여정을 함께하는 {author.name} 작가</Heading>
      <p>{author.introduction}</p>
      {author.credentials.length > 0 && <ul>{author.credentials.map(credential => <li key={credential}>{credential}</li>)}</ul>}
      <div className="actions"><Button href="/about/author">대표 작가 소개</Button>
        <Button href="/about/lecture">강의 의뢰</Button></div>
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
      return <Link href={resource.path} key={resource.path}><Icon aria-hidden />
        <span><strong>{resource.title}</strong><small>{resource.description}</small></span></Link>;
    })}</div>
    <div className="actions"><Link className="plain-link" href={freeClass}>책쓰기 무료 특강</Link>
      <Link className="plain-link" href={regular}>책쓰기 정규과정</Link></div>
  </section>;
}

export function ReadingSection() {
  return <section className="wrap panel home-feature">
    <Image className="panel-image" src="/images/reading.png" width={204} height={125} alt="" />
    <div className="panel-copy"><Heading label="THINKGEULBANG READING">우리 아이도 함께 성장하는 곳</Heading>
      <p><strong>신도림 생각글방 독서논술</strong> · 정독 · 질문 · 토론 · 쓰기</p>
      <p>초등부터 중등까지 깊이 읽고 스스로 생각하며 자신의 언어로 표현하는 힘을 기릅니다.</p>
      <Button href="/reading" newTab>독서논술 홈페이지 바로가기 (새 탭)</Button>
    </div>
  </section>;
}

export function BlogSection() {
  return <section className="wrap panel home-feature">
    <Image className="panel-image" src="/images/blog.png" width={205} height={125} alt="" />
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
    <Metrics />
    <div className="closing-banner"><Pencil aria-hidden />
      <div><h2>당신의 경험은 이미 한 권의 책입니다.</h2><p>지금, 나만의 글쓰기 여정을 시작하세요.</p></div>
      <div className="actions"><Button href={regular}>책쓰기 정규과정 시작하기</Button>
        <Button href={freeClass}>책쓰기 무료 특강 신청하기</Button></div>
    </div>
  </section>;
}

export function MobileActions() {
  return <nav className="mobile-actions" aria-label="빠른 신청">
    <Button href={freeClass}>무료 특강</Button>
    <Button href="/apply" filled>수강 신청</Button>
  </nav>;
}
