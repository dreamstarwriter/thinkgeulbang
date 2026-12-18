import { ProgramReviewList } from "@/components/review-page";
import Image from "next/image";
import { Check } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { challengeAudience, challengeFaq, challengeInformation, challengePhotos, challenges, challengeSteps } from "@/content/writing-challenge";
import writingPhoto from "../public/images/hero.png";
import "./book-writing-class.css";
import "./free-book-writing-class.css";
import "./writing-challenge.css";

const enrollment = "#writing-challenge-enrollment";

function ChallengeApply({ days, url, inEnrollment = false }: {days: number; url?: string; inEnrollment?: boolean}) {
  const label = `${days}일 챌린지 신청하기`;
  if (url) return <a className="pill filled" href={url} target="_blank" rel="noopener noreferrer">{label}<span className="sr-only"> (새 탭)</span></a>;
  if (inEnrollment) return <button type="button" className="pill" disabled>{label}</button>;
  return <a className="pill" href={enrollment}>{label}</a>;
}

export function WritingChallenge() {
  return <>
    <Header />
    <main id="main" className="writing-class free-writing-class writing-challenge">
      <section className="wrap writing-class-hero">
        <div>
          <p className="eyebrow">WRITING CHALLENGE</p>
          <h1>하루의 기록이 쌓여,<br />나의 이야기가 됩니다.</h1>
          <p className="writing-class-subtitle">생각글방 글쓰기 챌린지</p>
          <p>잘 쓰는 것보다 꾸준히 쓰는 것부터 시작합니다.</p>
          <p>매일의 생각과 일상을 기록하며 글쓰기와 함께하는 삶을 만들어 보세요.</p>
          <div className="writing-class-actions"><a className="pill filled" href="#challenge-programs">글쓰기 챌린지 신청하기</a></div>
        </div>
        <Image src={writingPhoto} alt="책상에 펼쳐 놓은 노트에 펜으로 글을 쓰는 모습" sizes="(max-width: 720px) 88vw, 40vw" preload />
      </section>

      <div className="writing-class-highlights">
        <dl className="wrap" aria-label="글쓰기 챌린지 핵심 특징">
          <div><dt>생각을 기록하는 시간</dt><dd>30일</dd></div>
          <div><dt>글쓰기 습관 만들기</dt><dd>100일</dd></div>
          <div><dt>서로 응원하는 글쓰기</dt><dd>함께</dd></div>
        </dl>
      </div>

      <section className="wrap writing-class-section" id="challenge-programs">
        <p className="eyebrow">WRITING PROGRAMS</p>
        <h2>나에게 맞는 글쓰기 챌린지를 시작하세요.</h2>
        <div className="challenge-programs">
          {challenges.map(challenge => <article className="challenge-program-card" key={challenge.id}>
            <p className="eyebrow">{challenge.days}-DAY CHALLENGE</p>
            <p className="challenge-days">{challenge.days}일</p>
            <h3>{challenge.title}</h3>
            <p className="writing-class-subtitle">{challenge.lead}</p>
            <p>{challenge.description}</p>
            <ul className="challenge-features">
              {challenge.features.map(item => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}
            </ul>
            <div className="writing-class-actions"><ChallengeApply days={challenge.days} url={challenge.applicationUrl} /></div>
          </article>)}
        </div>
      </section>

      <section className="wrap writing-class-section">
        <h2>이런 분들과 함께하고 싶습니다.</h2>
        <ul className="writing-class-checklist">
          {challengeAudience.map(item => <li key={item}><Check size={17} aria-hidden="true" /><span>{item}</span></li>)}
        </ul>
      </section>

      <section className="wrap writing-class-section">
        <p className="eyebrow">HOW IT WORKS</p>
        <h2>함께 쓰면 더 멀리 갈 수 있습니다.</h2>
        <ol className="free-writing-topics">
          {challengeSteps.map(({title, text}, index) => <li key={title}>
            <p className="eyebrow">STEP {String(index + 1).padStart(2, "0")}</p>
            <h3>{title}</h3><p>{text}</p>
          </li>)}
        </ol>
      </section>

      <section className="wrap writing-class-section">
        <p className="eyebrow">CHALLENGE MOMENTS</p>
        <h2>100일의 도전, 함께 만들어 낸 기록</h2>
        <p>생각글방에서는 함께 글을 쓰고 서로 응원하며 글쓰기 도전을 이어왔습니다. 꾸준히 글을 쓰기 위해 노력한 참여자들의 소중한 기록을 만나보세요.</p>
        {challengePhotos.length > 0 && <div className="challenge-moments">
          {challengePhotos.map(({src, caption, width, height}) => <figure key={src}>
            <Image src={src} width={width} height={height} alt={caption} sizes="(max-width: 720px) 100vw, 48vw" />
            <figcaption>{caption}</figcaption>
          </figure>)}
        </div>}
      </section>

      <div className="wrap writing-class-section writing-class-closing">
        <section className="writing-class-enrollment" id="writing-challenge-enrollment">
          <p className="eyebrow">CLASS INFORMATION</p>
          <h2>글쓰기 챌린지 신청 안내</h2>
          <dl className="free-writing-information">
            {challengeInformation.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          <div className="writing-class-actions">
            {challenges.map(({id, days, applicationUrl}) => <ChallengeApply key={id} days={days} url={applicationUrl} inEnrollment />)}
          </div>
          {challenges.some(challenge => !challenge.applicationUrl) && <p className="challenge-review-note">신청 준비 중 · 일정과 신청 주소는 모집 공지에서 안내합니다.</p>}
        </section>
        <section className="writing-class-faq-panel">
          <h2>자주 묻는 질문</h2>
          <div className="writing-class-faq">
            {challengeFaq.map(({question, answer}) => <details key={question}>
              <summary>{question}</summary><p>{answer}</p>
            </details>)}
          </div>
        </section>
      </div>

      <div className="wrap free-writing-cta">
        <section className="closing-banner">
          <div>
            <h2>일기가 쌓이면 기록이 되고, 기록이 쌓이면 글이 됩니다.</h2>
            <p>생각글방과 함께 오늘의 이야기를 기록해 보세요.</p>
          </div>
          <a className="pill" href={enrollment}>글쓰기 챌린지 신청하기</a>
        </section>
      </div>
    <ProgramReviewList path="/writing/challenge" />
    </main>
    <Footer />
  </>;
}
