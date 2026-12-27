"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { PublicReview, ReviewImage } from "@/content/public-reviews";
import "./reviews.css";

const pageSize = 6;

export function ReviewCards({items, programs, filter = false, compare = false, emptyMessage = "아직 등록된 공개 후기가 없습니다."}: {
  items: readonly PublicReview[];
  programs: readonly (readonly [string, string])[];
  filter?: boolean;
  compare?: boolean;
  emptyMessage?: string;
}) {
  const [program,setProgram] = useState("");
  const [query,setQuery] = useState("");
  const [count,setCount] = useState(pageSize);
  const [photo,setPhoto] = useState<ReviewImage>();
  const dialog = useRef<HTMLDialogElement>(null);
  const labels = new Map<string, string>(programs);
  const needle = query.trim().toLocaleLowerCase("ko");
  const visible = items.filter(item => (!program || item.program === program)
    && (!needle || [item.title,item.body,item.author,labels.get(item.program)].join(" ").toLocaleLowerCase("ko").includes(needle)));

  return <div className="review-library">
    {filter && <div className="review-filters">
      <label>프로그램<select value={program} onChange={event=>{setProgram(event.target.value);setCount(pageSize)}}>
        <option value="">전체</option>
        {programs.map(([id,label])=><option key={id} value={id}>{label}</option>)}
      </select></label>
      <label>후기 검색<input type="search" value={query} onChange={event=>{setQuery(event.target.value);setCount(pageSize)}} placeholder="제목이나 본문 검색" /></label>
    </div>}
    {visible.length === 0 ? <p className="review-empty" role="status">{items.length ? "조건에 맞는 후기가 없습니다." : emptyMessage}</p> :
      <ul className={compare ? "review-cards review-comparison" : "review-cards"}>{visible.slice(0,count).map(item=><li key={item.id}>
        <p className="review-label">{labels.get(item.program)}{item.cohort ? " · "+item.cohort : ""}</p>
        <h3>{item.title}</h3>
        {"images" in item && item.images?.map((image, index) => <button key={compare ? index : image.src} type="button" className="review-photo"
          onClick={()=>{setPhoto(image);dialog.current?.showModal()}} aria-label={image.alt+" 확대"}>
          {compare && <span>{index === 0 ? "지도 전" : "지도 후"}</span>}
          <Image {...image} unoptimized={image.src.startsWith("https://")||image.src.startsWith("/api/review-media/")} sizes="(max-width: 720px) 90vw, 30vw" />
        </button>)}
        {item.body && (item.body.length > 110 ? <details className="review-more"><summary>{item.body.slice(0,105)}… 더 보기</summary><p>{item.body}</p></details> : <p className="review-body">{item.body}</p>)}
        {item.author && <p className="review-author">{item.author}</p>}
        {"blogUrl" in item && item.blogUrl && <a className="pill" href={item.blogUrl} target="_blank" rel="noopener noreferrer">원문 보기 ↗</a>}
      </li>)}</ul>}
    {visible.length > count && <button className="pill" type="button" onClick={()=>setCount(count+pageSize)}>후기 더 보기</button>}
    <dialog ref={dialog} className="review-dialog" aria-label="후기 이미지 확대" onClose={()=>setPhoto(undefined)}>
      <form method="dialog"><button type="submit" className="pill" autoFocus>닫기</button></form>
      {photo && <Image {...photo} unoptimized={photo.src.startsWith("https://")||photo.src.startsWith("/api/review-media/")} sizes="90vw" />}
    </dialog>
  </div>;
}
