import { ProgramReviewList } from "@/components/review-page";
import Image from "next/image";
import { Check } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WritingClassFaq } from "@/components/writing-class-faq";
import brunchPhoto from "../public/images/brunch.png";
import "./book-writing-class.css";
import "./free-book-writing-class.css";

const duration = "21일(3주)";
const enrollment = "#brunch-enrollment";
const applyLabel = "브런치 작가 도전 신청하기";

export const brunchProgram = {
  title: "생각글방 브런치 작가 도전 프로젝트",
  description: `${duration} 동안 매일 글을 쓰고 단톡방에 인증하며 브런치 작가에 도전합니다. ZOOM OT 강의에서 시작해 신청용 원고와 작가 활동 계획을 준비합니다.`,
};

const audience = [
  "브런치 작가에 도전하고 싶은 분",
  "글을 쓰고 싶지만 어디서부터 시작해야 할지 막막한 분",
  "나만의 경험과 이야기를 글로 남기고 싶은 분",
  "꾸준히 글 쓰는 습관을 만들고 싶은 분",
  "작가 소개와 신청용 원고 작성이 어려운 분",
  "책쓰기의 첫걸음을 시작하고 싶은 분",
];

const weeks = [
  {title: "나만의 이야기 찾기", text: "브런치 글을 참고해 내 경험에서 글감을 찾습니다."},
  {title: "작가로서 글쓰기", text: "매일 글을 쓰며 방향을 잡고 작가 소개를 씁니다."},
  {title: "브런치 작가 신청", text: "원고와 활동 계획을 다듬어 작가에 신청합니다."},
];

const information = [
  ["진행 기간", duration],
  ["교육비", "150,000원"],
  ["진행 방식", "ZOOM OT 강의 및 온라인 글쓰기"],
  ["참여 방법", "21일 동안 글쓰기 및 단톡방 인증"],
  ["수강 혜택", "《브런치 작가 되는 글쓰기》 전자책 제공"],
  ["수업 일정", "모집 공지 참고"],
];

const faq = [
  {question: "글쓰기가 처음이어도 참여할 수 있나요?", answer: "네. 자신의 경험에서 글감을 찾고 매일 글을 쓰는 과정부터 시작합니다."},
  {question: "글쓰기 주제가 정해지지 않아도 괜찮을까요?", answer: "네. 첫 주에 나의 경험과 관심사를 정리하며 글쓰기 주제를 찾습니다."},
  {question: "21일 동안 어떻게 진행되나요?", answer: "ZOOM OT 강의로 시작하고, 21일 동안 매일 쓴 글을 단톡방에 인증하며 함께 씁니다."},
  {question: "브런치 작가 신청은 어떻게 하나요?", answer: "3주 차에 신청용 원고를 다듬고 작가 활동 계획을 작성한 뒤 브런치에 작가 신청을 합니다."},
  {question: "브런치 작가 승인이 보장되나요?", answer: "브런치 작가 승인은 플랫폼의 심사에 따라 결정되며, 이 과정에서 승인을 보장하지는 않습니다."},
];

function BrunchApply({applicationUrl, secondary = false, inEnrollment = false}: {
  applicationUrl?: string;
  secondary?: boolean;
  inEnrollment?: boolean;
}) {
  if (!applicationUrl && inEnrollment) return <button type="button" className="pill" disabled>{applyLabel}</button>;
  return <a className={secondary ? "pill" : "pill filled"} href={applicationUrl ?? enrollment}>{applyLabel}</a>;
}

export function BrunchProgram({applicationUrl}: {applicationUrl?: string}) {
  return <>
    <Header />
    <main id="main" className="writing-class free-writing-class brunch-program">
      <section className="wrap writing-class-hero">
        <div>
          <p className="eyebrow">BRUNCH WRITING PROJECT</p>
          <h1>나의 이야기를 쓰고,<br />브런치 작가에 도전하세요.</h1>
          <p className="writing-class-subtitle">{brunchProgram.title}</p>
          <p>21일 동안 매일 글을 쓰며 나만의 이야기를 발견합니다.</p>
          <p>작가 소개부터 신청용 원고까지 준비하며 브런치 작가에 도전해 보세요.</p>
          <div className="writing-class-actions"><BrunchApply applicationUrl={applicationUrl} /></div>
        </div>
        <Image src={brunchPhoto} alt="노트북이 놓인 글쓰기 작업 공간" sizes="(max-width: 720px) 88vw, 40vw" preload />
      </section>

      <div className="writing-class-highlights">
        <dl className="wrap" aria-label="브런치 작가 도전 핵심 특징">
          <div><dt>집중 글쓰기</dt><dd>21일</dd></div>
          <div><dt>브런치 작가 신청</dt><dd>브런치 작가 도전</dd></div>
          <div><dt>브런치 작가 되는 글쓰기</dt><dd>전자책</dd></div>
        </dl>
      </div>

      <section className="wrap writing-class-section">
        <h2>이런 분들께 추천합니다.</h2>
        <ul className="writing-class-checklist">
          {audience.map(item => <li key={item}><Check aria-hidden="true" size={17} /><span>{item}</span></li>)}
        </ul>
      </section>

      <section className="wrap writing-class-section">
        <p className="eyebrow">WRITING CURRICULUM</p>
        <h2>21일, 브런치 작가가 되기 위한 여정</h2>
        <ol className="free-writing-topics">
          {weeks.map(({title, text}, index) => <li key={title}>
            <p className="eyebrow">WEEK {String(index + 1).padStart(2, "0")}</p>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>)}
        </ol>
      </section>

      <div className="wrap writing-class-section writing-class-closing">
        <section className="writing-class-enrollment" id="brunch-enrollment">
          <p className="eyebrow">CLASS INFORMATION</p>
          <h2>브런치 작가 도전 신청 안내</h2>
          <dl className="free-writing-information">
            {information.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          <div className="writing-class-actions"><BrunchApply applicationUrl={applicationUrl} inEnrollment /></div>
          {!applicationUrl && <p>신청 링크는 모집 공지에서 안내합니다.</p>}
        </section>
        <WritingClassFaq items={faq} />
      </div>

      <div className="wrap free-writing-cta">
        <section className="closing-banner">
          <div>
            <h2>당신의 이야기가 작가의 첫걸음이 됩니다.</h2>
            <p>생각글방과 함께 브런치 작가에 도전하세요.</p>
          </div>
          <BrunchApply applicationUrl={applicationUrl} secondary />
        </section>
      </div>
    <ProgramReviewList path="/writing/brunch" />
    </main>
    <Footer />
  </>;
}
