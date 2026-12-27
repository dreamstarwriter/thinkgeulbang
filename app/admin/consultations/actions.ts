"use server";
import {redirect} from "next/navigation";
import {adminSession} from "@/lib/boards/supabase";
const valid=(id:string)=>/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
const back=(message:string)=>redirect("/admin/consultations?message="+encodeURIComponent(message));
export async function updateConsultation(form:FormData){
  const session=await adminSession();if(!session)redirect("/admin");
  const id=String(form.get("id")??""),status=String(form.get("status")??"");
  if(!valid(id)||!["new","contacted","closed"].includes(status))return back("입력값을 확인해 주세요.");
  const {error}=await session.client.from("board_consultations").update({status}).eq("id",id);
  return back(error?"상태 저장에 실패했습니다.":"상태를 저장했습니다.");
}
export async function deleteConsultation(form:FormData){
  const session=await adminSession();if(!session)redirect("/admin");
  const id=String(form.get("id")??"");
  if(!valid(id)||form.get("confirm")!=="삭제")return back("삭제 확인 문구를 입력해 주세요.");
  const {error}=await session.client.from("board_consultations").delete().eq("id",id);
  return back(error?"삭제하지 못했습니다.":"삭제했습니다.");
}
