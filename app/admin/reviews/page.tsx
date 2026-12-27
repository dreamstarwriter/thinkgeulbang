import { PendingButton } from "@/components/interaction-feedback";
import Link from "@/components/interaction-feedback";
import { redirect } from "next/navigation";
import { AdminFrame } from "@/components/admin-board-frame";
import { adminSession } from "@/lib/boards/supabase";
import { dateLabel,statusLabels } from "@/lib/boards/model";
import { createReview } from "./actions";
import { isReviewKind,programLabel,reviewKinds,reviewPath,type ManagedReview,type ReviewKind } from "@/lib/reviews/model";
export default async function ReviewAdmin({searchParams}:{searchParams:Promise<{kind?:string;message?:string}>}){
  const session=await adminSession();if(!session)redirect("/admin");
  const params=await searchParams;
  const kind=params.kind&&isReviewKind(params.kind)?params.kind:null;
  let q=session.client.from("review_entries").select("id,kind,category,program,title,status,grade,consent_confirmed,anonymized_confirmed,updated_at").order("updated_at",{ascending:false}).limit(200);
  if(kind)q=q.eq("kind",kind);
  const {data,error}=await q;
  const rows=(data??[]) as ManagedReview[];
  return <AdminFrame title="후기 및 성장 사례 관리" message={params.message}>
    <p>이제 새 후기는 이곳에서 작성하고 사진을 등록합니다. 기존 스프레드시트 후기는 계속 표시되며, 기존 자료 수정은 기존 시트에서 진행합니다.</p>
    <div className="board-actions">{(Object.keys(reviewKinds) as ReviewKind[]).map(key=><form action={createReview} key={key}><input type="hidden" name="kind" value={key}/><PendingButton className="pill filled">{reviewKinds[key]} 작성</PendingButton></form>)}</div>
    <nav className="board-tabs" aria-label="자료 종류"><Link href="/admin/reviews" aria-current={!kind?"page":undefined}>전체</Link>{(Object.keys(reviewKinds) as ReviewKind[]).map(key=><Link href={`/admin/reviews?kind=${key}`} key={key} aria-current={kind===key?"page":undefined}>{reviewKinds[key]}</Link>)}</nav>
    <div className="board-actions"><Link href="/reading/reviews" className="pill">독서논술 후기 공개 화면</Link><Link href="/reviews/reading" className="pill">수강 후기 공개 화면</Link></div>
    {error?<p role="alert" className="board-alert">자료를 불러오지 못했습니다. Supabase 설정을 확인해 주세요.</p>:!rows.length?<p className="board-empty">관리자에서 작성한 신규 자료가 없습니다.</p>:<div className="board-admin-scroll"><table className="board-admin-table"><thead><tr><th>자료</th><th>프로그램·학년</th><th>제목</th><th>수정일</th><th>동의 확인</th><th>상태</th><th>관리</th></tr></thead><tbody>
    {rows.map(row=><tr key={row.id}><td>{reviewKinds[row.kind]}</td><td>{row.kind==="review"?programLabel(row.category,row.program):row.grade||"–"}</td><td>{row.title}</td><td>{dateLabel(row.updated_at)}</td><td>{row.consent_confirmed&&row.anonymized_confirmed?"완료":"미확인"}</td><td>{statusLabels[row.status]}</td><td><Link className="pill" href={reviewPath(row.id)}>수정</Link></td></tr>)}
    </tbody></table></div>}
  </AdminFrame>;
}
