"use client";

import Image from "next/image";
import { useState } from "react";
import { BookOpen, ChevronDown } from "lucide-react";
import {
  familyMotherBooks, familyChildBooks, familyMotherNotes, familyChildNotes,
  type FamilyBook, type FamilyReadingNote,
} from "@/content/family-books";

function BookCard({ book }: { book: FamilyBook }) {
  const [failed, setFailed] = useState(false);
  return (
    <li className="family-book-card">
      <div className="family-book-cover">
        {failed || !book.coverUrl ? (
          <div className="family-book-cover-fallback"><BookOpen aria-hidden="true" /><span>{book.title}</span></div>
        ) : (
          <Image src={book.coverUrl} alt={`${book.title} 표지`} width={144} height={216} unoptimized loading="lazy" onError={() => setFailed(true)} />
        )}
      </div>
      <p className="family-book-period">{book.cohort}기 · {book.period ?? `${book.month}월`}</p>
      <h4>{book.title}</h4>
      {book.author && <p className="family-book-author">{book.author}</p>}
      {book.publisher && <p className="family-book-publisher">{book.publisher}</p>}
      {book.editionNote && <p className="family-book-edition">{book.editionNote}</p>}
    </li>
  );
}

function YearGroups({ books, notes }: { books: readonly FamilyBook[]; notes: readonly FamilyReadingNote[] }) {
  const years = [...new Set([...books.map(book => book.year), ...notes.map(note => note.year)])].sort((a, b) => b - a);
  return (
    <div className="family-book-years">
      {years.map((year, i) => {
        const group = books.filter(book => book.year === year).sort((a, b) => b.cohort - a.cohort || a.month - b.month);
        const records = notes.filter(note => note.year === year).sort((a, b) => b.cohort - a.cohort);
        const counts = [group.length ? `${group.length}권` : "", records.length ? `독서 기록 ${records.length}건` : ""].filter(Boolean).join(" · ");
        return (
          <details className="family-book-year" key={year} open={i === 0}>
            <summary>
              <span>{year}년 <small>{counts}</small></span>
              <ChevronDown size={19} aria-hidden="true" />
            </summary>
            {group.length > 0 && (
              <ul className="family-book-grid">
                {group.map(book => <BookCard key={`${book.cohort}-${book.month}-${book.title}`} book={book} />)}
              </ul>
            )}
            {records.length > 0 && (
              <ul className="family-book-records" aria-label={`${year}년 제목이 없는 독서 기록`}>
                {records.map(note => (
                  <li key={`${note.cohort}-${note.period ?? ""}`}>
                    <span className="family-book-record-period">{note.cohort}기{note.period ? ` · ${note.period}` : ""}</span>
                    <span>{note.label}</span>
                  </li>
                ))}
              </ul>
            )}
          </details>
        );
      })}
    </div>
  );
}

export function FamilyBookArchive() {
  const [selection, setSelection] = useState<"mother" | "child">("mother");
  const books = selection === "mother" ? familyMotherBooks : familyChildBooks;
  const notes = selection === "mother" ? familyMotherNotes : familyChildNotes;
  return (
    <section className="wrap family-section family-book-archive" id="family-book-archive" aria-labelledby="family-book-archive-heading">
      <h2 id="family-book-archive-heading">함께 읽어 온 책들</h2>
      <div className="family-book-tabs" role="group" aria-label="독서 목록 선택">
        <button type="button" aria-pressed={selection === "mother"} onClick={() => setSelection("mother")}>엄마 책 목록</button>
        <button type="button" aria-pressed={selection === "child"} onClick={() => setSelection("child")}>아이 책 목록</button>
      </div>
      <YearGroups key={selection} books={books} notes={notes} />
    </section>
  );
}
