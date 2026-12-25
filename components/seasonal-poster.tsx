"use client";

import Image from "next/image";
import { useRef } from "react";
import poster from "../public/images/seasonal/winter-2027.webp";

export function SeasonalPoster() {
  const dialog = useRef<HTMLDialogElement>(null);

  return <>
    <button type="button" className="seasonal-poster-button" onClick={() => dialog.current?.showModal()}>
      <Image src={poster} alt="" sizes="(max-width: 720px) 45vw, 230px" />
      <span>전체 모집 안내 이미지 확대</span>
    </button>
    <dialog ref={dialog} className="seasonal-poster-dialog" aria-label="2027 겨울방학 특강 포스터">
      <form method="dialog"><button type="submit" className="pill" autoFocus>닫기</button></form>
      <Image src={poster} alt="2027 겨울방학 특강 모집 포스터. 일정, 교재 및 신청 정보는 페이지 본문에서도 확인할 수 있습니다." sizes="(max-width: 720px) 90vw, 650px" />
    </dialog>
  </>;
}
