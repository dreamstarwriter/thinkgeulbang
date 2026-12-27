import {redirect} from "next/navigation";
import {AdminFrame} from "@/components/admin-board-frame";
import {PendingButton} from "@/components/interaction-feedback";
import {adminSession} from "@/lib/boards/supabase";
import {dateLabel} from "@/lib/boards/model";
import {updateConsultation,deleteConsultation} from "./actions";
export default async function AdminConsultations({searchParams}:{searchParams:Promise<{message?:string}>}){
  const session=await adminSession();if(!session)redirect("/admin");
  const {message}=await searchParams;
  const {data,error}=await session.client.from("board_consultations").select("id,name,phone,email,topic,message,status,consented_at,expires_at").order("consented_at",{ascending:false}).limit(200);
  return <AdminFrame title="상담 신청 고객 DB" message={message}><p className="board-alert">일반 프로그램 상담 신청을 확인하고 처리 상태를 관리합니다. 개인정보 안내 승인 전에는 신청을 받지 않습니다.</p>{error?<p>상담 신청 목록을 불러오지 못했습니다.</p>:!data?.length?<p className="board-empty">등록된 상담 신청이 없습니다.</p>:<div className="board-admin-scroll"><table className="board-admin-table"><thead><tr><th>신청자</th><th>연락처</th><th>프로그램·문의 내용</th><th>신청일·삭제 예정일</th><th>처리 상태</th><th>삭제</th></tr></thead><tbody>{data.map(row=><tr key={row.id}><td>{row.name}</td><td>{row.phone}<br/>{row.email??""}</td><td><strong>{row.topic}</strong><details><summary>문의 내용</summary><p style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere",maxWidth:400}}>{row.message}</p></details></td><td>{dateLabel(row.consented_at)}<br/>{dateLabel(row.expires_at)}</td><td><form action={updateConsultation}><input type="hidden" name="id" value={row.id}/><select name="status" defaultValue={row.status} aria-label="처리 상태"><option value="new">신규</option><option value="contacted">연락 완료</option><option value="closed">상담 종료</option></select><PendingButton className="pill">저장</PendingButton></form></td><td><form action={deleteConsultation}><input type="hidden" name="id" value={row.id}/><label>삭제 확인<input name="confirm" pattern="삭제" required size={5}/></label><PendingButton className="pill board-delete">삭제</PendingButton></form></td></tr>)}</tbody></table></div>}</AdminFrame>;
}
