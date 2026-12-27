import { adminSession } from "@/lib/boards/supabase";
import { isReviewKind,reviewPath,slotsFor,validReviewId } from "@/lib/reviews/model";
import { maxImageBytes,sanitizeReviewImage } from "@/lib/reviews/images";
export const dynamic="force-dynamic";
export const runtime="nodejs";
export async function POST(request:Request){
  if(request.headers.get("origin")!==new URL(request.url).origin)return new Response("Forbidden",{status:403});
  const session=await adminSession();
  if(!session)return new Response("Unauthorized",{status:401});
  const length=Number(request.headers.get("content-length")??0);
  if(length>maxImageBytes+65536)return new Response("File too large",{status:413});
  let form:FormData;try{form=await request.formData();}catch{return new Response("Invalid form",{status:400});}
  const entryId=String(form.get("entryId")??"");
  const slot=Number(form.get("slot"));
  if(!validReviewId(entryId))return new Response("Invalid ID",{status:400});
  const back=(msg:string)=>new Response(null,{status:303,headers:{Location:reviewPath(entryId)+"?message="+encodeURIComponent(msg),"Cache-Control":"private, no-store"}});
  if(form.get("prepared")!=="on")return back("개인정보가 제거된 공개용 사본인지 확인해 주세요.");
  const file=form.get("file");
  if(!(file instanceof File)||file.size<1||file.size>maxImageBytes)return back("4MB 이하의 JPG, PNG 또는 WebP 사진을 선택해 주세요.");
  const {data:entry,error:entryError}=await session.client.from("review_entries").select("kind,status").eq("id",entryId).maybeSingle();
  if(entryError||!entry||!isReviewKind(entry.kind))return back("자료를 찾을 수 없습니다.");
  if(entry.status==="published")return back("사진을 수정하려면 먼저 비공개로 변경해 주세요.");
  if(!slotsFor(entry.kind).includes(slot))return back("사진 위치를 확인해 주세요.");
  const {data:existing,error:lookupError}=await session.client.from("review_media").select("id").eq("entry_id",entryId).eq("slot",slot).maybeSingle();
  if(lookupError||existing)return back("이미 사진이 있는 위치입니다. 교체하려면 기존 사진을 먼저 삭제해 주세요.");
  let sanitized;try{sanitized=await sanitizeReviewImage(new Uint8Array(await file.arrayBuffer()),file.type);}catch{return back("사진을 읽지 못했습니다. JPG, PNG 또는 WebP 형식과 크기를 확인해 주세요.");}
  const path=entryId+"/"+crypto.randomUUID()+".webp";
  const {error:uploadError}=await session.client.storage.from("review-media").upload(path,sanitized.bytes,{contentType:"image/webp",upsert:false,cacheControl:"0"});
  if(uploadError)return back("사진 업로드에 실패했습니다.");
  const {error}=await session.client.from("review_media").insert({entry_id:entryId,slot,storage_path:path,width:sanitized.width,height:sanitized.height,file_size:sanitized.bytes.length});
  if(error){await session.client.storage.from("review-media").remove([path]);return back("사진 등록에 실패했습니다. 다시 시도해 주세요.");}
  return back("사진을 등록했습니다.");
}
