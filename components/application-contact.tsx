import Link from "@/components/interaction-feedback";
import { BookOpen, BookMarked, GraduationCap, PenLine, Sprout, MessagesSquare, Phone, ArrowUpRight } from "lucide-react";
import { Header } from "./header";
import { Footer } from "./footer";
import { ClassPhotoGrid } from "@/components/class-photo-grid";
import { representativeLecturePhotos } from "@/content/class-photo-archive";
import { RegistrationButton } from "./program-action";
import { registrationAction, applicationGroups, applySeasonalInfo } from "@/content/application-catalog";
import { getApplicationCatalog } from "@/content/application-catalog.server";
import { getSeasonalClasses } from "@/content/seasonal-classes.server";
import { phone, dial, institutionContact } from "@/content/application-channels";
import { site } from "@/content/site";
import "./reviews.css";
import "./application-contact.css";

const icons = [BookMarked, PenLine, Sprout, BookOpen, GraduationCap];
const topics = [
  "책쓰기 및 글쓰기 강의",
  "독서교육 및 학부모 특강",
  "AI 활용 및 1인 기업 성장 강의",
  "학교, 도서관, 공공기관, 기업 출강",
  "기타 협업 문의",
];

const lectureSubjects = ["책쓰기·글쓰기", "독서교육·문해력", "학부모 교육", "AI 활용 교육", "자기계발·성장", "1인 기업 브랜딩"];
const lectureSteps = ["강의 의뢰", "일정 협의", "강의 제안", "강의 진행"];

function InstitutionInquiry() {
  const {form, email} = institutionContact;
  return <section className="application-invitation institution-inquiry" id="lecture-inquiry">
    <h2><MessagesSquare aria-hidden size={24} />기관 출강 및 협업 문의</h2>
    <div className="institution-details">
      <h3>강의 분야</h3>
      <ul>{lectureSubjects.map(topic => <li key={topic}>{topic}</li>)}</ul>
      <h3>출강 대상</h3>
      <p>학교, 도서관, 평생학습관, 공공기관, 기업 및 단체</p>
    </div>
    <div className="institution-request">
      <h3>진행 절차</h3>
      <ol>{lectureSteps.map((step, index) => <li key={step}>
        {index > 0 && <span aria-hidden="true">→</span>}{step}
      </li>)}</ol>
      <div className="institution-actions">
        {form ? <a className="pill filled" href={form} target="_blank" rel="noopener noreferrer">
          기관 출강 의뢰하기<ArrowUpRight aria-hidden size={17} />
        </a> : <button className="pill filled" type="button" disabled aria-describedby="form-pending">기관 출강 의뢰하기</button>}
        <Link className="pill" href="/about">강사 프로필 보기</Link>
      </div>
      {!form && <p id="form-pending">의뢰 양식 준비 중입니다. 전화로 문의해 주세요.</p>}
    </div>
    <div className="institution-support">
      {email ? <a href={"mailto:" + email}>이메일 문의 · {email}</a> : <span>이메일 문의 준비 중</span>}
      <a href={"tel:" + dial}><Phone size={16} aria-hidden />전화 문의 {phone}</a>
    </div>
  </section>;
}

export async function ApplicationContact({lecture}: {lecture: boolean}) {
  const directory = lecture ? [] : await getApplicationCatalog();
  const seasonal = directory.find(item => item.id === "seasonal");
  const items = !lecture && seasonal?.visible && !seasonal.managed ? (await getSeasonalClasses()).items : [];
  const programs = directory.filter(row => row.visible).map(row =>
    row.id === "seasonal" ? applySeasonalInfo(row, items) : row);
  const talk = site.contactChannels.find(channel => channel.label === "네이버 톡톡");

  return <>
    <Header />
    <main id="main" className="application-contact">
      <section className="review-hero"><div className="wrap">
        <p className="eyebrow">APPLICATION &amp; CONTACT</p>
        <h1>{lecture ? "강의 및 협업 문의" : "신청 및 문의"}</h1>
        <p>{lecture ? "기관과 참여 대상에 맞는 강의 주제와 일정을 함께 논의합니다." : "읽고 쓰며 성장하는 첫걸음, 생각글방과 함께하세요."}</p>
      </div></section>
      <div className="wrap application-body">
        {!lecture && <div className="application-groups">
          {applicationGroups.map((group, index) => {
            const courses = programs.filter(item => item.group === group);
            if (!courses.length) return null;
            const Icon = icons[index];
            return <section className="application-group" data-category={index} key={group}>
              <h2><Icon aria-hidden size={24} />{group}</h2>
              <ul>{courses.map(program => <li key={program.id}>
                <div>
                  <Link href={program.path} className="application-name">{program.name}</Link>
                  <small className="recruitment-state">{registrationAction(program)?.status}</small>
                </div>
                <RegistrationButton program={program} directory />
              </li>)}</ul>
            </section>;
          })}
        </div>}
        {!lecture ? <InstitutionInquiry /> : <section className="application-invitation" id="lecture-inquiry">
          <div>
            <h2><MessagesSquare aria-hidden size={24} />강의 및 협업 문의</h2>
            <ul>{topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
          </div>
          <div>
            <p>기관명과 강의 대상, 희망 일정, 주제를 알려 주세요.</p>
            {talk ? <a className="pill filled" href={talk.url} target="_blank" rel="noopener noreferrer">네이버 톡톡 문의하기<ArrowUpRight size={17} aria-hidden /></a>
              : <a className="pill filled" href={"tel:" + dial}>전화 문의<Phone size={17} aria-hidden /></a>}
          </div>
        </section>}
        {lecture && <section className="application-help application-lecture-gallery">
          <h2>대표 강의 현장</h2>
          <ClassPhotoGrid photos={representativeLecturePhotos} />
          <div className="class-photo-link"><Link className="pill" href="/about/lecture">강의 이력 및 현장 더 보기</Link></div>
        </section>}
        {lecture && <section id="program-inquiry" className="application-help">
          <h2>프로그램 수강 문의</h2>
          <p>관심 있는 프로그램명과 궁금한 점을 상담 신청서 또는 문자로 남겨 주세요.</p>
          <div className="application-channels">
            <Link className="pill filled" href="/consultation">상담 신청</Link>
            <a className="pill" href={"tel:" + dial}><Phone size={17} aria-hidden />{phone}</a>
          </div>
        </section>}
      </div>
    </main>
    <Footer />
  </>;
}
