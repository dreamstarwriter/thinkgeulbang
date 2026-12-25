import { ProgramAction } from "./program-action";
import { DetailHeroImage } from "@/components/detail-hero-image";
import { ProgramHighlights } from "@/components/writing-program";
import { ProgramReviewList } from "@/components/review-page";
import Image from "next/image";
import { Check } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { aiGrowthAudience, aiGrowthPrograms } from "@/content/growth-classes";
import zoomPhoto from "../public/images/free-book-writing-may.webp";
import laptopPhoto from "../public/images/brunch.png";
import writingPhoto from "../public/images/hero.png";
import blogPhoto from "../public/images/blog.png";
import "./book-writing-class.css";
import "./free-book-writing-class.css";
import "./ai-growth-class.css";

const programImages = { website: laptopPhoto, marketing: writingPhoto, blog: blogPhoto };

export function AiGrowthClass() {
  return <>
    <Header />
    <main id="main" className="writing-class free-writing-class ai-growth-class">
      <section className="wrap writing-class-hero">
        <div>
          <p className="eyebrow">AI PRACTICAL CLASS</p>
          <h1>AI로 일하는 방식을 바꾸고,<br />새로운 가능성을 열다.</h1>
          <p className="writing-class-subtitle">생각글방 AI 활용 클래스</p>
          <p>AI를 배우는 것에서 그치지 않고 내 일과 사업에 활용합니다.</p>
          <p>홈페이지 제작부터 콘텐츠 기획, 온라인 홍보까지 함께 시작해 보세요.</p>
          <div className="writing-class-actions"><ProgramAction id="ai" primary={true} /></div>
        </div>
        <DetailHeroImage src={zoomPhoto} alt="생각글방 온라인 수업 예시, 책쓰기 특강 줌 화면" />
      </section>

      <ProgramHighlights label="AI 활용 클래스 핵심 키워드" items={[["내 업무에 적용하기", "AI 실전 활용"], ["기획부터 실행까지", "콘텐츠 제작"], ["1인 기업 경쟁력 강화", "비즈니스 성장"]]} />

      <section className="wrap writing-class-section">
        <p className="eyebrow">AI PROGRAMS</p>
        <h2>AI 활용 프로그램</h2>
        <ol className="free-writing-topics ai-growth-programs">
          {aiGrowthPrograms.map(({title, lead, description, topics, image}, index) => <li key={title}>
            <Image src={programImages[image]} alt="" sizes="(max-width: 720px) 90vw, 32vw" />
            <p className="eyebrow">PROGRAM {String(index + 1).padStart(2, "0")}</p>
            <h3>{title}</h3>
            <p className="writing-class-subtitle">{lead}</p>
            <p>{description}</p>
            <h4>주요 내용</h4>
            <ul>{topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
          </li>)}
        </ol>
      </section>

      <section className="wrap writing-class-section">
        <h2>이런 분께 추천합니다.</h2>
        <ul className="writing-class-checklist">
          {aiGrowthAudience.map(item => <li key={item}><Check aria-hidden="true" size={17} /><span>{item}</span></li>)}
        </ul>
      </section>

      <section className="wrap writing-class-section">
        <h2>AI를 배우는 것에서 활용하는 것으로</h2>
        <p>AI 도구를 사용하는 방법만 배우는 것이 아니라 자신의 사업과 업무에 직접 적용하는 것을 목표로 합니다. 글쓰기, 콘텐츠 제작, 홈페이지 운영, 홍보를 연결하여 지속적으로 활용할 수 있는 역량을 기릅니다.</p>
      </section>

      <div className="wrap free-writing-cta">
        <section className="closing-banner">
          <div>
            <h2>AI를 나의 일과 성장에 연결하세요.</h2>
            <p>생각글방과 함께 AI 활용의 첫걸음을 시작하세요.</p>
          </div>
          <ProgramAction id="ai" primary={false} />
        </section>
      </div>
    <ProgramReviewList path="/growth/ai" />
    </main>
    <Footer />
  </>;
}
