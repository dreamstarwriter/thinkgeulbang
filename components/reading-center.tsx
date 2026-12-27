import Image from "next/image";
import Link from "@/components/interaction-feedback";
import { PenLine, NotebookPen, Newspaper, ClipboardCheck } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProgramCards, ProgramCta, ProgramHero, ProgramHighlights } from "@/components/writing-program";
import { ReviewCards } from "@/components/review-cards";
import { reviewGroups } from "@/content/review-groups";
import { getPublicReviews } from "@/content/reviews.server";
import { author } from "@/content/home";
import { readingConsultationPath, winterReadingClass } from "@/content/reading-center";
import sign from "../public/images/reading-center/sign.webp";
import classroom from "../public/images/reading-center/classroom.webp";
import "./reading-center.css";

const classes = [
  { href: "/reading/elementary", title: "초등 독서논술", description: "책의 내용을 이해하고 자신의 질문과 생각을 짧은 글로 표현합니다." },
  { href: "/reading/middle", title: "중등 독서논술", description: "문학과 비문학을 깊이 읽고 근거를 들어 설명하고 주장하는 글을 씁니다." },
];

const strengths = [
  { title: "학년별 자체 제작 교재", text: "학년 수준에 맞춰 읽기와 글쓰기를 연결합니다.", icon: NotebookPen },
  { title: "신문논술과 토론", text: "신문 기사를 읽고 여러 관점에서 생각을 나눕니다.", icon: Newspaper },
  { title: "글쓰기와 첨삭", text: "자신의 생각을 글로 쓰고 피드백을 바탕으로 다듬습니다.", icon: PenLine },
  { title: "학생별 성장 관리 및 학부모 상담", text: "학생의 읽기와 쓰기 과정을 살피고 학부모와 공유합니다.", icon: ClipboardCheck },
];

export async function ReadingCenter() {
  const reviews = (await getPublicReviews()).filter(item => item.category === "reading");
  const programs = reviewGroups.find(group => group.slug === "reading")?.programs ?? [];

  return <>
    <Header reading />
    <main id="main" className="writing-class writing-program reading-center">
      <ProgramHero eyebrow="신도림 초등·중등 독서논술 전문 교습소"
        title="읽고 쓰는 힘이 성적을 바꿉니다." subtitle="정독 · 질문 · 토론 · 쓰기"
        image={sign} alt="신도림 생각글방 독서논술 교습소 외부 간판"
        action={<><Link className="pill filled" href={readingConsultationPath}>수업 상담 신청</Link>
          <Link className="pill" href="#reading-classes">수업 알아보기</Link></>}>
        <p>책을 깊이 읽고 스스로 생각하며 자신의 언어로 표현하는 힘을 기릅니다.</p>
      </ProgramHero>

      <ProgramHighlights label="교육 철학" items={[
        ["책의 내용을 깊이 이해합니다", "정독"],
        ["질문으로 생각을 넓힙니다", "질문"],
        ["서로의 생각을 나눕니다", "토론"],
        ["자기 언어로 표현합니다", "쓰기"],
      ]} />

      <section id="reading-classes" className="wrap program-section-band">
        <h2>교육 프로그램</h2>
        <div className="reading-two-columns">{classes.map(({ href, title, description }) =>
          <article key={href} className="reading-card">
            <h3>{title}</h3><p>{description}</p>
            <Link className="pill" href={href}>{title} 알아보기</Link>
          </article>)}</div>
      </section>

      <section className="program-section-band program-audience">
        <div className="wrap">
          <h2>생각글방이 다른 이유</h2>
          <ProgramCards items={strengths} prefix="POINT" />
        </div>
      </section>

      <section className="wrap program-section-band reading-director">
        <Image src="/images/about/lee-hyunkyung.jpg" width={216} height={270} sizes="(max-width: 720px) 140px, 240px" alt={author.name + " 원장"} />
        <div>
          <h2>{author.name} 원장</h2>
          <p>독서논술 지도 교사 · 작가 · 글쓰기 강사</p>
          <ul className="reading-books">
            <li>《엄마표 문해력 수업》</li>
            <li>《항상 100점 받는 아이의 독서법》</li>
          </ul>
          <Link className="plain-link" href="/about/author">작가 소개 보기</Link>
        </div>
      </section>

      {winterReadingClass.visible && <section className="program-section-band program-audience">
        <div className="wrap reading-winter-overview">
          <div className="reading-winter-overview-main">
            <h2>{winterReadingClass.title}</h2>
            <ul className="reading-subjects">{winterReadingClass.subjects.map(subject => <li key={subject}>{subject}</li>)}</ul>
            <Link className="pill filled" href={winterReadingClass.href}>방학 특강 안내 보기</Link>
          </div>
          <div className="reading-winter-overview-copy">
            <h3>{winterReadingClass.introTitle}</h3>
            <p>{winterReadingClass.intro}</p>
          </div>
        </div>
      </section>}

      <section className="wrap program-section-band">
        <h2>실제 수업 및 성장 사례</h2>
        <figure className="reading-classroom">
          <Image src={classroom} alt="학생 얼굴을 가린 신도림 교습소 수업 사진" sizes="(max-width: 720px) 92vw, 760px" />
          <figcaption>생각글방 독서논술 교습소 수업</figcaption>
        </figure>
        {reviews.length > 0 && <ReviewCards items={reviews} programs={programs} />}
        <Link className="pill" href="/reading/reviews">수업 후기 및 성장 사례 보기</Link>
      </section>

      <ProgramCta title="우리 아이의 읽기와 쓰기, 어디서부터 시작할까요?"
        description="글쓰기 진단 → 상담 → 체험수업 → 등록">
        <Link className="pill" href={readingConsultationPath}>상담 및 체험수업 신청</Link>
      </ProgramCta>
    </main>
    <Footer reading />
  </>;
}
