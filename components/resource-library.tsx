"use client";
import {useState} from "react";
import Link from "@/components/interaction-feedback";
import {FileText} from "lucide-react";
import {ResourceRequest,type ResourceFormSettings} from "./resource-request";
type Card={id:string;title:string;category:string;summary:string;path:string;available:boolean};
export function ResourceLibrary({cards,settings}:{cards:Card[];settings:ResourceFormSettings}){
  const [selected,setSelected]=useState("");
  return <div className="resource-library">
    <div>
      {!cards.length?<p className="board-empty">등록된 공개 자료가 없습니다.</p>:<ul className="resource-cards">
        {cards.map(card=><li key={card.id} className="board-card resource-card">
          <div className="resource-icon"><FileText size={28} aria-hidden/></div>
          <div><small className="board-label">{card.category}</small><h2><Link href={card.path}>{card.title}</Link></h2>{card.summary&&<p>{card.summary}</p>}
          <div className="board-actions"><Link className="pill" href={card.path}>자료 보기</Link>{card.available&&settings.enabled?<button className="pill filled" type="button" onClick={()=>{setSelected(card.id);document.getElementById("resource-application")?.scrollIntoView({block:"start",behavior:"smooth"});}}>신청하기</button>:<span className="board-label">{card.available?"신청 준비 중":"파일 준비 중"}</span>}</div></div>
        </li>)}
      </ul>}
    </div>
    <ResourceRequest options={cards.map(({id,title,available})=>({id,title,available}))} settings={settings} initialId={selected} onSelect={setSelected}/>
  </div>;
}
