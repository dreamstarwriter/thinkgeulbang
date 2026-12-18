import { ProgramReviewList } from "@/components/review-page";
import Image from "next/image";
import { Check } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import writingPhoto from "../public/images/hero.png";
import "./book-writing-class.css";
import "./free-book-writing-class.css";
import "./one-sentence.css";

const audience = [
  "글쓰기를 처음 시작하는 분",
  "글을 쓰고 싶지만 자신이 없는 분",
  "블로그 글쓰기를 시작하고 싶은 분",
  "일상과 생각을 기록하고 싶은 분",
  "언젠가 내 이름으로 책을 내고 싶은 분",
  "부담 없이 글쓰기 습관을 시작하고 싶은 분",
];

const steps = [
  { title: "오늘의 글감 받기", text: "매일 제공되는 글쓰기 주제를 확인하고 자신의 경험과 생각을 떠올립니다." },
  { title: "한 문단 쓰기", text: "하나의 생각을 한 문단으로 표현합니다." },
  { title: "함께 나누기", text: "생각글방 단체 채팅방에 글을 공유하고 다른 참여자의 글을 읽습니다. 함께 7일을 완주하며 글쓰기 습관을 만들어 갑니다." },
];

const information = [
  ["교육 대상", "글쓰기를 처음 시작하고 싶은 분"],
  ["진행 기간", "7일"],
  ["글쓰기 분량", "하루 한 문단"],
  ["진행 방식", "온라인 글쓰기 및 단체 채팅방 공유"],
  ["모집 일정", "추후 안내"],
];

const faq = [
  { question: "글쓰기가 처음이어도 참여할 수 있나요?", answer: "네. 하루 한 문단부터 시작하는 글쓰기 입문 프로그램입니다." },
  { question: "하루에 얼마나 써야 하나요?", answer: "하나의 생각을 한 문단으로 표현합니다." },
  { question: "어떤 내용으로 글을 쓰나요?", answer: "매일 제공되는 글감을 바탕으로 자신의 일상과 경험, 생각을 기록합니다." },
  { question: "쓴 글은 어디에 공유하나요?", answer: "생각글방 단체 채팅방에 글을 공유하고 다른 참여자의 글도 읽습니다." },
  { question: "모집 일정과 신청 방법은 어디에서 확인하나요?", answer: "모집 일정과 신청 링크가 확정되면 이 페이지에서 안내합니다." },
];

export function OneSentence() {
  return <>
    <Header />
    <main id="main" className="writing-class free-writing-class one-sentence">
      <section className="wrap writing-class-hero">
        <div>
          <p className="eyebrow">7-DAY WRITING PROGRAM</p>
          <h1>1일 1문장,<br />나를 쓰는 일주일</h1>
          <p className="writing-class-subtitle">생각글방 글쓰기 입문 프로그램</p>
          <p>처음부터 긴 글을 쓰지 않아도 괜찮습니다.</p>
          <p>하루 한 문단, 일주일 동안 나의 생각과 일상을 글로 기록해 보세요.</p>
          <div className="writing-class-actions">
            <a className="pill filled" href="#one-sentence-enrollment">1일 1문장 신청하기</a>
          </div>
        </div>
        <Image src={writingPhoto} alt="펜으로 노트에 글을 쓰는 모습" sizes="(max-width: 720px) 88vw, 40vw" preload />
      </section>

      <div className="writing-class-highlights">
        <dl className="wrap" aria-label="1일 1문장 핵심 특징">
          <div><dt>나를 쓰는 일주일</dt><dd>7일</dd></div>
          <div><dt>하루 글쓰기 분량</dt><dd>한 문단</dd></div>
          <div><dt>함께 쓰는 글쓰기</dt><dd>온라인</dd></div>
        </dl>
      </div>

      <section className="wrap writing-class-section">
        <p className="eyebrow">ABOUT THE PROGRAM</p>
        <h2>글쓰기, 왜 1일 1문장부터 시작할까요?</h2>
        <div className="sentence-intro">
          <p>처음부터 A4 한 장을 쓰겠다는 목표를 세우면 글쓰기가 부담스러워집니다. 하루 한 문단이라면 누구나 시작할 수 있습니다.</p>
          <p>길게 쓰지 않아도 괜찮습니다. 일주일 동안 매일 조금씩 자신의 생각을 글로 표현해 보세요.</p>
          <p className="sentence-emphasis"><strong>문장이 모여 생각이 되고, 생각이 모여 한 편의 글이 됩니다.</strong></p>
        </div>
      </section>

      <section className="wrap writing-class-section">
        <h2>이런 분들과 함께하고 싶습니다.</h2>
        <ul className="writing-class-checklist">
          {audience.map(item => <li key={item}><Check size={17} aria-hidden="true" /><span>{item}</span></li>)}
        </ul>
      </section>

      <section className="wrap writing-class-section">
        <p className="eyebrow">HOW IT WORKS</p>
        <h2>하루 한 문단, 이렇게 진행합니다.</h2>
        <ol className="free-writing-topics">
          {steps.map(({title, text}, index) => <li key={title}>
            <p className="eyebrow">STEP {String(index + 1).padStart(2, "0")}</p>
            <h3>{title}</h3><p>{text}</p>
          </li>)}
        </ol>
      </section>

      <div className="wrap writing-class-section writing-class-closing">
        <section className="writing-class-enrollment" id="one-sentence-enrollment">
          <p className="eyebrow">CLASS INFORMATION</p>
          <h2>1일 1문장 신청 안내</h2>
          <dl className="free-writing-information">
            {information.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          <p className="sentence-application-note">신청 링크는 추후 안내합니다.</p>
        </section>
        <section className="writing-class-faq-panel">
          <h2>자주 묻는 질문</h2>
          <div className="writing-class-faq">
            {faq.map(({question, answer}) => <details key={question}>
              <summary>{question}</summary><p>{answer}</p>
            </details>)}
          </div>
        </section>
      </div>

      <div className="wrap free-writing-cta">
        <section className="closing-banner">
          <div>
            <h2>오늘의 한 문단으로 시작해 보세요.</h2>
            <p>생각글방과 함께 나를 쓰는 일주일을 시작하세요.</p>
          </div>
          <a className="pill" href="#one-sentence-enrollment">1일 1문장 신청하기</a>
        </section>
      </div>
    <ProgramReviewList path="/writing/one-sentence" />
    </main>
    <Footer />
  </>;
}
