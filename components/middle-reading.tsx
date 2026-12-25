import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProgramCta, ProgramHero, ProgramHighlights } from "@/components/writing-program";
import { ProgramReviewList } from "@/components/review-page";
import { readingConsultationPath } from "@/content/reading-center";
import classroom from "../public/images/reading-middle/classroom.webp";
import workbook from "../public/images/reading-middle/workbook.webp";
import stories from "../public/images/reading-middle/short-stories.webp";
import korean from "../public/images/reading-middle/korean.webp";
import grammar from "../public/images/reading-middle/grammar.webp";
import writing from "../public/images/reading-middle/writing-example.webp";
import feedback from "../public/images/reading-middle/feedback-example.webp";
import "./reading-center.css";
import "./middle-reading.css";

export const middleReadingPath = "/reading/middle";
export const middleReadingMetadata = {
  title: "신도림 중등 독서논술 | 생각글방 독서논술",
  description: "문학·비문학 독해, 국어 문법, 신문논술과 개별 첨삭으로 중등 국어 내신과 수행평가를 준비합니다.",
};

const lessons = [
  "문학 필독서 읽기와 글쓰기",
  "한국 단편소설 분석과 국어 문법",
  "교과 연계 독서와 비문학 독해",
  "신문논술과 토론",
];

const skills = [
  ["문학", "작품 해석과 문학 개념어"],
  ["비문학", "구조 독해와 자료 분석"],
  ["국어 문법", "문법의 이해와 적용"],
  ["글쓰기", "서술형·논술형·수행평가 대비"],
];

const books = [
  { title: "생각글방 자체 제작 교재", image: workbook },
  { title: "한국단편소설 40", image: stories },
  { title: "꿈틀 중학국어", image: korean },
  { title: "빠작 첫 문법", image: grammar },
];

const examples = [
  { image: writing, caption: "중등 학생 글쓰기 발췌" },
  { image: feedback, caption: "문장 표현 개별 첨삭 발췌" },
];

export function MiddleReading() {
  return <>
    <Header reading />
    <main id="main" className="writing-class writing-program reading-center middle-reading">
      <ProgramHero eyebrow="MIDDLE SCHOOL READING & WRITING" title="중등 독서논술"
        subtitle="읽는 힘을 넘어, 분석하고 논리적으로 쓰는 힘으로"
        image={classroom} alt="중등 국어 설명회 자료가 준비된 생각글방 교습소"
        action={<Link className="pill filled" href={readingConsultationPath}>중등 독서논술 상담 신청</Link>}>
        <p>문학·비문학 독해, 국어 문법, 논리적 글쓰기를 통해 중등 국어 내신과 수행평가에 필요한 역량을 기릅니다.</p>
      </ProgramHero>

      <section className="wrap program-section-band">
        <h2>생각글방 중등 교육과정</h2>
        <ol className="middle-four">{lessons.map((label, index) => <li className="reading-card" key={label}>
          <p className="eyebrow">{index + 1}차시</p><h3>{label}</h3>
        </li>)}</ol>
        <p className="middle-note"><strong>공통 학습</strong> · 어휘·개념어, 주간 생각글방, 글쓰기 및 개별 첨삭</p>
      </section>

      <ProgramHighlights label="국어 내신과 수행평가로 이어지는 독서논술"
        heading="국어 내신과 수행평가로 이어지는 독서논술"
        items={skills.map(([label, text]) => [text, label])} />

      <section className="wrap program-section-band">
        <h2>중등 수업 교재</h2>
        <p className="program-intro">예비 중1 기준 교재이며 학년별로 달라질 수 있습니다.</p>
        <ul className="middle-four middle-books">{books.map(({ title, image }) => <li className="reading-card" key={title}>
          <Image src={image} alt={title + " 표지"} sizes="(max-width: 720px) 42vw, 18vw" />
          <h3>{title}</h3>
        </li>)}</ul>
        <p className="middle-note"><strong>주간 생각글방</strong> · 교과 개념어를 복습하고 읽기와 글쓰기 과제를 이어갑니다.</p>
      </section>

      <section className="program-section-band program-audience">
        <div className="wrap">
          <h2>글쓰기와 개별 첨삭</h2>
          <p className="program-intro">주제에 맞는 글쓰기, 타당한 근거, 논리적인 문단 구성, 자연스러운 문장 표현까지 학생별로 지도합니다.</p>
          <div className="reading-two-columns middle-examples">{examples.map(({ image, caption }) => <figure key={caption}>
            <Image src={image} alt={caption} sizes="(max-width: 720px) 90vw, 45vw" />
            <figcaption>{caption}</figcaption>
          </figure>)}</div>
          <Link className="pill" href="/reading/reviews">수업 후기 및 성장 사례 보기</Link>
        </div>
      </section>

      <ProgramReviewList path={middleReadingPath} />
      <ProgramCta title="고등 국어까지 이어지는 읽기와 쓰기의 힘" description="">
        <div className="middle-links">
          <Link className="pill" href={readingConsultationPath}>중등 독서논술 상담 신청</Link>
        </div>
      </ProgramCta>
    </main>
    <Footer reading />
  </>;
}
