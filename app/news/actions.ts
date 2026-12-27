"use server";
import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { resourceRequestSettings } from "@/lib/boards/resource-requests";
import { boardConfig } from "@/lib/boards/supabase";
import { allowFormRequest } from "@/lib/boards/form-rate";
import { sendResourceEmail } from "@/lib/boards/resource-email";

export async function requestResource(_prior:{message:string;success:boolean},form:FormData){
  const settings=resourceRequestSettings(),config=boardConfig();
  if(!settings.enabled||!config)return {message:"아직 자료 신청을 받지 않습니다. 개인정보 및 발송 안내를 검토 중입니다.",success:false};
  const postId=String(form.get("postId")??"");
  const email=String(form.get("email")??"").trim().toLowerCase();
  const name=String(form.get("name")??"").trim();
  const marketing=settings.marketingEnabled&&form.get("marketing")==="on";
  const interests=["독서논술","글쓰기·책쓰기","자기계발","AI 활용","독서 클래스"];
  const interest=String(form.get("interest")??"");
  if(!name||name.length>100||form.get("website")||form.get("consent")!=="on"||form.get("noticeVersion")!==settings.version||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(postId)||email.length>254||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email))return {message:"신청 자료, 이름, 이메일과 개인정보 동의 항목을 확인해 주세요.",success:false};
  const duplicateMessage="자료 신청을 확인했습니다. 이메일 받은편지함과 스팸함을 확인해 주세요. 이전에 신청한 자료가 도착하지 않았다면 문의해 주세요.";
  try{
    // Server-only key; anonymous clients cannot write or read lead rows.
    const client=createClient(config.url,process.env.SUPABASE_SECRET_KEY!,{auth:{persistSession:false,autoRefreshToken:false}});
    if(!await allowFormRequest(client,"resource"))return {message:"신청 횟수가 많거나 잠시 접수를 할 수 없습니다. 이후 다시 시도해 주세요.",success:false};
    const {data:post,error:postError}=await client.from("board_posts").select("id,title").eq("id",postId).eq("status","published").eq("board_type","resources").maybeSingle();
    const {data:files,error:fileError}=await client.from("board_attachments").select("file_name,storage_path").eq("post_id",postId).eq("is_cover",false).order("created_at").limit(21);
    if(postError||fileError||!post||!files?.length||files.length>20)return {message:"현재 신청할 수 없는 자료입니다.",success:false};
    const now=new Date();const future=(days:number)=>new Date(now.getTime()+days*86400000).toISOString();
    const id=randomUUID();
    const {error}=await client.from("board_resource_requests").insert({id,post_id:postId,email,name,interest:marketing&&interests.includes(interest)?interest:null,marketing_consent:marketing,consent_version:settings.version,consented_at:now.toISOString(),marketing_consented_at:marketing?now.toISOString():null,expires_at:future(settings.days),marketing_expires_at:marketing?future(settings.marketingDays):null,delivery_status:"pending"});
    // The existing unique (post, email) index prevents repeated sends and concurrent duplicate requests.
    if(error?.code==="23505")return {message:duplicateMessage,success:true};
    if(error)return {message:"신청을 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.",success:false};
    let sent=false;
    try{
      const links=await Promise.all(files.map(async file=>{
        const {data,error}=await client.storage.from("board-files").createSignedUrl(file.storage_path,72*3600,{download:file.file_name});
        if(error||!data?.signedUrl)throw new Error("resource link unavailable");
        return {name:file.file_name,url:data.signedUrl};
      }));
      sent=await sendResourceEmail({requestId:id,email,title:post.title,files:links});
    }catch{/* Preserve the saved request for operator follow-up. */}
    const {error:statusError}=await client.from("board_resource_requests").update({delivery_status:sent?"sent":"failed"}).eq("id",id);
    if(statusError)return {message:"신청을 접수했습니다. 발송 상태 확인이 필요합니다. 메일이 도착하지 않으면 문의해 주세요.",success:true};
    return {message:sent?"자료 신청이 완료되었습니다. 입력하신 이메일로 자료 다운로드 링크를 발송했습니다. 스팸함도 확인해 주세요.":"신청은 접수했으나 자동 발송이 완료되지 않았습니다. 운영자가 발송 상태를 확인할 예정입니다.",success:true};
  }catch{return {message:"신청을 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.",success:false};}
}
