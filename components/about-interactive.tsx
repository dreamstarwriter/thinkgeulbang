"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { bookCategories, catalog } from "@/content/about-books";
import { lecturePhotos } from "@/content/about";

const publicationTabs = [
  { id: "all", label: "전체", books: catalog },
  ...bookCategories.map(category => ({
    ...category,
    books: catalog.filter(book => book.categories.includes(category.id)),
  })),
];

export function BookTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  return <>
    <p className="about-count">전체 {catalog.length}권 · 공저와 출간 기획에 함께 해당하는 도서는 전체에서 한 번만 집계했습니다.</p>
    <div role="tablist" aria-label="도서 분류" className="about-tabs">
      {publicationTabs.map((category, index) => <button key={category.id} type="button" role="tab"
        ref={el => { tabs.current[index] = el; }} id={`book-tab-${category.id}`}
        aria-selected={index === active} tabIndex={index === active ? 0 : -1}
        aria-controls={`book-list-${category.id}`} onClick={() => setActive(index)}
        onKeyDown={event => {
          const previous = (index + publicationTabs.length - 1) % publicationTabs.length;
          const following = (index + 1) % publicationTabs.length;
          const next = { ArrowLeft: previous, ArrowRight: following, Home: 0, End: publicationTabs.length - 1 }[event.key];
          if (next === undefined) return;
          event.preventDefault();
          setActive(next);
          tabs.current[next]?.focus();
        }}>
        {category.label} <span>{category.books.length}권</span>
      </button>)}
    </div>
    {publicationTabs.map((category, index) => <div key={category.id} role="tabpanel"
      aria-labelledby={`book-tab-${category.id}`} id={`book-list-${category.id}`}
      hidden={index !== active} tabIndex={0}>{index === active && <ul className="about-books">
      {category.books.map(book => <li key={book.id}>
        <div className="about-cover">
          {book.cover ? <Image src={book.cover} alt={book.title + " 표지"} fill sizes="(max-width: 620px) 45vw, 230px" />
            : <span>표지 확인 중</span>}
        </div>
        <p className="about-category">{category.id === "all"
          ? bookCategories.filter(item => book.categories.includes(item.id)).map(item => item.label).join(" · ")
          : category.label}</p>
        <h2>{book.title}</h2>
        {book.buyUrl && <a href={book.buyUrl} target="_blank" rel="noopener noreferrer"
          className="plain-link" aria-label={book.title + " 구매 페이지 (새 탭)"}>구매 페이지 <span aria-hidden="true">↗</span></a>}
      </li>)}
    </ul>}</div>)}
  </>;
}

export function LectureGallery() {
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<(typeof lecturePhotos)[number] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const source = (id: string) => `/images/about/${id}.jpg`;

  return <>
    <div id="lecture-photos" className="about-gallery">
      {lecturePhotos.slice(0, expanded ? lecturePhotos.length : 6).map(photo => <figure key={photo.id}>
        <button type="button" className="about-photo-button" aria-label={photo.caption + " 사진 확대"}
          onClick={() => {setSelected(photo); dialog.current?.showModal();}}>
          <Image src={source(photo.id)} alt="" fill sizes="(max-width: 620px) 50vw, 33vw" />
        </button>
        <figcaption>{photo.caption}</figcaption>
      </figure>)}
    </div>
    <button type="button" className="pill about-more" aria-expanded={expanded} aria-controls="lecture-photos"
      onClick={() => setExpanded(!expanded)}>{expanded ? "대표 사진만 보기" : "강의 사진 더 보기"}</button>
    <dialog ref={dialog} className="about-dialog" aria-labelledby="lecture-photo-title">
      <form method="dialog"><button autoFocus className="pill" aria-label="확대 사진 닫기">닫기</button></form>
      {selected && <figure>
        <Image src={source(selected.id)} width={1000} height={750} unoptimized alt={selected.caption} />
        <figcaption id="lecture-photo-title">{selected.caption}</figcaption>
      </figure>}
    </dialog>
  </>;
}
