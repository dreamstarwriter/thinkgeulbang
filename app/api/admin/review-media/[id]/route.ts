import { adminSession } from "@/lib/boards/supabase";
import { reviewMediaResponse } from "@/lib/reviews/media-response";
export const dynamic="force-dynamic";
export async function GET(_request:Request,{params}:{params:Promise<{id:string}>}){
  const session=await adminSession();
  if(!session)return new Response("Unauthorized",{status:401,headers:{"Cache-Control":"private, no-store","X-Robots-Tag":"noindex, nofollow"}});
  return reviewMediaResponse(session.client,(await params).id,true);
}
