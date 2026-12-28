import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProgramHero } from "@/components/writing-program";
import { classicsBookClubArchive } from "@/content/classics-bookclub";
import heroPhoto from "../public/images/about/book-discussion.jpg";
import "./bookclub.css";

export function ClassicsBookClub() {
  return <>
    <Header />
    <main id="main" className="writing-class writing-program bookclub-page classics-bookclub-page">
      <ProgramHero eyebrow="CLASSICS BOOK CLUB" title="북적북적 북클럽"
        subtitle="인문고전 독서모임" image={heroPhoto} alt="함께 책을 읽고 이야기를 나누는 독서모임"
        action={<a className="pill filled" href="#classics-books">함께 읽은 책 보기</a>}>
        <p>인문고전을 함께 읽으며 시대와 삶을 이해하고 서로의 생각을 나눕니다. 한 권의 책을 깊이 읽고 오늘의 나와 세상을 돌아보는 북클럽입니다.</p>
      </ProgramHero>
      <section className="wrap bookclub-section classics-bookclub-archive" id="classics-books" aria-labelledby="classics-books-heading">
        <h2 id="classics-books-heading">함께 읽어 온 책들</h2>
        <ul className="bookclub-archive">
          {classicsBookClubArchive.map(book => <li key={book.title}>
            <Image src={book.coverUrl} alt={book.title + " 표지"} width={320} height={480} unoptimized />
            <p className="bookclub-archive-period">{book.cohort}기</p>
            <h3>{book.title}</h3>
            <p>{book.author}</p>
          </li>)}
        </ul>
      </section>
    </main>
    <Footer />
  </>;
}
