"use client";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { books } from "@/content/site";

export function BookCarousel({items}: {items: typeof books}) {
  const [index, setIndex] = useState(0);
  if (!items.length) return null;
  const book = items[index];
  return <div className="carousel" aria-label="출간 도서">
    {items.length > 1 && <button type="button" aria-label="이전 도서" onClick={() => setIndex((index + items.length - 1) % items.length)}><ChevronLeft aria-hidden size={16}/></button>}
    <figure aria-live="polite">
      <Image src={book.cover} width={72} height={108} alt={book.title + " 표지"} unoptimized />
      <figcaption><strong>{book.title}</strong>{book.author && <small>{book.author}</small>}<small>{book.description}</small></figcaption>
    </figure>
    {items.length > 1 && <button type="button" aria-label="다음 도서" onClick={() => setIndex((index + 1) % items.length)}><ChevronRight aria-hidden size={16}/></button>}
  </div>;
}
