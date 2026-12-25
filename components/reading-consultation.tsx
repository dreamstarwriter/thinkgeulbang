import { ProgramAction } from "./program-action";
import { phone, dial } from "@/content/application-channels";
import { Header } from "./header";
import { Footer } from "./footer";
import { ProgramCta } from "./writing-program";
import { WritingClassFaq } from "./writing-class-faq";
import { ReadingDirections } from "./reading-directions";
import { ProgramReviewList } from "./review-page";
import { readingConsultationPath } from "@/content/reading-center";
import "./reading-center.css";
import "./reviews.css";
import "./reading-consultation.css";

const steps = [
  { title: "상담 신청", text: "학생 학년 및 수업 문의" },
  { title: "전화/방문 상담 및 진단", text: "독해력과 글쓰기 수준 확인" },
  { title: "정규반 등록", text: "적합한 반 배정 및 수업 안내" },
];

const faq = [
  { question: "수업은 어떤 방식으로 진행되나요?", answer: "학년별 교육과정에 따라 필독서 읽기, 질문, 토론, 글쓰기 및 개별 첨삭을 진행합니다." },
  { question: "수업 시간표는 어떻게 확인하나요?", answer: "학년별 수업 시간과 모집 가능 여부는 상담 시 안내합니다." },
  { question: "독서 수준이 낮아도 수강할 수 있나요?", answer: "학생의 독서 습관과 글쓰기 수준을 살펴 적합한 수업을 안내합니다." },
  { question: "수업 교재는 어떻게 준비하나요?", answer: "자체 제작 수업 교재는 배부하며 필독 도서와 부교재는 별도로 안내합니다." },
];

export function ReadingConsultation() {
  return <>
    <Header reading />
    <main id="main" className="writing-class writing-program review-page reading-consultation">
      <section className="review-hero">
        <div className="wrap text-white">
          <p className="eyebrow">CONSULTATION &amp; REGISTRATION</p>
          <h1>상담 및 등록 안내</h1>
          <p><strong>우리 아이에게 맞는 독서논술의 시작</strong></p>
          <p>아이의 독서 습관과 글쓰기 수준을 살피고 적합한 수업을 안내합니다.</p>
        </div>
      </section>

      <section className="wrap program-section-band">
        <h2>상담 및 등록 절차</h2>
        <ol className="reading-registration-steps">
          {steps.map(({ title, text }, index) => <li className="reading-card" key={title}>
            <p className="eyebrow">STEP {String(index + 1).padStart(2, "0")}</p>
            <h3>{title}</h3><p>{text}</p>
          </li>)}
        </ol>
      </section>

      <section className="program-section-band program-audience" id="reading-consultation-options">
        <div className="wrap">
          <h2>상담 신청 방법</h2>
          <div className="reading-two-columns">
            <article className="reading-card">
              <h3>온라인 상담 신청</h3>
              <ProgramAction id="consultation" label="온라인 상담 신청" />
            </article>
            <article className="reading-card">
              <h3>전화·문자 문의</h3>
              <p>{phone}</p>
              <p>수업 중에는 문자로 문의해 주세요.</p>
              <div className="reading-consultation-actions">
                <a href={"tel:" + dial} className="pill">전화하기</a>
                <a href={"sms:" + dial} className="pill filled">문자 보내기</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <div className="wrap program-section-band"><WritingClassFaq items={faq} /></div>
      <div className="wrap program-section-band"><ReadingDirections /></div>
      <ProgramReviewList path={readingConsultationPath} />
      <ProgramCta title="읽고 쓰는 힘, 생각글방에서 시작하세요." description="">
        <ProgramAction id="consultation" primary={false} label="수업 상담 신청" />
      </ProgramCta>
    </main>
    <Footer reading />
  </>;
}