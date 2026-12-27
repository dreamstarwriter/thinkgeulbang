export const boardInfo = {
  notices: {title:"공지사항", description:"생각글방의 모집, 개강, 특강 및 운영 안내입니다.", categories:["생각글방 글쓰기연구소","생각글방 독서논술"]},
  resources: {title:"무료 자료실", description:"독서, 글쓰기, 책쓰기와 자기계발에 활용할 수 있는 교육 자료입니다.", categories:["독서·문해력","글쓰기·책쓰기","자기계발","AI 활용","기타"]},
} as const;
export type Board = keyof typeof boardInfo;
export const isBoard = (value:string):value is Board => Object.hasOwn(boardInfo,value);
export const boardPaths = Object.entries(boardInfo).map(([key,info])=>({path:`/news/${key}`,title:info.title}));
export const statusLabels = {draft:"임시 저장",published:"공개",private:"비공개"} as const;
export type PostStatus = keyof typeof statusLabels;
export type BoardPost = {id:string;board_type:Board;category:string;title:string;slug:string;summary:string;content:string;status:PostStatus;is_pinned:boolean;related_url:string|null;seo_title:string|null;seo_description:string|null;created_at:string;updated_at:string;published_at:string|null};
export type Attachment = {id:string;post_id:string;file_name:string;storage_path:string;mime_type:string;file_size:number;is_cover:boolean;created_at:string;download_requests:number};
export type Lead = {id:string;post_id:string|null;name:string;email:string;interest:string|null;marketing_consent:boolean;consent_version:string;consented_at:string;marketing_consented_at:string|null;marketing_withdrawn_at:string|null;expires_at:string;delivery_status:string};
export const pageSize=12;
export const postPath=(post:Pick<BoardPost,"board_type"|"slug">)=>`/news/${post.board_type}/${post.slug}`;
export const dateLabel=(date:string|null)=>date?new Intl.DateTimeFormat("ko-KR",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(date)):"–";
export function safeLink(value:string|null|undefined){ if(!value)return null; if(value.startsWith("/")&&!value.startsWith("//")&&!value.includes("\\"))return value;try{const url=new URL(value);return url.protocol==="https:"&&!url.username&&!url.password?url.href:null;}catch{return null;} }

export const deliveryLabels:Record<string,string>={pending:"발송 대기",sent:"발송 접수 완료",failed:"발송 실패"};
