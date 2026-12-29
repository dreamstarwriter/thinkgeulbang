import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "@/components/interaction-feedback";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProgramAudience, ProgramHero } from "@/components/writing-program";
import { ReviewCards } from "@/components/review-cards";
import { getPublicReviews } from "@/content/reviews.server";
import { publishedAuthorBooks, publishingPhotos } from "@/content/published-authors";
import { coauthorApplicationUrl, coauthorAudience, coauthorDescription, coauthorPath, coauthorSteps, coauthorSubtitle, coauthorTitle } from "@/content/coauthor-project";
import heroPhoto from "../public/images/published/coauthor-contract-hero.webp";
import "./book-writing-class.css";
import "./book-class-standard.css";
import "./coauthor-project.css";

function CoauthorActions() {
  return <div className="coauthor-actions">
    <a className="pill filled" href={coauthorApplicationUrl} target="_blank" rel="noopener noreferrer">
      공저 프로젝트 신청하기 <ArrowUpRight size={16} aria-hidden="true" />
      <span className="sr-only"> (새 탭)</span>
    </a>
    <Link className="pill" href="/contact#program-inquiry">문의하기</Link>
  </div>;
}

export async function CoauthorProject() {
  const books = publishedAuthorBooks.filter(book => book.category === "공저 출간 사례");
  const reviews = (await getPublicReviews()).filter(review =>
    (review.category === "book-writing" && review.program === "coauthor") ||
    review.programPath === coauthorPath ||
    (review.category === "published" && (review.id === "published-family-launch" || review.author?.includes("공저 프로젝트 참여자"))),
  );

  return <>
    <Header />
    <main id="main" className="writing-class writing-program book-class-standard coauthor-project">
      <ProgramHero eyebrow="공저 프로젝트" title={coauthorTitle} subtitle={coauthorSubtitle}
        image={heroPhoto} alt="생각글방 공저 출간 계약 기념 사진"
        action={<CoauthorActions />}>
        <p>{coauthorDescription}</p>
      </ProgramHero>
      <ProgramAudience title="이런 분께 추천합니다." items={coauthorAudience} />

      <section className="wrap writing-class-section" aria-labelledby="coauthor-flow-heading">
        <h2 id="coauthor-flow-heading">공저 프로젝트 진행 과정</h2>
        <ol className="coauthor-flow">
          {coauthorSteps.map((step, index) => <li key={step}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{step}</h3>
          </li>)}
        </ol>
      </section>

      <section className="wrap writing-class-section" aria-labelledby="coauthor-books-heading">
        <h2 id="coauthor-books-heading">역대 공저 프로젝트 및 출간 도서</h2>
        <ul className="published-authors-books coauthor-books">
          {books.map(book => <li key={book.catalogId}>
            <div className="published-authors-cover">
              <Image src={book.cover} fill sizes="(max-width: 600px) 70vw, 300px" alt={book.title + " 표지"} />
            </div>
            <div className="published-authors-book-copy">
              <h3>{book.title}</h3>
              <p>{book.description}</p>
              <a className="pill" href={book.buyUrl} target="_blank" rel="noopener noreferrer"
                aria-label={book.title + " 도서 보기 (새 탭)"}>도서 보기 <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </li>)}
        </ul>
        <div className="published-authors-gallery coauthor-gallery">
          {publishingPhotos.map(photo => <figure key={photo.file}>
            <div className="published-authors-photo">
              <Image src={`/images/published/${photo.file}.webp`} fill alt={photo.caption}
                sizes="(max-width: 720px) 45vw, 23vw" />
            </div>
            <figcaption>{photo.caption}</figcaption>
          </figure>)}
        </div>
        <Link className="pill coauthor-more" href="/book-writing/published">수강생 출간 사례 더 보기</Link>
      </section>

      <section className="wrap writing-class-section review-content" aria-labelledby="coauthor-reviews-heading">
        <h2 id="coauthor-reviews-heading">공저 프로젝트 참여 후기</h2>
        <ReviewCards items={reviews} programs={[["coauthor","공저 프로젝트"],["launch","출간기념회"],["interview","수강생 작가 인터뷰"]]} />
        <Link className="pill coauthor-more" href="/reviews/book-writing">책쓰기 수강 후기 더 보기</Link>
      </section>

      <section className="wrap writing-class-section" aria-labelledby="coauthor-registration-heading">
        <div className="coauthor-registration">
          <h2 id="coauthor-registration-heading">다음 기수 모집 안내</h2>
          <dl>
            <div><dt>모집 일정</dt><dd>추후 안내</dd></div>
            <div><dt>교육비</dt><dd>추후 안내</dd></div>
            <div><dt>참여 인원</dt><dd>추후 안내</dd></div>
          </dl>
          <p>다음 기수에 관심이 있으시면 신청 양식을 작성해 주세요. 세부 일정과 운영 내용은 확정 후 안내합니다.</p>
          <CoauthorActions />
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
