"use server";
import { createClient } from "@supabase/supabase-js";
import { resourceRequestSettings } from "@/lib/boards/resource-requests";
import { boardConfig } from "@/lib/boards/supabase";
export async function requestResource(_prior:{message:string;success:boolean},form:FormData){
  const settings=resourceRequestSettings(),config=boardConfig();
  if(!settings.enabled||!config)return {message:"아직 자료 신청을 받지 않습니다. 개인정보 및 발송 안내를 검토 중입니다.",success:false};
  const postId=String(form.get("postId")??"");
  const email=String(form.get("email")??"").trim().toLowerCase();
  const name=String(form.get("name")??"").trim();
  const marketing=settings.marketingEnabled&&form.get("marketing")==="on";
  const interests=["독서논술","글쓰기·책쓰기","자기계발","AI 활용"];
  const interest=String(form.get("interest")??"");
  if(!name||name.length>100||form.get("website")||form.get("consent")!=="on"||form.get("noticeVersion")!==settings.version||!/^[0-9a-f-]{36}$/i.test(postId)||email.length>254||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email))return {message:"이름과 이메일, 개인정보 동의 항목을 확인해 주세요.",success:false};
  try{
    // This server-only key is never returned to the client. No anonymous table INSERT.
    const client=createClient(config.url,process.env.SUPABASE_SECRET_KEY!,{auth:{persistSession:false,autoRefreshToken:false}});
    const {data:post}=await client.from("board_posts").select("id").eq("id",postId).eq("status","published").eq("board_type","resources").maybeSingle();
    const {count}=await client.from("board_attachments").select("id",{head:true,count:"exact"}).eq("post_id",postId).eq("is_cover",false);
    if(!post||!count)return {message:"현재 신청할 수 없는 자료입니다.",success:false};
    const now=new Date();const future=(days:number)=>new Date(now.getTime()+days*86400000).toISOString();
    const {error}=await client.from("board_resource_requests").insert({post_id:postId,email,name,interest:marketing&&interests.includes(interest)?interest:null,marketing_consent:marketing,consent_version:settings.version,consented_at:now.toISOString(),marketing_consented_at:marketing?now.toISOString():null,expires_at:future(settings.days),marketing_expires_at:marketing?future(settings.marketingDays):null,delivery_status:"pending"});
    if(error&&error.code!=="23505")return {message:"신청을 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.",success:false};
    return {message:"자료 신청을 확인했습니다. 새 신청은 운영자가 확인 후 입력하신 이메일로 발송합니다.",success:true};
  }catch{return {message:"신청을 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.",success:false};}
}
