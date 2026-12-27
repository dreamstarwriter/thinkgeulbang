"use server";
import { redirect } from "next/navigation";
import { adminSession } from "@/lib/boards/supabase";
import { allowedProgram, gradeOptions, httpsLink, isReviewKind, reviewPath, validReviewId } from "@/lib/reviews/model";
const text=(form:FormData,key:string)=>String(form.get(key)??"").trim();
const bounce=(path:string,message:string):never=>redirect(path+"?message="+encodeURIComponent(message));
export async function createReview(form:FormData){
  const session=await adminSession();if(!session)redirect("/admin");
  const kind=text(form,"kind");if(!isReviewKind(kind))bounce("/admin/reviews","자료 종류를 선택해 주세요.");
  const {data,error}=await session.client.from("review_entries").insert({kind,category:"reading",program:kind==="review"?"elementary":"",title:"제목 없는 임시 자료",status:"draft"}).select("id").single();
  if(error||!data)bounce("/admin/reviews","임시 자료를 만들지 못했습니다.");
  redirect(reviewPath(data!.id));
}
export async function saveReview(form:FormData){
  const session=await adminSession();if(!session)redirect("/admin");
  const id=text(form,"id");if(!validReviewId(id))redirect("/admin/reviews");
  const path=reviewPath(id);
  const {data:entry,error:readError}=await session.client.from("review_entries").select("kind").eq("id",id).maybeSingle();
  if(readError||!entry||!isReviewKind(entry.kind))bounce("/admin/reviews","자료를 찾을 수 없습니다.");
  const kind=entry!.kind;
  const intent=text(form,"intent");
  if(!["draft","private","publish"].includes(intent))bounce(path,"저장 방식을 선택해 주세요.");
  const status=intent==="publish"?"published":intent;
  const programValue=text(form,"program");
  const [category,program]=kind==="review"?programValue.split("|"):["reading",""];
  const title=text(form,"title"),body=text(form,"body"),author=text(form,"author_label"),cohort=text(form,"cohort"),grade=text(form,"grade"),growth=text(form,"growth_point"),note=text(form,"teacher_note");
  const link=text(form,"blog_url");
  const blogUrl=kind==="review"&&link?httpsLink(link):null;
  const consent=form.get("consent_confirmed")==="on",anon=form.get("anonymized_confirmed")==="on";
  const order=Number(text(form,"display_order"));
  if(!title||title.length>160||body.length>12000||author.length>100||cohort.length>100||growth.length>3000||note.length>3000||!Number.isInteger(order)||order<0||order>999999||kind==="review"&&(!allowedProgram(category,program)||Boolean(link)&&(!blogUrl||blogUrl.length>500))||kind!=="review"&&grade!==""&&!gradeOptions.includes(grade))bounce(path,"제목, 프로그램, 입력 길이, 링크와 순서를 확인해 주세요.");
  if(status==="published"){
    if(title==="제목 없는 임시 자료")bounce(path,"공개할 자료의 제목을 작성해 주세요.");
    if(!consent||!anon)bounce(path,"공개 동의와 비식별 확인을 모두 완료해 주세요.");
    const {data:files,error}=await session.client.from("review_media").select("slot").eq("entry_id",id).order("slot");
    if(error)bounce(path,"이미지 확인에 실패했습니다.");
    const slots=(files??[]).map(f=>f.slot);
    if(kind==="case"&&(slots.join(",")!=="1,2"||!grade||!growth))bounce(path,"학년, 지도 전·후 사진 두 장과 성장 포인트를 입력해 주세요.");
    if(kind==="report"&&(slots.join(",")!=="1"||!grade||!body))bounce(path,"학년, 리포트 사진과 공개용 요약을 입력해 주세요.");
    if(kind==="review"&&!body&&!slots.length&&!blogUrl)bounce(path,"후기 본문, 사진 또는 원문 링크를 입력해 주세요.");
  }
  const {error}=await session.client.from("review_entries").update({
    title,category,program,body:kind==="case"?"":body,author_label:kind==="review"?author:"",cohort:kind==="review"?cohort:"",
    grade:kind==="review"?"":grade,growth_point:kind==="case"?growth:"",teacher_note:kind==="case"?note:"",
    blog_url:blogUrl,status,consent_confirmed:consent,anonymized_confirmed:anon,featured:kind==="review"&&form.get("featured")==="on",display_order:order
  }).eq("id",id).select("id").single();
  bounce(path,error?"저장하지 못했습니다. 공개 조건과 이미지 상태를 확인해 주세요.":status==="published"?"공개했습니다. 홈페이지에서 확인해 주세요.":"저장했습니다.");
}
export async function hideReview(form:FormData){
  const session=await adminSession();if(!session)redirect("/admin");
  const id=text(form,"id");if(!validReviewId(id))redirect("/admin/reviews");
  const revoke=form.get("withdraw")==="on";
  const {error}=await session.client.from("review_entries").update({status:"private",...(revoke?{consent_confirmed:false}:{})}).eq("id",id).select("id").single();
  bounce(reviewPath(id),error?"공개 중단에 실패했습니다.":"비공개로 변경했습니다.");
}
export async function deleteReviewMedia(form:FormData){
  const session=await adminSession();if(!session)redirect("/admin");
  const entryId=text(form,"entryId"),id=text(form,"id");
  if(!validReviewId(entryId)||!validReviewId(id))redirect("/admin/reviews");
  const path=reviewPath(entryId);
  const {data:entry}=await session.client.from("review_entries").select("status").eq("id",entryId).maybeSingle();
  if(!entry||entry.status==="published")bounce(path,"먼저 비공개로 변경해 주세요.");
  const {data:file}=await session.client.from("review_media").select("storage_path").eq("id",id).eq("entry_id",entryId).maybeSingle();
  if(!file)bounce(path,"파일을 찾지 못했습니다.");
  const {error}=await session.client.storage.from("review-media").remove([file!.storage_path]);
  if(error)bounce(path,"사진 삭제에 실패했습니다. 다시 시도해 주세요.");
  const {error:dbError}=await session.client.from("review_media").delete().eq("id",id).eq("entry_id",entryId).select("id").single();
  bounce(path,dbError?"사진 정보 삭제에 실패했습니다. 공개하지 말고 다시 시도해 주세요.":"사진을 삭제했습니다.");
}
export async function deleteReview(form:FormData){
  const session=await adminSession();if(!session)redirect("/admin");
  const id=text(form,"id");if(!validReviewId(id))redirect("/admin/reviews");
  const path=reviewPath(id);
  if(text(form,"confirm")!=="삭제")bounce(path,"삭제 확인 문구를 입력해 주세요.");
  const {error:hideError}=await session.client.from("review_entries").update({status:"private",consent_confirmed:false}).eq("id",id).select("id").single();
  if(hideError)bounce(path,"공개 중단에 실패했습니다.");
  const {data:files,error:listError}=await session.client.storage.from("review-media").list(id,{limit:100});
  if(listError)bounce(path,"파일 조회에 실패했습니다. 자료는 비공개입니다.");
  const paths=(files??[]).filter(f=>/^[a-f0-9-]{36}\.webp$/i.test(f.name)).map(f=>id+"/"+f.name);
  if(paths.length){const {error}=await session.client.storage.from("review-media").remove(paths);if(error)bounce(path,"파일 회수 실패. 자료는 비공개입니다.");}
  const {error}=await session.client.from("review_entries").delete().eq("id",id).select("id").single();
  bounce(error?path:"/admin/reviews",error?"자료 삭제 실패. 자료는 비공개입니다.":"자료 및 사진을 삭제했습니다.");
}
