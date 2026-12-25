"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";

type Material = { title: string; image: StaticImageData };

export function GeulplusMaterials({ items }: { items: readonly Material[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Material>();

  return <>
    <ul className="geulplus-materials">
      {items.map(item => <li key={item.title}>
        <button className="geulplus-material-photo" type="button" aria-label={item.title + " 확대"}
              onClick={() => { setSelected(item); dialog.current?.showModal(); }}>
              <Image src={item.image} alt={item.title} sizes="(max-width: 720px) 45vw, 28vw" />
            </button>
        <h3>{item.title}</h3>
      </li>)}
    </ul>
    <dialog ref={dialog} className="review-dialog" aria-label="교재 이미지 확대" onClose={() => setSelected(undefined)}>
      <form method="dialog"><button type="submit" autoFocus className="pill">닫기</button></form>
      {selected?.image && <Image src={selected.image} alt={selected.title} sizes="(max-width: 950px) 90vw, 900px" />}
    </dialog>
  </>;
}
