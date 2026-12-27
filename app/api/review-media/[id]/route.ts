import { publicBoardClient } from "@/lib/boards/supabase";
import { reviewMediaResponse } from "@/lib/reviews/media-response";
export const dynamic="force-dynamic";
export async function GET(_request:Request,{params}:{params:Promise<{id:string}>}){
  return reviewMediaResponse(publicBoardClient(),(await params).id);
}
