import Link from "@/components/interaction-feedback";
import { Header } from "./header";
import { Footer } from "./footer";
import { ReviewCards } from "./review-cards";
import { ProgramCta } from "./writing-program";
import { readingConsultationPath } from "@/content/reading-center";
import { reviewGroups } from "@/content/review-groups";
import { getReadingGrowth } from "@/content/reading-growth.server";

function emptyMessage(status: "ready" | "unconfigured" | "error", empty: string) {
  if (status === "error") return "자료를 불러오지 못했습니다.";
  if (status === "unconfigured") return "자료 연동을 준비 중입니다.";
  return empty;
}

export async function ReadingGrowth() {
  const { reviews, cases, reports } = await getReadingGrowth();
  const programs = reviewGroups.find(group => group.slug === "reading")?.programs ?? [];
  return <>
    <Header reading />
    <main id="main" className="writing-class writing-program review-page">
      <section className="review-hero">
        <div className="wrap text-white">
          <p className="eyebrow">REVIEWS &amp; GROWTH</p>
          <h1>수업 후기 및 성장 사례</h1>
          <p><strong>읽고 쓰며 한 뼘씩 자라는 아이들</strong></p>
          <p>생각글방에서 함께한 아이들의 변화와 학부모님들의 이야기를 소개합니다.</p>
        </div>
      </section>
      <section className="wrap review-content">
        <h2>학부모 수업 후기</h2>
        <p className="program-intro">초등·중등 독서논술과 방학 특강에 참여한 학부모님의 이야기를 살펴보세요.</p>
        <ReviewCards items={reviews.items} programs={programs} filter
          emptyMessage={emptyMessage(reviews.status, "등록된 공개 후기가 없습니다.")} />
      </section>
      <section className="wrap review-content">
        <h2>글쓰기로 보는 아이들의 성장</h2>
        <p className="program-intro">지도 전후의 글을 비교하고, 학생의 성장 포인트와 원장 지도 의견을 함께 살펴봅니다.</p>
        <ReviewCards items={cases.items} programs={[]} compare
          emptyMessage={emptyMessage(cases.status, "등록된 성장 사례가 없습니다.")} />
      </section>
      <section className="wrap review-content">
        <h2>생각글방 성장 리포트</h2>
        <p className="program-intro">학생의 글쓰기 변화를 살피고 강점과 보완점, 앞으로의 지도 방향을 안내합니다.</p>
        <ReviewCards items={reports.items} programs={[]}
          emptyMessage={emptyMessage(reports.status, "등록된 성장 리포트가 없습니다.")} />
      </section>
      <ProgramCta title="우리 아이의 읽기와 쓰기도 달라질 수 있습니다." description="">
        <Link className="pill" href={readingConsultationPath}>수업 상담 신청</Link>
      </ProgramCta>
    </main>
    <Footer reading />
  </>;
}
