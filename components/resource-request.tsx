"use client";
import Link,{ PendingButton } from "@/components/interaction-feedback";
import {useActionState,useState} from "react";
import {requestResource} from "@/app/news/actions";
export type ResourceOption={id:string;title:string;available:boolean};
export type ResourceFormSettings={enabled:boolean;notice:string;version:string;marketingEnabled:boolean;marketingNotice:string};
export function ResourceRequest({options,settings,initialId,onSelect}:{options:ResourceOption[];settings:ResourceFormSettings;initialId?:string;onSelect?:(id:string)=>void}){
  const [chosen,setChosen]=useState(initialId??"");
  const current=onSelect?initialId??"":chosen;
  const change=(id:string)=>{setChosen(id);onSelect?.(id)};
  const [state,action,pending]=useActionState(requestResource,{message:"",success:false});
  const ready=options.some(o=>o.available);
  const selected=options.find(o=>o.id===current);
  const enabled=settings.enabled&&ready;
  return <section className="resource-form" id="resource-application" aria-labelledby="resource-form-title">
    <h2 id="resource-form-title">무료 자료 신청</h2>
    <p>신청하신 자료의 다운로드 링크를 이메일로 보내드립니다.</p>
    {!ready?<p className="board-alert">현재 신청 가능한 파일을 준비 중입니다. 자료 등록 후 신청할 수 있습니다.</p>:!settings.enabled?<p className="board-alert">이메일 발송과 개인정보 안내 설정을 완료한 후 신청이 열립니다. 지금은 입력 정보를 수집하지 않습니다.</p>:null}
    {state.message&&<p role="status" className="board-alert">{state.message}</p>}
    {!state.success&&<form action={action}>
      <label className="board-field">신청 자료 (필수)<select name="postId" required value={current} onChange={e=>change(e.target.value)} disabled={!enabled} >
        <option value="">자료를 선택해 주세요</option>{options.map(o=><option key={o.id} value={o.id} disabled={!o.available}>{o.title}{!o.available?" (준비 중)":""}</option>)}
      </select></label>
      <input type="hidden" name="noticeVersion" value={settings.version}/>
      <label className="board-field">이름 (필수)<input name="name" required disabled={!enabled} maxLength={100} autoComplete="name" placeholder="이름을 입력해 주세요"/></label>
      <label className="board-field">이메일 (필수)<input name="email" disabled={!enabled} type="email" required maxLength={254} autoComplete="email" placeholder="자료를 받을 이메일 주소"/></label>
      <label className="board-field">관심 프로그램 (선택, 홍보 동의 시)<select name="interest" disabled={!settings.marketingEnabled||!ready}><option value="">선택하지 않음</option>{["독서논술","글쓰기·책쓰기","자기계발","AI 활용","독서 클래스"].map(v=><option key={v}>{v}</option>)}</select></label>
      <div hidden aria-hidden><input tabIndex={-1} name="website" autoComplete="off"/></div>
      <label className="consent"><input name="consent" disabled={!enabled} required type="checkbox"/> 개인정보 수집·이용에 동의합니다. (필수)</label>
      {settings.enabled&&<p className="consent resource-notice">{settings.notice}</p>}
      <label className="consent"><input name="marketing" disabled={!settings.marketingEnabled||!ready} type="checkbox"/> 강의 및 프로그램 홍보 이메일 수신에 동의합니다. (선택)</label>
      {settings.marketingEnabled&&<p className="consent resource-notice">{settings.marketingNotice}</p>}
      <small>홍보 이메일 수신에 동의하지 않아도 자료를 신청할 수 있습니다. <Link href="/privacy">개인정보처리방침</Link></small>
      <PendingButton disabled={!enabled||!selected?.available} busy={pending} pendingLabel="신청 및 발송 중…" type="submit" className="pill filled">신청하고 자료 받기</PendingButton>
    </form>}
  </section>;
}
