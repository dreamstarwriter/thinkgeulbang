import { ProgramAction } from "./program-action";
import Link from "@/components/interaction-feedback";
import Image from "next/image";
import { BookOpen, Lightbulb, MessageCircle } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ProgramReviewList } from "@/components/review-page";
import { ProgramHero, ProgramHighlights } from "@/components/writing-program";
import { bookClubArchive, bookClubPath, bookClubSessions } from "@/content/bookclub";
import heroPhoto from "../public/images/about/book-discussion.jpg";
import "./bookclub.css";

const activities = [
  { title: "읽기", text: "이달의 책을 읽고 마음에 남은 문장을 표시합니다.", icon: BookOpen },
  { title: "생각하기", text: "책에서 만난 이야기를 내 경험과 연결해 봅니다.", icon: Lightbulb },
  { title: "나누기", text: "서로의 생각을 듣고 책을 다시 바라봅니다.", icon: MessageCircle },
];

const calendar = { timeZone: "Asia/Seoul" };
const month = new Intl.DateTimeFormat("ko-KR", { ...calendar, year: "numeric", month: "long" });
const meetingTime = new Intl.DateTimeFormat("ko-KR", { ...calendar, month: "long", day: "numeric", weekday: "long", hour: "numeric" });
const feeLabel = new Intl.NumberFormat("ko-KR");

export function BookClub() {
  const sessions = [...bookClubSessions].sort((a, b) => Date.parse(b.startsAt) - Date.parse(a.startsAt));
  const current = sessions.find(session => session.status === "open");
  const upcoming = sessions.filter(session => session.status === "planned" && (!current || Date.parse(session.startsAt) > Date.parse(current.startsAt)))
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))[0];
  const past = [
    ...bookClubArchive,
    ...sessions.filter(session => session.status === "closed").map(session => ({
      ...session,
      period: month.format(new Date(session.startsAt)),
    })),
  ].sort((a, b) => a.cohort - b.cohort);

  return <>
    <Header />
    <main id="main" className="writing-class writing-program bookclub-page">
      <ProgramHero eyebrow="THINKGEULBANG BOOK CLUB" title="생각글방 북클럽"
        subtitle="한 달에 한 권, 나를 성장시키는 시간" image={heroPhoto} alt="책을 읽고 이야기를 나누는 독서 모임"
        action={<ProgramAction id="bookclub" />}>
        <p>혼자 읽으면 미처 발견하지 못했던 생각들. 함께 책을 읽고 이야기를 나누며 삶을 돌아봅니다.</p>
      </ProgramHero>

      <ProgramHighlights label="북클럽 운영 정보" items={[
        ["정기 독서모임", "월 1회"], ["운영 시작", "2024년 1월"], ["운영 기수", "34기"],
      ]} />

      {(current || upcoming) && <section className="wrap bookclub-section bookclub-schedule">
        {[{ session: current, heading: "이달의 북클럽" }, { session: upcoming, heading: "다음 달 북클럽" }].map(({ session, heading }) => session && (
          <article className="bookclub-session" key={session.cohort}>
            <h2>{heading}</h2>
            <div className="bookclub-current">
              <Image src={session.coverUrl} alt={session.title + " 표지"} width={320} height={475} unoptimized />
              <div className="bookclub-session-info">
                <p className="bookclub-month">{month.format(new Date(session.startsAt))}</p>
                <h3>{session.title}</h3>
                <p>{session.author} 지음</p>
                <dl className="bookclub-details">
                  <div><dt>일정</dt><dd><time dateTime={session.startsAt}>{meetingTime.format(new Date(session.startsAt))}</time></dd></div>
                  <div><dt>방식</dt><dd>온라인 ZOOM</dd></div>
                  <div><dt>참가비</dt><dd>{feeLabel.format(session.fee)}원</dd></div>
                </dl>
                {session.status === "open" ? <ProgramAction id="bookclub" /> : <span className="registration-info">
                  <small>모집 예정</small>
                  <Link className="pill" href="/contact#program-inquiry" aria-label={session.title + " 북클럽 문의하기"}>문의하기</Link>
                </span>}
              </div>
            </div>
          </article>
        ))}
      </section>}

      <section className="wrap bookclub-section">
        <h2>북클럽 진행 방식</h2>
        <ul className="bookclub-activities">
          {activities.map(({ title, text, icon: Icon }) => <li key={title}>
            <Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p>
          </li>)}
        </ul>
      </section>

      <section className="wrap bookclub-section">
        <h2>함께 읽어 온 책들</h2>
        {past.length ? <ul className="bookclub-archive">
          {past.map(book => <li key={book.cohort}>
            <Image src={book.coverUrl} alt={book.title + " 표지"} width={320} height={475} unoptimized />
            <p className="bookclub-archive-period">{book.cohort}기 · {book.period}</p>
            <h3>{book.title}</h3>
            <p>{book.author}</p>
          </li>)}
        </ul> : <p>지난 선정 도서 목록은 자료가 준비되면 추가합니다.</p>}
      </section>

      <ProgramReviewList path={bookClubPath} title="북클럽 참여 후기" />
    </main>
    <Footer />
  </>;
}
