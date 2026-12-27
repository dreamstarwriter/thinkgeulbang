import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { publicBoardClient } from "@/lib/boards/supabase";
import { toPublicReview, type ManagedReviewWithMedia } from "./model";
import type { PublicReview } from "@/content/public-reviews";
type ManagedResult={status:"ready"|"unconfigured"|"error";reviews:PublicReview[];cases:PublicReview[];reports:PublicReview[]};
export const getManagedReviews=cache(async ():Promise<ManagedResult>=>{
  const client=publicBoardClient();
  if(!client)return {status:"unconfigured",reviews:[],cases:[],reports:[]};
  await connection();
  try{
    const {data,error}=await client.from("review_entries")
      .select("id,kind,category,program,title,body,author_label,cohort,grade,growth_point,teacher_note,blog_url,status,consent_confirmed,anonymized_confirmed,featured,display_order,created_at,updated_at,published_at,review_media(id,entry_id,slot,width,height,file_size)")
      .eq("status","published").eq("consent_confirmed",true).eq("anonymized_confirmed",true)
      .order("featured",{ascending:false}).order("display_order").order("published_at",{ascending:false}).limit(1000);
    if(error)throw new Error("read");
    const result:ManagedResult={status:"ready",reviews:[],cases:[],reports:[]};
    for(const row of (data??[]) as unknown as ManagedReviewWithMedia[]){
      const item=toPublicReview(row);
      if(item)result[row.kind==="case"?"cases":row.kind==="report"?"reports":"reviews"].push(item);
    }
    return result;
  }catch{
    console.warn("managed_reviews_unavailable");
    return {status:"error",reviews:[],cases:[],reports:[]};
  }
});
