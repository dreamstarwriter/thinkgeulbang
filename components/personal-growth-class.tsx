import { ProgramReviewList } from "@/components/review-page";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import heroPhoto from "../public/images/hero.png";
import "./book-writing-class.css";
import "./free-book-writing-class.css";
import "./personal-growth-class.css";

const books = [
  {title: "존 아저씨의 꿈의 목록", author: "존 고다드", image: "dream-list"},
  {title: "갈매기의 꿈", author: "리처드 바크", image: "seagull"},
  {title: "보물지도", author: "모치즈키 도시타카", image: "treasure-map"},
];

const activities = [
  ["모닝 페이지", "아침에 떠오르는 생각을 자유롭게 기록하기"],
  ["아티스트 데이트", "오롯이 나를 위한 시간 보내기"],
  ["자기 탐색", "내 안의 욕구와 감정, 관심사 발견하기"],
  ["창조성 회복", "두려움과 자기 검열에서 벗어나기"],
  ["독서와 나눔", "책을 읽고 자신의 경험과 생각 나누기"],
  ["일상 속 실천", "나만의 창조적인 습관 만들기"],
];

const audience = [
  "앞으로 어떤 삶을 살아갈지 고민하고 계신 분",
  "육아와 일상 속에서 잊고 지냈던 나를 발견하고 싶은 분",
  "막연한 꿈을 구체적인 목표로 만들고 싶은 분",
  "글쓰기를 통해 자신의 생각과 감정을 정리하고 싶은 분",
  "새로운 도전을 시작하고 싶은 분",
  "엄마와 아이가 함께 꿈을 이야기하고 싶은 분",
];

export function PersonalGrowthClass() {
  return <>
    <Header />
    <main id="main" className="writing-class free-writing-class personal-growth-class">
      <section className="wrap writing-class-hero">
        <div>
          <p className="eyebrow">PERSONAL GROWTH CLASS</p>
          <h1>나를 발견하고,<br />내가 원하는 삶을 그리다.</h1>
          <p className="writing-class-subtitle">생각글방 자기계발 강의</p>
          <p>읽고, 쓰고, 생각하며 나를 알아가는 시간.</p>
          <p>내 안의 가능성을 발견하고 원하는 삶을 구체적으로 그려 보세요.</p>
          <div className="writing-class-actions"><Link className="pill filled" href="/contact">자기계발 강의 문의하기</Link></div>
        </div>
        <Image src={heroPhoto} alt="책상 위의 노트에 생각을 기록하는 모습" sizes="(max-width: 720px) 88vw, 40vw" preload />
      </section>

      <div className="writing-class-highlights">
        <dl className="wrap" aria-label="자기계발 강의 핵심 키워드">
          <div><dt>나를 알아가는 시간</dt><dd>자기 발견</dd></div>
          <div><dt>원하는 삶의 시각화</dt><dd>꿈과 목표</dd></div>
          <div><dt>내 안의 가능성 발견</dt><dd>창조적 성장</dd></div>
        </dl>
      </div>

      <section className="wrap writing-class-section">
        <p className="eyebrow">PROGRAM 01</p>
        <h2>드림보드 만들기</h2>
        <div className="growth-program-intro">
          <p className="writing-class-subtitle">꿈을 그리면, 목표가 선명해집니다.</p>
          <p>바쁜 일상 속에서 잊고 지냈던 나의 꿈을 발견합니다. 버킷리스트를 작성하고 원하는 삶을 이미지로 표현하며 앞으로의 방향을 구체화합니다.</p>
          <p>엄마와 아이가 함께 참여하여 서로의 꿈을 이야기하고 응원할 수도 있습니다.</p>
        </div>
        <h3 className="growth-list-title">함께 읽으면 좋은 책</h3>
        <ul className="free-writing-topics growth-books">
          {books.map(({title, author, image}) => <li key={image}>
            <div className="growth-book-cover">
              <Image src={`/images/growth-${image}.webp`} alt={title + " 표지"} fill sizes="96px" />
            </div>
            <div><h4>{title}</h4><p>{author}</p></div>
          </li>)}
        </ul>
      </section>

      <section className="wrap writing-class-section">
        <p className="eyebrow">PROGRAM 02</p>
        <h2>아티스트 웨이</h2>
        <div className="growth-program-intro">
          <p className="writing-class-subtitle">내 안에 잠들어 있는 창조성을 깨우는 시간</p>
          <p>줄리아 카메론의 《아티스트 웨이》를 바탕으로 읽고, 쓰고, 실천하며 나 자신을 알아가는 프로그램입니다.</p>
          <p>다른 사람의 기대와 역할에서 벗어나 내가 좋아하는 것, 하고 싶은 것, 잊고 지냈던 꿈을 발견합니다. 글쓰기를 통해 내면의 목소리에 귀 기울이고 일상 속 창조성을 회복합니다.</p>
        </div>
        <h3 className="growth-list-title">주요 활동</h3>
        <ul className="writing-class-checklist">
          {activities.map(([title, description]) => <li key={title}>
            <Check aria-hidden="true" size={17} /><span><strong>{title}</strong> · {description}</span>
          </li>)}
        </ul>
      </section>

      <section className="wrap writing-class-section">
        <h2>이런 분께 추천합니다</h2>
        <ul className="writing-class-checklist">
          {audience.map(item => <li key={item}><Check aria-hidden="true" size={17} /><span>{item}</span></li>)}
        </ul>
      </section>

      <div className="wrap free-writing-cta">
        <section className="closing-banner">
          <div>
            <h2>나를 위한 시간을 선물하세요.</h2>
            <p>생각글방과 함께 나를 발견하고 성장하는 시간을 시작해 보세요.</p>
          </div>
          <Link className="pill" href="/contact">강의 및 프로그램 문의하기</Link>
        </section>
      </div>
    <ProgramReviewList path="/growth/self-development" />
    </main>
    <Footer />
  </>;
}
