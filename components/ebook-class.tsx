import { ProgramReviewList } from "@/components/review-page";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ebookAiTopics, ebookAudience, ebookClassTerms, ebookExampleGroups, ebookFaq, ebookReviews, ebookSteps } from "@/content/ebook-class";
import readerPhoto from "../public/images/ebook.png";
import writingPhoto from "../public/images/hero.png";
import "./book-writing-class.css";
import "./free-book-writing-class.css";
import "./ebook-class.css";

const enrollment = "#ebook-enrollment";
const applyLabel = "전자책 출간 과정 신청하기";
const exampleGroups = ebookExampleGroups.filter(group => group.books.length > 0);

function EbookApply({ secondary = false, inEnrollment = false }: { secondary?: boolean; inEnrollment?: boolean }) {
  if (ebookClassTerms.applicationUrl) {
    return <a className={secondary ? "pill" : "pill filled"} href={ebookClassTerms.applicationUrl}
      target="_blank" rel="noopener noreferrer">{applyLabel}<span className="sr-only"> (새 탭)</span></a>;
  }
  if (inEnrollment) return <button type="button" className="pill" disabled>{applyLabel}</button>;
  return <a className={secondary ? "pill" : "pill filled"} href={enrollment}>{applyLabel}</a>;
}

export function EbookClass() {
  const information = [
    ["교육비", ebookClassTerms.tuition],
    ["교육 기간", "4주"],
    ["수업 방식", "ZOOM 강의 및 전자책 집필"],
    ["수업 일정", "모집 공지 참고"],
    ["신청 방법", "온라인 신청서 작성"],
  ];

  return <>
    <Header />
    <main id="main" className="writing-class free-writing-class ebook-class">
      <section className="wrap writing-class-hero">
        <div>
          <p className="eyebrow">E-BOOK PUBLISHING CLASS</p>
          <h1>나의 경험과 노하우를<br />한 권의 전자책으로.</h1>
          <p className="writing-class-subtitle">생각글방 전자책 e-클래스</p>
          <p>무엇을 써야 할지 고민하는 순간부터 기획, 집필, 편집, 디자인, 출간까지.</p>
          <p>AI를 활용하여 나만의 첫 전자책을 완성해 보세요.</p>
          <div className="writing-class-actions"><EbookApply /></div>
        </div>
        <Image src={readerPhoto} alt="책상 위 전자책 리더기" sizes="(max-width: 720px) 88vw, 40vw" preload />
      </section>

      <div className="writing-class-highlights">
        <dl className="wrap" aria-label="전자책 e-클래스 핵심 특징">
          <div><dt>전자책 완성 과정</dt><dd>4주</dd></div>
          <div><dt>기획부터 집필까지</dt><dd>AI 활용</dd></div>
          <div><dt>편집 및 등록 안내</dt><dd>전자책 출간</dd></div>
        </dl>
      </div>

      <section className="wrap writing-class-section">
        <h2>이런 분들과 함께하고 싶습니다.</h2>
        <ul className="writing-class-checklist">
          {ebookAudience.map(item => <li key={item}><Check size={17} aria-hidden="true" /><span>{item}</span></li>)}
        </ul>
      </section>

      <section className="wrap writing-class-section">
        <p className="eyebrow">WHAT YOU WILL LEARN</p>
        <h2>한 권의 전자책이 만들어지는 과정</h2>
        <ol className="free-writing-topics">
          {ebookSteps.map(({title, text}) => <li key={title}>
            <h3>{title}</h3><p>{text}</p>
          </li>)}
        </ol>
        <p className="ebook-note">위 4단계는 교육 내용의 구분입니다. ZOOM 강의 일정은 모집 공지를 참고해 주세요.</p>
      </section>

      <section className="wrap writing-class-section ebook-ai">
        <Image src={writingPhoto} alt="책과 노트를 펼쳐 놓은 글쓰기 작업 공간" sizes="(max-width: 720px) 90vw, 38vw" />
        <div>
          <p className="eyebrow">AI &amp; WRITING</p>
          <h2>AI는 글쓰기를 돕는 도구입니다.</h2>
          <p>내 경험을 바탕으로 쓰고, AI로 아이디어와 문장을 다듬습니다. 주제 선정부터 퇴고까지 직접 연습합니다.</p>
          <ul className="writing-class-checklist">
            {ebookAiTopics.map(topic => <li key={topic}><Check size={17} aria-hidden="true" /><span>{topic}</span></li>)}
          </ul>
        </div>
      </section>

      {exampleGroups.length > 0 && <section className="wrap writing-class-section">
        <p className="eyebrow">OUR E-BOOKS</p>
        <h2>생각글방과 함께 완성한 전자책</h2>
        {exampleGroups.map(({label, books}) => <div className="ebook-example-group" key={label}>
          <h3>{label}</h3>
          <ul className="ebook-books">
            {books.map(book => <li key={book.buyUrl}>
              <div className="ebook-cover"><Image src={book.cover} fill sizes="130px" alt={book.title + " 표지"} /></div>
              <h4>{book.title}</h4><p>{book.author}</p>
              <a className="pill" href={book.buyUrl} target="_blank" rel="noopener noreferrer"
                aria-label={book.title + " 구매하기 (새 탭)"}>구매하기 <span aria-hidden="true">↗</span></a>
            </li>)}
          </ul>
        </div>)}
      </section>}

      <section className="wrap writing-class-section">
        <p className="eyebrow">CLASS BENEFITS</p>
        <h2>전자책 e-클래스 수강 혜택</h2>
        <div className="ebook-benefits">
          <article>
            <h3>글쓰기 전자책 2권 제공</h3>
            <ul><li>《블로그로 글쓰기 연습하는 법》</li><li>《전자책으로 글쓰기 연습하는 법》</li></ul>
          </article>
          <article>
            <h3>책쓰기 정규과정 연계 혜택</h3>
            <p>책쓰기 정규과정 수강 시 {ebookClassTerms.regularClassCredit} 차감</p>
            <Link className="pill" href="/book-writing/regular">책쓰기 정규과정 알아보기 <span aria-hidden="true">→</span></Link>
          </article>
        </div>
        <p className="ebook-note">교육비와 혜택은 기존 4기 모집 기준입니다. 최신 조건은 모집 공지를 확인해 주세요.</p>
      </section>

      {ebookReviews.length > 0 && <section className="wrap writing-class-section">
        <p className="eyebrow">CLASS REVIEW</p>
        <h2>전자책 쓰기에 도전한 사람들</h2>
        <div className="challenge-reviews">
          {ebookReviews.map(({title, quote, source}) => <figure key={title}>
            <h3>{title}</h3><blockquote>“{quote}”</blockquote><figcaption>{source}</figcaption>
          </figure>)}
        </div>
      </section>}

      <div className="wrap writing-class-section writing-class-closing">
        <section className="writing-class-enrollment" id="ebook-enrollment">
          <p className="eyebrow">CLASS INFORMATION</p>
          <h2>전자책 출간 과정 신청 안내</h2>
          <dl className="free-writing-information ebook-information">
            {information.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          <div className="writing-class-actions"><EbookApply inEnrollment /></div>
          {!ebookClassTerms.applicationUrl && <p className="ebook-note">신청 준비 중 · 신청 링크는 모집 공지에서 안내합니다.</p>}
        </section>
        <section className="writing-class-faq-panel">
          <h2>자주 묻는 질문</h2>
          <div className="writing-class-faq">
            {ebookFaq.map(({question, answer}) => <details key={question}>
              <summary>{question}</summary><p>{answer}</p>
            </details>)}
          </div>
        </section>
      </div>

      <div className="wrap free-writing-cta">
        <section className="closing-banner">
          <div>
            <h2>당신의 경험은 누군가에게 필요한 지식입니다.</h2>
            <p>생각글방과 함께 나만의 첫 전자책을 시작해 보세요.</p>
          </div>
          <EbookApply secondary />
        </section>
      </div>
    <ProgramReviewList path="/writing/ebook" />
    </main>
    <Footer />
  </>;
}
