"use client";

import Image from "next/image";
import { PendingButton } from "@/components/interaction-feedback";
import { useRef, useState } from "react";
import map from "../public/images/reading-center/directions.png";
import "./reading-directions.css";

const address = "서울특별시 구로구 경인로59길 8, 태영프라자 4층";
const query = encodeURIComponent("서울 구로구 경인로59길 8 태영프라자");
const alt = "신도림역, 주변 도로와 신도림동성당, 태영프라자 4층 생각글방 독서논술의 위치를 표시한 약도";

export function ReadingDirections() {
  const dialog = useRef<HTMLDialogElement>(null);
  const addressField = useRef<HTMLTextAreaElement>(null);
  const [message, setMessage] = useState("");
  const [copying, setCopying] = useState(false);

  async function copyAddress() {
    if (copying) return;
    setCopying(true);
    try {
      await navigator.clipboard.writeText(address);
      setMessage("주소를 복사했습니다.");
    } catch {
      addressField.current?.focus();
      addressField.current?.select();
      setMessage("주소를 선택했습니다. 복사 단축키를 사용해 주세요.");
    } finally {
      setCopying(false);
    }
  }

  return <section className="reading-directions" aria-labelledby="reading-directions-heading">
    <h2 id="reading-directions-heading">오시는 길</h2>
    <div className="reading-directions-layout">
      <figure>
        <button type="button" className="reading-map-open" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
          <Image src={map} alt={alt} sizes="(max-width: 720px) 92vw, 610px" />
          <span>약도 확대</span>
        </button>
        <figcaption><a href="https://www.openstreetmap.org/copyright">지도 데이터 © OpenStreetMap 기여자</a></figcaption>
      </figure>
      <div className="reading-directions-contact">
        <h3>생각글방 독서논술</h3>
        <label htmlFor="reading-address">주소</label>
        <textarea ref={addressField} id="reading-address" value={address} rows={2} readOnly />
        <p>전화 <a href="tel:01093255365">010-9325-5365</a></p>
        <div className="reading-directions-actions">
          <a className="pill filled" href={"https://map.naver.com/p/search/" + query} target="_blank" rel="noopener noreferrer">네이버 지도 보기</a>
          <a className="pill" href={"https://map.kakao.com/link/map/" + encodeURIComponent("태영프라자 4층 생각글방 독서논술") + ",37.506411,126.8834157"} target="_blank" rel="noopener noreferrer">카카오맵 보기</a>
          <PendingButton type="button" className="pill" onClick={copyAddress} busy={copying} pendingLabel="복사 중…">주소 복사</PendingButton>
        </div>
        <p role="status">{message}</p>
      </div>
    </div>
    <dialog ref={dialog} className="reading-map-dialog" aria-label="생각글방 독서논술 약도">
      <form method="dialog"><button type="submit" className="pill" autoFocus>닫기</button></form>
      <Image src={map} alt={alt} sizes="92vw" />
    </dialog>
  </section>;
}
