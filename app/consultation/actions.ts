"use server";
import {randomUUID} from "node:crypto";
import {createClient} from "@supabase/supabase-js";
import {consultationSettings} from "@/lib/boards/consultation-settings";
import {boardConfig} from "@/lib/boards/supabase";
import {allowFormRequest} from "@/lib/boards/form-rate";
import {consultationTopics} from "@/content/consultation";
type ConsultationResult = {message:string;success:boolean;leadToken?:string};
export async function requestConsultation(_prior:ConsultationResult,form:FormData):Promise<ConsultationResult>{
  const settings=consultationSettings(),config=boardConfig();
  if(!settings.enabled||!config)return {message:"온라인 상담 신청은 아직 준비 중입니다.",success:false};
  const name=String(form.get("name")??"").trim();
  const phone=String(form.get("phone")??"").trim();
  const email=String(form.get("email")??"").trim().toLowerCase();
  const topic=String(form.get("topic")??"");
  const message=String(form.get("message")??"").trim();
  if(!name||name.length>100||!/^[0-9+ -]{9,20}$/.test(phone)||phone.replace(/\D/g,"").length<9||email.length>254||(email&&!/^\S+@[^\s@]+\.[^\s@]+$/.test(email))||!(consultationTopics as readonly string[]).includes(topic)||!message||message.length>2000||form.get("website")||form.get("consent")!=="on"||form.get("noticeVersion")!==settings.version)return {message:"이름, 연락처, 관심 프로그램, 문의 내용과 개인정보 동의를 확인해 주세요.",success:false};
  try{
    const client=createClient(config.url,process.env.SUPABASE_SECRET_KEY!,{auth:{persistSession:false,autoRefreshToken:false}});
    if(!await allowFormRequest(client,"consultation"))return {message:"신청 횟수가 많거나 잠시 접수를 할 수 없습니다. 이후 다시 시도해 주세요.",success:false};
    const now=new Date();
    const {error}=await client.from("board_consultations").insert({name,phone,email:email||null,topic,message,consent_version:settings.version,consented_at:now.toISOString(),expires_at:new Date(now.getTime()+settings.days*86400000).toISOString()});
    if(error)return {message:"접수하지 못했습니다. 잠시 후 다시 시도해 주세요.",success:false};
    // Opaque one-time response token, unrelated to the record or applicant.
    // Never included in a Meta event or persisted to Supabase.
    return {message:"상담 신청이 접수되었습니다. 내용을 확인한 후 연락드리겠습니다.",success:true,leadToken:randomUUID()};
  }catch{return {message:"접수하지 못했습니다. 잠시 후 다시 시도해 주세요.",success:false};}
}
