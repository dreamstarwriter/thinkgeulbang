import { ProgramAction } from "./program-action";
import Image from "next/image";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { GeulplusMaterials } from "@/components/geulplus-materials";
import { ProgramReviewList } from "@/components/review-page";
import { ProgramHero, ProgramHighlights } from "@/components/writing-program";
import { geulplusOfferings, monthlyTopics } from "@/content/geulplus-class";
import { geulplusPath } from "@/content/routes";
import mayClass from "../public/images/geulplus/class-may-week-2.webp";
import mayHero from "../public/images/geulplus/class-may-week-1-redacted.png";
import novemberClass from "../public/images/geulplus/class-nov-week-1.webp";
import cover from "../public/images/geulplus/dec-cover.webp";
import contents from "../public/images/geulplus/dec-contents.webp";
import vocabulary from "../public/images/geulplus/dec-vocabulary.webp";
import writing from "../public/images/geulplus/dec-writing.webp";
import news from "../public/images/geulplus/dec-news.webp";
import debate from "../public/images/geulplus/dec-debate.webp";
import "./geulplus-class.css";

const curriculum = [
  { title: "문학·비문학", text: "어휘와 핵심 내용을 짚으며 책을 깊이 읽습니다." },
  { title: "신문논술", text: "신문을 읽고 사회 이슈에 관한 질문과 의견을 정리합니다." },
  { title: "토론·글쓰기", text: "근거를 들어 토론하고, 내 생각을 글로 쓰고 다듬습니다." },
];

const materials = [
  { title: "표지", image: cover },
  { title: "차례", image: contents },
  { title: "어휘·문해력", image: vocabulary },
  { title: "글쓰기 방법", image: writing },
  { title: "신문논술", image: news },
  { title: "토론 준비", image: debate },
];

const classSteps = [
  { title: "읽기", text: "사전 과제 또는 수업 중 함께 읽기" },
  { title: "생각 나누고 글쓰기", text: "질문과 토론을 통해 생각을 정리하고 글로 표현하기" },
  { title: "글쓰기 제출", text: "수업 후 작성한 글을 네이버 밴드에 업로드하기" },
  { title: "다음 수업 준비", text: "다음 수업 내용을 확인하고 책 읽기" },
  { title: "지난 글 돌아보기", text: "지난주 작성한 글과 피드백 다시 살펴보기" },
];

export function GeulplusClass() {
  return <>
    <Header />
    <main id="main" className="writing-class writing-program geulplus-page">
      <ProgramHero eyebrow="GEUL PLUS · SINCE 2024" title="글플러스 온라인 독서논술"
        subtitle="읽는 힘에 생각하는 힘을 더하다." image={mayHero}
        alt="글플러스 실시간 ZOOM 수업 모습" action={<ProgramAction id="geulplus" label="수업 신청하기" primary={true} />}>
        <p>책과 세상을 깊이 읽고, 질문하고, 토론하며 자신의 생각을 글로 표현합니다. 어디서든 함께하는 생각글방의 실시간 온라인 독서논술 수업입니다.</p>
      </ProgramHero>

      <ProgramHighlights label="교육 특징" items={[
        ["어휘와 핵심 내용 파악", "정독"], ["사회 이슈 탐구", "질문"], ["근거를 들어 의견 나누기", "토론"],
        ["내 생각을 글로 표현", "쓰기"], ["글을 읽고 다듬기", "첨삭"],
      ]} />

      <section className="wrap geulplus-section">
        <h2>읽기에서 글쓰기까지, 체계적인 커리큘럼</h2>
        <ul className="geulplus-activities">
          {curriculum.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ul>
        <div className="geulplus-panel geulplus-month">
          <h3>6학년 12월 커리큘럼 예시</h3>
          <ol>{monthlyTopics.map((topic, index) => <li key={topic}><strong>{index + 1}차시</strong> {topic}</li>)}</ol>
          <p><strong>이달의 글쓰기 기술</strong> · 반론 예상과 재반박</p>
        </div>
        <h3 className="geulplus-material-title">생각글방 자체 제작 교재</h3>
        <GeulplusMaterials items={materials} />
      </section>

      <section className="wrap geulplus-section">
        <h2>글플러스 수업은 이렇게 진행합니다.</h2>
        <ol className="geulplus-timeline">
          {classSteps.map(({ title, text }, index) => <li key={title}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{text}</p></div>
          </li>)}
        </ol>
      </section>

      <section className="wrap geulplus-section" id="geulplus-enrollment">
        <h2>수업 안내</h2>
        <p>두 과정은 운영 검토 중입니다. 일정과 교육비는 확정 후 안내합니다.</p>
        <div className="geulplus-enrollment">
          {geulplusOfferings.map(({ title, information }) => <section key={title} className="geulplus-panel geulplus-offering">
            <h3>{title}</h3>
            <dl>{information.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            <ProgramAction id="geulplus" label="수업 신청하기" primary={true} />
          </section>)}
        </div>
      </section>

      <section className="wrap geulplus-section">
        <h2>실제 수업 사례</h2>
        <div className="geulplus-cases">
          {[{ image: mayClass, title: "5월 2주차 온라인 수업" }, { image: novemberClass, title: "11월 1주차 온라인 수업" }].map(({ image, title }) =>
            <figure key={title}><Image src={image} alt={title + " 모습"} sizes="(max-width: 720px) 92vw, 46vw" /><figcaption>{title}</figcaption></figure>
          )}
        </div>
      </section>
      <ProgramReviewList path={geulplusPath} title="참여 후기" />

      <section className="wrap geulplus-section">
        <div className="closing-banner geulplus-closing"><h2>생각을 글로 쓰다, 글플러스</h2><ProgramAction id="geulplus" label="수업 신청하기" primary={false} /></div>
      </section>
    </main>
    <Footer />
  </>;
}