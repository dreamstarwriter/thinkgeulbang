import Image from "next/image";
import { ProgramCta, ProgramHero, ProgramHighlights } from "@/components/writing-program";
import { getPublicReviews } from "@/content/reviews.server";
import { ProgramReviewList } from "@/components/review-page";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { publishedAuthorBooks, publishingPhotos } from "@/content/published-authors";
import { classApplicationLinks } from "@/content/book-writing-class";
import "./book-writing-class.css";
import "./free-book-writing-class.css";
import heroPhoto from "../public/images/published/hanok-group.webp";
import "./book-class-standard.css";

export async function PublishedAuthors() {
  const reviews = (await getPublicReviews()).filter(review => review.programPath === "/book-writing/published" && review.id === "published-family-launch" && review.type === "case" && !review.images?.length && !review.blogUrl);
  return <>
    <Header />
    <main id="main" className="writing-class free-writing-class writing-program book-class-standard published-authors">
      <ProgramHero eyebrow="PUBLISHED AUTHORS" title={<>우리의 이야기가<br />한 권의 책이 되었습니다.</>}
        subtitle="" image={heroPhoto} alt="한옥에서 책을 들고 출간을 기념하는 엄마와 아이들"
        action={<><a className="pill filled" href={classApplicationLinks.regular} target="_blank" rel="noopener noreferrer">
              책쓰기 정규과정 신청하기<span className="sr-only"> (새 탭)</span>
            </a></>}>
          <p>평범한 일상을 글로 기록하고, 함께 쓰고 고치며 작가가 된 사람들.</p>
          <p>생각글방에서 시작된 책과 작가들의 이야기를 만나보세요.</p>
      </ProgramHero>

      <ProgramHighlights label="수강생 출간 사례 핵심 성과" items={[["공저 2권 · 개인저서 1권", "3권"], ["공동 집필과 퇴고", "함께 쓰기"], ["출간의 경험", "작가의 탄생"]]} />

      <section className="wrap writing-class-section">
        <p className="eyebrow">PUBLISHED BOOKS</p>
        <h2>생각글방에서 탄생한 책</h2>
        <ul className="published-authors-books">
          {publishedAuthorBooks.map(book => <li key={book.catalogId}>
            <div className="published-authors-cover">
              <Image src={book.cover} alt={book.title + " 표지"} fill sizes="130px" />
            </div>
            <div className="published-authors-book-copy">
              <p className="published-authors-category">{book.category}</p>
              <h3>{book.title}</h3>
              <p>{book.description}</p>
              <a className="pill" href={book.buyUrl} target="_blank" rel="noopener noreferrer"
                aria-label={book.title + " 도서 보기 (새 탭)"}>도서 보기 <span aria-hidden="true">↗</span></a>
            </div>
          </li>)}
        </ul>
      </section>

      <section className="wrap writing-class-section">
        <p className="eyebrow">PUBLISHING JOURNEY</p>
        <h2>첫 문장에서 출간의 순간까지</h2>
        <p>함께 글을 쓰고, 서로의 이야기를 읽고, 원고를 다듬으며 한 권의 책을 완성합니다. 생각글방 작가들이 경험한 출간의 순간을 소개합니다.</p>
        <div className="published-authors-gallery">
          {publishingPhotos.map(photo => <figure key={photo.file}>
            <div className="published-authors-photo">
              <Image src={`/images/published/${photo.file}.webp`} fill alt={photo.caption}
                sizes="(max-width: 720px) 50vw, 25vw" />
            </div>
            <figcaption>{photo.caption}</figcaption>
          </figure>)}
        </div>
        {reviews.map(review => <figure key={review.id} className="published-authors-quote">
          <blockquote>“{review.body}”</blockquote><figcaption>{review.author}</figcaption>
        </figure>)}
      </section>
      <ProgramReviewList path="/book-writing/published" excludeIds={reviews.map(review => review.id)} />
      <ProgramCta title="당신의 이야기도 책이 될 수 있습니다." description="생각글방 책쓰기 정규과정에서 첫 원고를 시작해 보세요.">
        <a className="pill" href={classApplicationLinks.regular} target="_blank" rel="noopener noreferrer">
          책쓰기 정규과정 신청하기<span className="sr-only"> (새 탭)</span>
        </a>
      </ProgramCta>
    </main>
    <Footer />
  </>;
}
