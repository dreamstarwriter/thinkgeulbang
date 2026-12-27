import "server-only";
import type {SupabaseClient} from "@supabase/supabase-js";
import { validReviewId } from "./model";
const headers={"Cache-Control":"private, no-store, max-age=0","X-Robots-Tag":"noindex, nofollow, noimageindex","X-Content-Type-Options":"nosniff"};
export async function reviewMediaResponse(client:SupabaseClient|null,id:string,admin=false){
  const missing=(status=404)=>new Response("Not found",{status,headers});
  if(!client||!validReviewId(id))return missing();
  try{
    const {data:file,error}=await client.from("review_media").select("id,entry_id,storage_path").eq("id",id).maybeSingle();
    if(error||!file)return missing();
    if(!admin){
      const {data:entry}=await client.from("review_entries").select("id").eq("id",file.entry_id).eq("status","published").eq("consent_confirmed",true).eq("anonymized_confirmed",true).maybeSingle();
      if(!entry)return missing();
    }
    const {data:blob,error:storageError}=await client.storage.from("review-media").download(file.storage_path);
    if(storageError||!blob)return missing();
    return new Response(blob,{headers:{...headers,"Content-Type":"image/webp","Content-Length":String(blob.size),"Content-Disposition":"inline"}});
  }catch{return missing();}
}
