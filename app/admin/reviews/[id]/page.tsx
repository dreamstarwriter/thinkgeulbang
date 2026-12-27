import { PendingButton } from "@/components/interaction-feedback";
import Image from "next/image";
import Link from "@/components/interaction-feedback";
import { notFound,redirect } from "next/navigation";
import { AdminFrame } from "@/components/admin-board-frame";
import { adminSession } from "@/lib/boards/supabase";
import { statusLabels } from "@/lib/boards/model";
import { reviewGroups } from "@/content/review-groups";
import { gradeOptions,isReviewKind,reviewKinds,slotsFor,slotLabel,validReviewId,type ManagedReview,type ManagedMedia } from "@/lib/reviews/model";
import { saveReview,hideReview,deleteReview,deleteReviewMedia } from "../actions";
export default async function EditReview({params,searchParams}:{params:Promise<{id:string}>;searchParams:Promise<{message?:string}>}){
  const session=await adminSession();if(!session)redirect("/admin");
  const {id}=await params;if(!validReviewId(id))notFound();
  const {message}=await searchParams;
  const [{data,error},{data:media, error:mediaError}]=await Promise.all([session.client.from("review_entries").select("*").eq("id",id).maybeSingle(),session.client.from("review_media").select("id,entry_id,slot,width,height,file_size").eq("entry_id",id).order("slot")]);
  if(error||!data||!isReviewKind(data.kind))notFound();
  const entry=data as ManagedReview,files=(media??[]) as ManagedMedia[];
  const published=entry.status==="published";
  return <AdminFrame title={reviewKinds[entry.kind]+" 편집"} message={message}><Link href="/admin/reviews" className="plain-link">← 후기 및 성장 사례 목록</Link>
    <p>현재 상태: <strong>{statusLabels[entry.status]}</strong></p>
    {published&&<form action={hideReview} className="board-admin-form"><input type="hidden" name="id" value={id}/><label><input type="checkbox" name="withdraw"/> 공개 동의도 철회</label><div className="board-actions"><PendingButton pendingLabel="처리 중…" className="pill">공개 중단</PendingButton><Link className="pill" href={entry.category==="reading"?"/reading/reviews":`/reviews/${entry.category}`}>공개 화면 보기</Link></div></form>}
    <form className="board-admin-form" action={saveReview}>
      <input type="hidden" name="id" value={id}/>
      <label className="board-field">제목<input name="title" required maxLength={160} defaultValue={entry.title}/></label>
      {entry.kind==="review"?<>
        <label className="board-field">프로그램<select name="program" defaultValue={entry.category+"|"+entry.program}>{reviewGroups.map(group=><optgroup label={group.title} key={group.slug}>{group.programs.map(([code,label])=><option key={code} value={group.slug+"|"+code}>{label}</option>)}</optgroup>)}</select></label>
        <label className="board-field">작성자 표시명 (선택, 익명)<input name="author_label" maxLength={100} defaultValue={entry.author_label} placeholder="예: 초등 4학년 학부모"/></label>
        <label className="board-field">참여 기수 (선택)<input name="cohort" maxLength={100} defaultValue={entry.cohort}/></label>
        <label className="board-field">후기 본문<textarea name="body" maxLength={12000} rows={6} defaultValue={entry.body}/></label>
        <label className="board-field">블로그 원문 링크 (선택)<input name="blog_url" type="url" maxLength={500} defaultValue={entry.blog_url??""} placeholder="https://…"/></label>
        <label><input type="checkbox" name="featured" defaultChecked={entry.featured}/> 메인 홈페이지 대표 후기</label>
      </>:<>
        <label className="board-field">학년<select name="grade" defaultValue={entry.grade}><option value="">선택해 주세요</option>{gradeOptions.map(grade=><option key={grade}>{grade}</option>)}</select></label>
        {entry.kind==="case"?<>
          <label className="board-field">성장 포인트<textarea name="growth_point" maxLength={3000} rows={4} defaultValue={entry.growth_point}/></label>
          <label className="board-field">원장 지도 의견<textarea name="teacher_note" maxLength={3000} rows={4} defaultValue={entry.teacher_note}/></label>
        </>:<label className="board-field">공개용 요약<textarea name="body" maxLength={12000} rows={5} defaultValue={entry.body}/></label>}
      </>}
      <label className="board-field">노출 순서 (숫자가 작을수록 먼저)<input type="number" name="display_order" min={0} max={999999} required defaultValue={entry.display_order}/></label>
      <div className="board-alert"><strong>공개 전 확인</strong><p>공개용 사본만 등록하세요. 학생·보호자의 이름, 얼굴, 학교, 연락처, 상담 기록 등은 사전에 제거하고 공개 동의 근거는 별도로 보관하세요.</p></div>
      <label><input type="checkbox" name="consent_confirmed" defaultChecked={entry.consent_confirmed}/> 후기·사진·학생 자료의 별도 공개 동의를 확인했습니다. (아동은 보호자 동의 확인)</label>
      <label><input type="checkbox" name="anonymized_confirmed" defaultChecked={entry.anonymized_confirmed}/> 공개 내용과 사진의 개인정보 제거 및 비식별 처리를 확인했습니다.</label>
      <div className="board-actions"><PendingButton pendingLabel="저장 중…" name="intent" value="draft" className="pill">임시 저장</PendingButton><PendingButton pendingLabel="저장 중…" name="intent" value="private" className="pill">비공개 저장</PendingButton><PendingButton pendingLabel="게시 중…" name="intent" value="publish" className="pill filled" disabled={!!mediaError}>게시하기</PendingButton></div>
    </form>
    <h2>사진 등록</h2><p>본문을 먼저 저장한 뒤 JPG·PNG·WebP (사진 한 장당 최대 4MB)를 직접 등록하세요. 사진은 자동으로 WebP로 변환되고 메타데이터가 제거됩니다. 가림 처리 자체는 직접 해 주세요.</p>
    {published&&<p className="board-alert">사진을 교체하려면 먼저 공개를 중단하고 수정 후 다시 게시하세요.</p>}
    {mediaError?<p className="board-alert">사진 목록을 불러오지 못했습니다.</p>:<div className="review-admin-media-grid">{slotsFor(entry.kind).map(slot=>{const file=files.find(item=>item.slot===slot);return <article className="board-admin-preview" key={slot}><h3>{slotLabel(entry.kind,slot)}</h3>{file?<>
      <Image src={`/api/admin/review-media/${file.id}`} width={file.width} height={file.height} alt={slotLabel(entry.kind,slot)} unoptimized className="review-admin-image"/>
      <form action={deleteReviewMedia} className="board-actions"><input type="hidden" name="entryId" value={id}/><input type="hidden" name="id" value={file.id}/><PendingButton pendingLabel="삭제 중…" className="pill board-delete" disabled={published}>사진 삭제</PendingButton></form>
    </>:<form action="/api/admin/review-upload" method="post" data-native-feedback encType="multipart/form-data" className="board-admin-form"><input type="hidden" name="entryId" value={id}/><input type="hidden" name="slot" value={slot}/><label className="board-field">사진 선택<input type="file" name="file" accept="image/jpeg,image/png,image/webp" required disabled={published}/></label><label><input type="checkbox" name="prepared" required disabled={published}/> 개인정보를 제거한 공개용 사본입니다.</label><PendingButton pendingLabel="업로드 중…" className="pill filled" disabled={published}>사진 업로드</PendingButton></form>}</article>})}</div>}
    <h2>자료 삭제</h2><form className="board-admin-form" action={deleteReview}><input type="hidden" name="id" value={id}/><label className="board-field">‘삭제’를 입력하면 자료와 사진을 삭제합니다.<input name="confirm" required pattern="삭제"/></label><PendingButton pendingLabel="삭제 중…" className="pill board-delete">자료 및 사진 삭제</PendingButton></form>
  </AdminFrame>;
}
