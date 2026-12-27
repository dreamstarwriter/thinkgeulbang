import { ProgramAction } from "./program-action";
import Image from "next/image";
import { publishedAuthorBooks } from "@/content/published-authors";
import Link from "@/components/interaction-feedback";
import { BookOpen, CalendarClock, CircleCheck, Compass, GraduationCap, HeartHandshake, LibraryBig, ListChecks, MessageSquare, NotebookPen, PenLine, Send, Users } from "lucide-react";
import { ProgramCards, ProgramAudience, ProgramCta, ProgramHero, ProgramHighlights, ProgramProcess } from "@/components/writing-program";
import { WritingClassFaq } from "@/components/writing-class-faq";
import { ProgramReviewList } from "@/components/review-page";
import { ClassPhotoGrid } from "@/components/class-photo-grid";
import { legacyClassPhotos } from "@/content/class-photo-archive";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { classInformation, courseFaq, curriculum, membershipBenefits, recommendedFor, recruitment } from "@/content/book-writing-class";
import "./book-writing-class.css";
import "./free-book-writing-class.css";
import heroPhoto from "../public/images/book-writing-zoom-week-1.webp";
import "./book-class-standard.css";
const benefitIcons = [CalendarClock, LibraryBig, NotebookPen, BookOpen, PenLine, Users, GraduationCap, HeartHandshake];
const curriculumIcons = [Compass, NotebookPen, MessageSquare, PenLine, BookOpen, ListChecks, CircleCheck, Send];
function Enrollment() {
  return <section className="writing-class-enrollment" id="class-enrollment" aria-labelledby="class-enrollment-title">
    <p className="eyebrow">CLASS INFORMATION</p>
    <h2 id="class-enrollment-title">책쓰기 정규과정 수강 안내</h2>
    <div className="writing-class-information">
      <div>
        <h3>교육비</h3>
        <p className="writing-class-tuition">{classInformation.tuition}</p>
        <p>최초 1회 등록으로 5년간 정규과정 무료 재수강</p>
      </div>
      <div>
        <dl>
          <dt>수업 시간</dt>
          {classInformation.schedule.map(time => <dd key={time}>{time}</dd>)}
          <dd>원하는 시간대 선택 가능</dd>
          <dt>수업 방식</dt><dd>{classInformation.format}</dd>
        </dl>
        {(recruitment.cohort || recruitment.startsOn) && <dl>
          {recruitment.cohort && <><dt>모집 기수</dt><dd>{recruitment.cohort}</dd></>}
          {recruitment.startsOn && <><dt>수업 시작일</dt><dd>{recruitment.startsOn}</dd></>}
        </dl>}
      </div>
    </div>
    <div className="writing-class-actions">
      <ProgramAction id="regular" primary={true} label="책쓰기 정규과정 신청하기" />
      <ProgramAction id="free-class" primary={false} label="무료 특강 신청하기" />
    </div>
  </section>;
}
function MembershipBenefits() {
  return <section className="wrap writing-class-section writing-class-membership">
    <p className="eyebrow">MEMBERSHIP BENEFITS</p>
    <h2>한 번의 등록, 5년의 책쓰기 동행</h2>
    <div className="writing-class-return">
      <div>
        <p className="writing-class-years">5년</p>
        <h3>정규과정 무료 재수강</h3>
        <p>최초 1회 등록으로 5년 동안 정규 책쓰기 클래스를 무료로 재수강할 수 있습니다.</p>
      </div>
      <div>
        <p className="writing-class-years">권 수 제한 없음</p>
        <h3>지속적인 책쓰기 코칭</h3>
        <p>수강 기간 동안 첫 번째 책 이후에도 다음 책을 준비하고 코칭 받을 수 있습니다.</p>
      </div>
    </div>
    <ul className="writing-class-benefits">
      {membershipBenefits.map((benefit, index) => {
        const Icon = benefitIcons[index];
        return <li key={benefit.title}>
          <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
          <h3>{benefit.title}</h3>
          <p>{benefit.description}{"detail" in benefit && <><br />{benefit.detail}</>}</p>
        </li>;
      })}
    </ul>
    <p className="writing-class-benefit-note">※ 2023년~2025년 등록 수강생 작가님들은 기존 평생회원 자격을 유지합니다.</p>
  </section>;
}
export function BookWritingClass() {
  return <>
    <Header />
    <main id="main" className="writing-class free-writing-class writing-program book-class-standard book-writing-class">
      <ProgramHero eyebrow="BOOK WRITING CLASS" title="내가 살아온 이야기가 한 권의 책이 됩니다."
        subtitle="생각글방 책쓰기 8주 프로그램" image={heroPhoto} alt="이현경 작가와 수강생 세 명이 함께하는 온라인 책쓰기 수업"
        action={<><ProgramAction id="regular" primary={true} label="책쓰기 클래스 신청하기" />
            <ProgramAction id="free-class" primary={false} statusLabel="무료 특강" label="무료 특강 신청하기" /></>}>
          <p>내 경험에서 책의 주제를 찾고 목차를 구성해 한 꼭지씩 씁니다. 집필과 퇴고부터 투고, 출간 준비까지 코칭합니다.</p>
          <div className="writing-class-teacher">
            <p>지도 강사 : 이현경 작가 · 생각글방 글쓰기연구소 대표</p>
            <Link className="pill filled" href="/about/author">이현경 작가 소개 <span aria-hidden="true">→</span></Link>
          </div>
      </ProgramHero>
      <ProgramHighlights label="책쓰기 프로그램 특징" items={[["초고 완성 과정", "8주"], ["원고 코칭 및 피드백", "1:1"], ["무료 재수강", "5년"]]} />
      <ProgramAudience title="책을 쓰고 싶은 당신과 함께합니다." items={recommendedFor} />
      <section className="wrap program-section-band">
        <h2>책 한 권을 완성하는 힘</h2>
        <ProgramCards prefix="POINT" items={[
          {title: "8주 동안 초고 쓰기", text: "주제를 정하고 목차를 만든 뒤 한 꼭지씩 집필합니다."},
          {title: "1:1 원고 코칭", text: "원고 피드백을 받고 퇴고와 출판사 투고를 준비합니다."},
          {title: "5년 무료 재수강", text: "한 번 등록하면 5년간 정규과정에 다시 참여할 수 있습니다."},
        ]} />
      </section>
      <ProgramProcess title="첫 문장에서 한 권의 원고까지" eyebrow="8 WEEK CURRICULUM" prefix="WEEK"
        items={curriculum.map(({title, description}, index) => ({title, text: description.join(" "), icon: curriculumIcons[index]}))}>
        <p className="writing-class-calendar-intro">연 4회 운영되는 8주 집중 책쓰기 과정</p>
        <div className="writing-class-calendar">
          <h3>8주 프로그램 운영 일정</h3>
          <ul>
            {["11월 + 12월", "2월 + 3월", "4월 + 5월", "6월 + 7월"].map(period => <li key={period}>{period}</li>)}
          </ul>
        </div>
      </ProgramProcess>
      <MembershipBenefits />
      <section className="wrap writing-class-section">
        <h2>생각글방 온라인 수업 현장</h2>
        <ClassPhotoGrid photos={legacyClassPhotos.slice(0,2)} columns={2} />
        <div className="class-photo-link"><Link className="pill" href="/about/lecture">수업 및 강의 현장 더 보기</Link></div>
      </section>
      <section className="wrap writing-class-section">
        <div className="writing-class-stories">
          <div>
            <h2>생각글방에서 탄생한 책과 작가들</h2>
            <p>자신의 경험을 글로 쓰고 한 권의 책으로 완성한 생각글방 작가들의 이야기를 만나보세요.</p>
          </div>
          <ul className="regular-book-previews">
            {publishedAuthorBooks.map(book => <li key={book.catalogId}>
              <Link href="/book-writing/published">
                <Image src={book.cover} alt={book.title + " 표지"} width={92} height={130} />
                <span>{book.title}</span>
              </Link>
            </li>)}
          </ul>
          <div className="writing-class-actions">
            <Link className="pill" href="/book-writing/published">수강생 출간 사례 보기</Link>
            <Link className="pill" href="/reviews/book-writing">수강 후기 보기</Link>
          </div>
        </div>
      </section>
      <div className="wrap writing-class-section writing-class-closing">
        <Enrollment />
        <WritingClassFaq items={courseFaq} />
      </div>
      <ProgramReviewList path="/book-writing/regular" />
      <ProgramCta title="내 이야기를 한 권의 책으로" description="생각글방과 함께 첫 원고를 시작해 보세요.">
        <ProgramAction id="regular" primary={false} label="책쓰기 정규과정 신청하기" />
      </ProgramCta>
    </main>
    <Footer />
  </>;
}
