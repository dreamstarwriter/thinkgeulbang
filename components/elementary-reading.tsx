import Image from "next/image";
import Link from "next/link";
import { BookOpen, Newspaper, MessagesSquare, PenLine } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProgramCards, ProgramCta, ProgramHero, ProgramHighlights } from "@/components/writing-program";
import { ProgramReviewList } from "@/components/review-page";
import { readingConsultationPath } from "@/content/reading-center";
import classroom from "../public/images/reading-elementary/lesson.webp";
import gradeTwo from "../public/images/reading-elementary/grade-2.webp";
import gradeFour from "../public/images/reading-elementary/grade-4.webp";
import gradeSix from "../public/images/reading-elementary/grade-6.webp";
import "./reading-center.css";
import "./elementary-reading.css";

export const elementaryReadingPath = "/reading/elementary";

export const elementaryReadingMetadata = {
  title: "신도림 초등 독서논술 | 생각글방 독서논술",
  description: "신도림 생각글방 초등 독서논술은 학년별 자체 제작 교재를 활용하여 문학·비문학 읽기, 신문논술, 비경쟁 토론, 글쓰기 및 개별 첨삭을 지도합니다.",
};


const roadmap = [
  { grade: "초등 1~2학년", title: "즐겁게 읽고 쓰기", goals: ["책 읽는 즐거움", "어휘와 내용 이해", "자신의 생각 말하기", "문장 쓰기"] },
  { grade: "초등 3~4학년", title: "생각을 정리하고 표현하기", goals: ["중심 내용 파악", "질문과 요약", "문장 연결하기", "문단 구성하기"] },
  { grade: "초등 5~6학년", title: "스스로 글을 완성하기", goals: ["문학·비문학 독해", "근거를 갖춘 토론", "개요 작성과 문단 구성", "목적에 맞는 글쓰기"] },
];

const methods = [
  { title: "문학 읽기", text: "작품의 내용을 이해하고 인물과 사건, 주제에 대해 생각하며 책의 특성에 맞는 글을 씁니다.", icon: BookOpen },
  { title: "비문학 읽기", text: "글의 구조와 핵심 내용을 파악하는 구조 독해 전략을 익힙니다.", icon: Newspaper },
  { title: "신문 읽기와 비경쟁 토론", text: "신문 기사의 핵심 내용을 파악하고 사실과 의견을 구분합니다. 기사에서 찾은 근거로 자신의 생각을 설명하고, 친구들의 의견을 들으며 함께 대안을 찾습니다.", icon: MessagesSquare },
  { title: "장르별 글쓰기", text: "교과와 시사 주제를 바탕으로 글의 목적에 맞게 내용을 구성하고 완성합니다.", icon: PenLine },
];

const materials = [
  { title: "초등 2학년 월간 교재", image: gradeTwo },
  { title: "초등 4학년 월간 교재", image: gradeFour },
  { title: "초등 6학년 월간 교재", image: gradeSix },
];

const progress = ["독해력·글쓰기 진단", "학년별 어휘 과제 및 시험", "매주 글쓰기와 개별 첨삭", "학생별 글쓰기 성장 관리"];

export function ElementaryReading() {
  return <>
    <Header reading />
    <main id="main" className="writing-class writing-program reading-center elementary-reading">
      <ProgramHero eyebrow="ELEMENTARY READING & WRITING" title="초등 독서논술"
        subtitle="책을 읽는 힘에서 생각을 쓰는 힘까지"
        image={classroom} alt="학생 얼굴을 가린 생각글방 초등 독서논술 수업 사진"
        action={<Link className="pill filled" href={readingConsultationPath}>수업 상담 신청</Link>}>
        <p>책의 특성에 맞게 읽고, 질문하고, 자신의 생각을 글로 표현합니다. 스스로 글을 구성하고 완성하는 힘을 기릅니다.</p>
      </ProgramHero>

      <ProgramHighlights label="월간 수업 구성" heading="월간 수업 구성" items={[
        ["필독서 읽기", "월 2회"], ["신문논술", "월 1회"], ["토론 수업", "월 1회"], ["글쓰기 및 개별 첨삭", "매주"],
      ]} />

      <section className="wrap program-section-band">
        <h2>학년별로 자라는 읽기와 쓰기의 힘</h2>
        <p className="program-intro">학년별 교육 목표입니다. 실제 모집 학년은 상담 시 확인해 주세요.</p>
        <div className="elementary-roadmap">{roadmap.map(({ grade, title, goals }) =>
          <article className="reading-card" key={grade}>
            <p className="eyebrow">{grade}</p><h3>{title}</h3>
            <ul>{goals.map(goal => <li key={goal}>{goal}</li>)}</ul>
          </article>)}</div>
      </section>

      <section className="program-section-band program-audience">
        <div className="wrap">
          <h2>책의 특성에 맞게 읽고, 목적에 맞게 씁니다.</h2>
          <p className="program-intro">정독으로 어휘와 핵심 내용을 확인합니다. 질문하고 토론한 뒤 개요를 짜고, 한 편의 글을 쓰며 문장 피드백을 받습니다.</p>
          <ProgramCards items={methods} prefix="POINT" />
        </div>
      </section>

      <section className="wrap program-section-band">
        <h2>생각글방 자체 제작 교재</h2>
        <ul className="elementary-roadmap elementary-materials">{materials.map(({ title, image }) =>
          <li className="reading-card" key={title}>
            <Image src={image} alt={title + " 표지"} sizes="(max-width: 720px) 45vw, 20vw" />
            <h3>{title}</h3>
          </li>)}</ul>
      </section>

      <section className="program-section-band program-steps">
        <div className="wrap">
          <h2>매주 읽고 쓰며 성장합니다.</h2>
          <ol className="reading-philosophy elementary-four">{progress.map((item, index) =>
            <li key={item} className={index === 1 ? "elementary-vocabulary-step" : undefined}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ol>
        </div>
      </section>

      <section className="wrap program-section-band">
        <h2>수업 준비 안내</h2>
        <p>필독서는 3개월 단위로 안내하며, 자체 제작 교재는 매월 첫째 주에 전달합니다. 수업 전 도서를 읽고 어휘 과제를 준비합니다.</p>
      </section>

      <ProgramReviewList path={elementaryReadingPath} />
      <ProgramCta title="스스로 읽고, 생각하고, 쓰는 아이" description="생각글방에서 읽기와 쓰기의 힘을 함께 키워 갑니다.">
        <div className="elementary-links">
          <Link className="pill" href={readingConsultationPath}>상담 및 체험수업 신청</Link>
          <Link href="/reading/reviews">수업 후기 및 성장 사례</Link>
        </div>
      </ProgramCta>
    </main>
    <Footer reading />
  </>;
}
