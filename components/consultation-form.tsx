"use client";
import {useActionState,useEffect} from "react";
import {useConsultationLead} from "@/components/meta-pixel";
import Link,{PendingButton} from "@/components/interaction-feedback";
import {requestConsultation} from "@/app/consultation/actions";
import {consultationTopics} from "@/content/consultation";
export function ConsultationForm({enabled,notice,version}:{enabled:boolean;notice:string;version:string}){
  const [state,action,pending]=useActionState(requestConsultation,{message:"",success:false});
  const reportLead=useConsultationLead();
  useEffect(()=>{
    if(state.success&&state.leadToken)reportLead(state.leadToken);
  },[state.success,state.leadToken,reportLead]);
  return <section className="resource-form" aria-labelledby="consultation-form-title">
    <h2 id="consultation-form-title">상담 신청서</h2>
    {!enabled&&<p className="board-alert">온라인 상담 신청 기능을 준비 중입니다. 현재는 안내된 전화 또는 네이버 톡톡으로 문의해 주세요. 입력 정보를 수집하지 않습니다.</p>}
    {state.message&&<p className="board-alert" role="status">{state.message}</p>}
    {!state.success&&<form action={action}>
      <input name="noticeVersion" type="hidden" value={version}/>
      <label className="board-field">이름 (필수)<input name="name" required disabled={!enabled} maxLength={100} autoComplete="name"/></label>
      <label className="board-field">연락처 (필수)<input type="tel" name="phone" required disabled={!enabled} maxLength={20} autoComplete="tel"/></label>
      <label className="board-field">이메일 (선택)<input type="email" name="email" disabled={!enabled} maxLength={254} autoComplete="email"/></label>
      <label className="board-field">관심 프로그램 (필수)<select name="topic" disabled={!enabled} required defaultValue=""><option value="">선택해 주세요</option>{consultationTopics.map(t=><option key={t}>{t}</option>)}</select></label>
      <label className="board-field">문의 내용 (필수)<textarea name="message" required disabled={!enabled} maxLength={2000} placeholder="관심 있는 프로그램과 궁금한 점을 적어 주세요. 민감한 개인정보는 입력하지 마세요."/></label>
      <div hidden aria-hidden><input tabIndex={-1} name="website" autoComplete="off"/></div>
      <label className="consent"><input type="checkbox" name="consent" disabled={!enabled} required/> 개인정보 수집·이용에 동의합니다. (필수)</label>
      {enabled&&<p className="consent resource-notice">{notice}</p>}
      <small><Link href="/privacy">개인정보처리방침</Link></small>
      <PendingButton type="submit" className="pill filled" disabled={!enabled} busy={pending} pendingLabel="상담 신청 중…">상담 신청하기</PendingButton>
    </form>}
  </section>;
}
