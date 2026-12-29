import { reviewGroups } from "@/content/review-groups";
import type { PublicReview } from "@/content/public-reviews";

export const reviewKinds = {review:"수강·학부모 후기",case:"글쓰기 성장 사례",report:"성장 리포트"} as const;
export type ReviewKind = keyof typeof reviewKinds;
export const isReviewKind = (value:string):value is ReviewKind => Object.hasOwn(reviewKinds,value);
export const validReviewId = (value:string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
export const gradeOptions = [...Array.from({length:6},(_,i)=>`초등 ${i+1}학년`),...Array.from({length:3},(_,i)=>`중등 ${i+1}학년`)];
export const allowedProgram = (category:string,program:string) => reviewGroups.some(group=>group.slug===category&&group.programs.some(([code])=>code===program));
export const programLabel = (category:string,program:string) => reviewGroups.find(g=>g.slug===category)?.programs.find(([code])=>code===program)?.[1]??"";
export const slotsFor = (kind:ReviewKind) => kind==="case"?[1,2]:kind==="report"?[1]:[1,2,3,4];
export const slotLabel = (kind:ReviewKind,slot:number) => kind==="case"?(slot===1?"지도 전":"지도 후"):kind==="report"?"리포트 이미지":`사진 ${slot}`;
export const reviewPath = (id:string) => `/admin/reviews/${id}`;
export type ManagedReview = {
  id:string; kind:ReviewKind; category:string; program:string; title:string; body:string; author_label:string; cohort:string;
  grade:string; growth_point:string; teacher_note:string; blog_url:string|null; status:"draft"|"published"|"private";
  consent_confirmed:boolean; anonymized_confirmed:boolean; featured:boolean; display_order:number;
  created_at:string; updated_at:string; published_at:string|null;
};
export type ManagedMedia = {id:string;entry_id:string;slot:number;storage_path:string;width:number;height:number;file_size:number};
export type ManagedReviewWithMedia = ManagedReview & {review_media:ManagedMedia[]};
export function httpsLink(input:string){try{const url=new URL(input);return url.protocol==="https:"&&!url.username&&!url.password?url.href:null;}catch{return null;}}
export function toPublicReview(row:ManagedReviewWithMedia):PublicReview|null{
  if(row.status!=="published"||!row.consent_confirmed||!row.anonymized_confirmed||!isReviewKind(row.kind))return null;
  if(row.kind==="review"&&!allowedProgram(row.category,row.program))return null;
  const files=(row.review_media??[]).slice().sort((a,b)=>a.slot-b.slot);
  if(row.kind==="case"&&(files.length!==2||files[0].slot!==1||files[1].slot!==2))return null;
  if(row.kind==="report"&&(files.length!==1||files[0].slot!==1))return null;
  const images=files.map(file=>({src:`/api/review-media/${file.id}`,alt:`${row.title} · ${slotLabel(row.kind,file.slot)}`,width:file.width,height:file.height}));
  const programPath=row.category==="bookclub"&&row.program==="online"?"/reading/online":row.category==="published"?"/book-writing/published":row.category==="book-writing"&&row.program==="coauthor"?"/book-writing/coauthor":`/${row.category}/${row.program}`;
  const base={id:`managed-${row.id}`,category:row.category,program:row.program,programPath,title:row.title,body:row.body,author:row.author_label,cohort:row.cohort,featured:row.featured,order:row.display_order,date:row.published_at??row.created_at};
  if(row.kind==="case")return {...base,program:"",programPath:"/reading/reviews",cohort:row.grade,body:[row.growth_point&&"성장 포인트\n"+row.growth_point,row.teacher_note&&"원장 지도 의견\n"+row.teacher_note].filter(Boolean).join("\n\n"),type:"image",images};
  if(row.kind==="report")return {...base,program:"",programPath:"/reading/reviews",cohort:row.grade,type:"image",images};
  const blogUrl=row.blog_url?httpsLink(row.blog_url):null;
  if(blogUrl)return {...base,type:"blog",blogUrl,images};
  if(images.length)return {...base,type:"image",images};
  if(row.body.trim())return {...base,type:"text"};
  return null;
}
export function combineReviews(...groups:(readonly PublicReview[])[]):PublicReview[]{
  const items=new Map<string,PublicReview>();
  for(const group of groups)for(const item of group)if(!items.has(item.id))items.set(item.id,item);
  return [...items.values()].sort((a,b)=>Number(!!b.featured)-Number(!!a.featured)||a.order-b.order||(b.date??"").localeCompare(a.date??""));
}
