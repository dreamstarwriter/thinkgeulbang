import { ProgramAction } from "./program-action";
import { DetailHeroImage } from "@/components/detail-hero-image";
import Image from "next/image";
import { legacyClassPhotos } from "@/content/class-photo-archive";
import { ProgramHighlights } from "@/components/writing-program";
import Link from "@/components/interaction-feedback";
import { BookOpen, ClipboardCheck, ImageIcon, Mic, Newspaper } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ProgramReviewList } from "@/components/review-page";
import readingPhoto from "../public/images/reading.png";
import { FamilyBookArchive } from "./family-book-archive";
import "./family-reading-class.css";

const activities = [
  { title: "독서습관 인증", icon: ClipboardCheck },
  { title: "신문 읽기", icon: Newspaper },
  { title: "이달의 책", icon: BookOpen },
  { title: "어린이 책 발표회", icon: Mic },
];

const gallery = ["온라인 독서모임", "아이들이 만든 PPT", "독서 기록"];

const membership = [
  ["회원 기간", "6개월"],
  ["교육비", "120,000원"],
  ["대상", "초등학생과 보호자"],
  ["운영 방식", "카카오톡 커뮤니티 및 ZOOM"],
];

const benefits = [
  "독서 인증 커뮤니티",
  "추천 도서 및 신문 자료",
  "어린이 책 발표회",
  "엄마 독서 코칭",
  "글플러스 유료 체험 1회",
];

export function FamilyReadingClass() {
  return <>
    <Header />
    <main id="main" className="family-reading">
      <section className="wrap family-hero">
        <div>
          <p className="eyebrow">FAMILY READING CLUB · SINCE 2019</p>
          <h1>엄마와 아이 독서클래스</h1>
          <p className="family-lead">책 읽으라는 잔소리 대신, 책 읽는 환경을 만들어 주세요.</p>
          <p>함께 읽고, 기록하고, 생각을 나누는 엄마와 아이의 독서습관 커뮤니티입니다.</p>
          <ProgramAction id="family" primary={true} />
        </div>
        <DetailHeroImage src={readingPhoto} alt="책을 펼쳐 읽고 기록하는 아이" />
      </section>

      <section className="family-intro">
        <ProgramHighlights label="엄마와 아이 독서클래스 핵심 정보" items={[
          ["운영 시작", "2019년"], ["함께 읽는 기간", "6개월"], ["함께 읽는 대상", "엄마와 아이"],
        ]} />
        <div className="wrap family-section">
          <h2>함께 읽으면 습관이 됩니다.</h2>
          <p>2019년부터 엄마와 아이가 함께 책을 읽고 생각을 나누어 왔습니다. 많이 읽는 것보다 꾸준히 읽는 힘을 기르는 데 집중합니다.</p>
          <ul className="family-activities">
            {activities.map(({ title, icon: Icon }) => (
              <li key={title}><Icon aria-hidden="true" /><h3>{title}</h3></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap family-section">
        <h2>함께 읽고 성장해 온 시간</h2>
        <div className="family-gallery">
          {gallery.map(title => <figure key={title}>
            {title === "온라인 독서모임" ? <>
              <div className="family-photo-archive"><Image src={legacyClassPhotos[2].src} alt={legacyClassPhotos[2].alt} fill unoptimized sizes="(max-width: 720px) 45vw, 30vw" /></div>
              <figcaption>{legacyClassPhotos[2].caption}</figcaption>
            </> : <>
              <div className="family-photo-placeholder"><ImageIcon aria-hidden="true" /><span>활동 사진 준비 중</span></div>
              <figcaption>{title}</figcaption>
            </>}
          </figure>)}
        </div>
      </section>

      <FamilyBookArchive />

      <section className="wrap family-section" id="family-enrollment">
        <h2>회원 모집 안내</h2>
        <div className="family-enrollment-grid">
          <dl className="family-membership">
            {membership.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          <section className="family-benefits">
            <h3>회원 혜택</h3>
            <ul>{benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
            <p>글플러스는 생각글방의 온라인 독서수업입니다.</p>
            <Link className="plain-link" href="/reading/online">글플러스 안내 보기 →</Link>
          </section>
        </div>
        <div className="family-application">
          <ProgramAction id="family" />
        </div>
      </section>

      <ProgramReviewList path="/bookclub/family" title="참여 후기" />

      <section className="wrap family-section">
        <div className="closing-banner family-closing">
          <h2>함께 읽는 오늘이 아이의 평생 습관이 됩니다.</h2>
          <ProgramAction id="family" primary={false} />
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
