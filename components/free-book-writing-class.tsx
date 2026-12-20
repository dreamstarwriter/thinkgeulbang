import Image from "next/image";
import Link from "next/link";
import { ProgramCards, ProgramAudience, ProgramCta, ProgramHero, ProgramHighlights, ProgramEnrollment } from "@/components/writing-program";
import { getPublicReviews } from "@/content/reviews.server";
import { ProgramReviewList } from "@/components/review-page";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { classApplicationLinks } from "@/content/book-writing-class";
import { freeClassAudience, freeClassFaq, freeClassInformation, freeClassTopics } from "@/content/free-book-writing-class";
import "./book-writing-class.css";
import "./free-book-writing-class.css";
import heroPhoto from "../public/images/free-book-writing-may.webp";
import "./book-class-standard.css";

function FreeClassApplication({ primary = true }: { primary?: boolean }) {
  return <a className={primary ? "pill filled" : "pill"} href={classApplicationLinks.freeClass}
    target="_blank" rel="noopener noreferrer">무료 특강 신청하기<span className="sr-only"> (새 탭)</span></a>;
}

export async function FreeBookWritingClass() {
  const reviews = (await getPublicReviews()).filter(review => review.programPath === "/book-writing/free-class" && review.id === "free-class-restart" && review.type === "text");
  return <>
    <Header />
    <main id="main" className="writing-class free-writing-class writing-program book-class-standard free-book-writing-class">
      <ProgramHero eyebrow="FREE BOOK WRITING CLASS" title="나도 책을 쓸 수 있을까요?"
        subtitle="생각글방 책쓰기 무료 특강" image={heroPhoto} alt="이현경 작가와 수강생이 함께한 5월 온라인 책쓰기 특강"
        action={<><FreeClassApplication /></>}>
          <p>육아와 일상, 일과 성장의 경험이 한 권의 책이 될 수 있습니다.</p>
          <p>무엇을 써야 할지, 어디서부터 시작해야 할지 막막하다면 생각글방과 함께 내 책의 가능성을 발견해 보세요.</p>
      </ProgramHero>

      <ProgramHighlights label="책쓰기 무료 특강 핵심 정보" items={[["특강 교육비", "무료"], ["실시간 온라인", "ZOOM"], ["이현경 작가", "작가 직강"]]} />

      <ProgramAudience title="이런 분들과 함께하고 싶습니다." items={freeClassAudience} />

      <section className="wrap program-section-band">
        <p className="eyebrow">WHAT YOU WILL LEARN</p>
        <h2>내 경험이 한 권의 책이 되는 과정</h2>
        <ProgramCards prefix="PART" items={freeClassTopics.map(({title, description}) => ({title, text: description}))} />
      </section>

      <section className="program-section-band program-steps"><div className="wrap">
        <h2>실시간 온라인으로 함께하는 무료 특강</h2>
        <p>{freeClassInformation.format} · {freeClassInformation.schedule}</p>
      </div></section>

      <section className="wrap writing-class-section">
        <p className="eyebrow">CLASS REVIEW</p>
        <h2>책쓰기의 첫걸음을 함께한 사람들</h2>
        <div className="free-writing-review">
          <Image src="/images/free-book-writing-august-gallery.webp" width={962} height={541}
            sizes="(max-width: 720px) 100vw, 38vw" alt="8월 23일 온라인 책쓰기 무료 특강 현장" />
          <div className="free-writing-review-copy">
            {reviews.map(review => <figure key={review.id}>
              <h3>{review.title}</h3>
              <blockquote>{review.body?.split("\n\n").map((part, index, parts) => <p key={index}>{index === parts.length - 1 ? <strong>{part}</strong> : part}</p>)}</blockquote>
              <figcaption>{review.author}</figcaption>
            </figure>)}
            <Link className="pill free-writing-review-link" href="/reviews/book-writing">더 많은 수강 후기 보기 <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <ProgramEnrollment id="free-class-enrollment" eyebrow="CLASS INFORMATION" title="책쓰기 무료 특강 신청 안내"
        information={[
          ["교육비", freeClassInformation.fee], ["교육 대상", freeClassInformation.audience],
          ["수업 방식", freeClassInformation.format], ["수업 일정", freeClassInformation.schedule],
          ["신청 방법", freeClassInformation.applicationMethod],
        ]} faq={freeClassFaq}>
        <div className="writing-class-actions">
          <FreeClassApplication />
          <a className="pill" href="https://blog.naver.com/elbehk">모집 공지 확인</a>
        </div>
      </ProgramEnrollment>

      <ProgramReviewList path="/book-writing/free-class" excludeIds={reviews.map(review => review.id)} />
      <ProgramCta title="당신의 경험은 이미 책의 시작입니다." description="생각글방과 함께 작가가 되는 첫걸음을 시작하세요.">
        <FreeClassApplication primary={false} />
      </ProgramCta>
    </main>
    <Footer />
  </>;
}
