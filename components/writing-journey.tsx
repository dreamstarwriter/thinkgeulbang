import { ProgramReviewList } from "@/components/review-page";
import Image from "next/image";
import { Check } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WritingClassFaq } from "@/components/writing-class-faq";
import { journeyApplicationUrl, journeyAudience, journeyFaq, journeyInformation, journeyWeeks } from "@/content/writing-journey";
import writingPhoto from "../public/images/hero.png";
import "./book-writing-class.css";
import "./free-book-writing-class.css";
import "./writing-journey.css";

function JourneyApply({ full = false, primary = true }: { full?: boolean; primary?: boolean }) {
  return <a className={primary ? "pill filled" : "pill"} href={journeyApplicationUrl ?? "#writing-journey-enrollment"}>
    {full ? "쓰다 보면 작가 신청하기" : "쓰보작 신청하기"}
  </a>;
}

export function WritingJourney() {
  return <>
    <Header />
    <main id="main" className="writing-class free-writing-class">
      <section className="wrap writing-class-hero">
        <div>
          <p className="eyebrow">21-DAY WRITING PROGRAM</p>
          <h1>매일 쓰는 21일,<br />쓰다 보면 작가</h1>
          <p className="writing-class-subtitle">생각글방 온라인 글쓰기 프로그램</p>
          <p>글을 쓰고 싶지만 자꾸 미루고 있나요?</p>
          <p>하루 한 편, 21일 동안 함께 글을 쓰며 나만의 글쓰기 습관을 만들어 보세요.</p>
          <div className="writing-class-actions"><JourneyApply full /></div>
        </div>
        <Image src={writingPhoto} alt="책상에서 노트에 글을 쓰는 모습" sizes="(max-width: 720px) 90vw, 40vw" preload />
      </section>

      <div className="writing-class-highlights">
        <dl className="wrap" aria-label="쓰다 보면 작가 핵심 특징">
          <div><dt>3주 글쓰기</dt><dd>21일</dd></div>
          <div><dt>매일 글쓰기 실천</dt><dd>하루 한 편</dd></div>
          <div><dt>함께 쓰는 글쓰기</dt><dd>온라인</dd></div>
        </dl>
      </div>

      <section className="wrap writing-class-section">
        <p className="eyebrow">ABOUT THE PROGRAM</p>
        <h2>쓰다 보면 작가란?</h2>
        <div className="journey-prose">
          <p>쓰다 보면 작가(쓰보작)는 21일 동안 매일 글을 쓰며 글쓰기 습관을 만드는 온라인 글쓰기 프로그램입니다.</p>
          <p>블로그에 쓰는 글도 좋고, 브런치에 쓰는 글도 좋습니다. 나만의 문서에 기록하는 글도 좋습니다.</p>
          <p>무엇을 쓰든, 어디에 쓰든 괜찮습니다. 매일 글을 쓰는 것부터 시작합니다.</p>
          <p>21일의 도전을 시작으로 한 달, 두 달, 나만의 글쓰기 습관을 이어가 보세요.</p>
          <p className="journey-emphasis"><strong>잘 쓰는 사람보다 먼저, 꾸준히 쓰는 사람이 되어 보세요.</strong></p>
        </div>
      </section>

      <section className="wrap writing-class-section">
        <h2>이런 분들과 함께하고 싶습니다.</h2>
        <ul className="writing-class-checklist">
          {journeyAudience.map(item => <li key={item}><Check size={17} aria-hidden="true" /><span>{item}</span></li>)}
        </ul>
      </section>

      <section className="wrap writing-class-section">
        <p className="eyebrow">21-DAY WRITING JOURNEY</p>
        <h2>21일, 쓰는 사람이 되는 시간</h2>
        <ol className="free-writing-topics journey-weeks">
          {journeyWeeks.map(({title, description}, index) => <li key={title}>
            <p className="eyebrow">WEEK {String(index + 1).padStart(2, "0")}</p>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>)}
        </ol>
      </section>

      <div className="wrap writing-class-section writing-class-closing">
        <section className="writing-class-enrollment" id="writing-journey-enrollment">
          <h2>쓰보작 신청 안내</h2>
          <dl className="free-writing-information">
            {journeyInformation.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          <div className="writing-class-actions">
            {journeyApplicationUrl ? <JourneyApply /> : <button type="button" className="pill" disabled>쓰보작 신청하기</button>}
          </div>
          {!journeyApplicationUrl && <p className="journey-application-note">신청 링크는 추후 안내합니다.</p>}
        </section>
        <WritingClassFaq items={journeyFaq} />
      </div>

      <div className="wrap free-writing-cta">
        <section className="closing-banner">
          <div>
            <h2>쓰는 사람이 되고 싶다면, 오늘부터.</h2>
            <p>생각글방과 함께 21일 글쓰기 여정을 시작하세요.</p>
          </div>
          <JourneyApply primary={false} />
        </section>
      </div>
    <ProgramReviewList path="/writing/21-day" />
    </main>
    <Footer />
  </>;
}
