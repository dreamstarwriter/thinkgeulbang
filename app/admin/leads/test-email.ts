"use server";
import {redirect} from "next/navigation";
import {createClient} from "@supabase/supabase-js";
import {adminSession,boardConfig} from "@/lib/boards/supabase";
import {formRateConfigured} from "@/lib/boards/form-rate";
import {resourceEmailConfig,sendResourceTestEmail} from "@/lib/boards/resource-email";

const back=(message:string)=>redirect("/admin/leads?message="+encodeURIComponent(message));
export async function testResourceEmail(){
  const session=await adminSession();
  if(!session)redirect("/admin");
  if(process.env.VERCEL_ENV!=="production")return back("시험 발송은 운영 환경에서만 가능합니다.");
  const config=resourceEmailConfig();
  const db=boardConfig();
  const secret=process.env.SUPABASE_SECRET_KEY?.trim();
  const recipient=session.user.email;
  if(!config?.replyTo||!recipient||recipient.toLowerCase()!==config.replyTo.toLowerCase())return back("발송 설정 또는 운영자 회신 주소와 로그인 이메일의 일치 여부를 확인해 주세요.");
  if(!db||!secret?.startsWith("sb_secret_")||!formRateConfigured())return back("서버 전용 데이터베이스 키 또는 신청 보호 설정을 확인해 주세요.");
  let connected=false;
  try{
    const client=createClient(db.url,secret,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false},global:{fetch:(input,init)=>fetch(input,{...init,cache:"no-store",signal:init?.signal??AbortSignal.timeout(8000)})}});
    // Validate the server key and table permission without reading or creating any customer rows.
    const {error}=await client.from("board_resource_requests").select("id").limit(0);
    connected=!error;
  }catch{}
  if(!connected)return back("Supabase 서버 연결 확인에 실패했습니다. 환경변수를 확인해 주세요.");
  const sent=await sendResourceTestEmail(recipient);
  return back(sent?"Supabase 연결 확인 및 Resend 시험 발송 접수 완료. 운영자 Gmail 받은편지함과 스팸함을 확인해 주세요. 같은 5분 동안의 중복 발송은 방지됩니다.":"Supabase 연결 확인 완료. Resend 시험 발송에 실패했습니다. 발신 주소와 API 키, Resend 로그를 확인해 주세요.");
}
