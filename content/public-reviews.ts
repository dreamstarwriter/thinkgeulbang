export type ReviewImage = {src: string; alt: string; width: number; height: number};
type ReviewMedia =
  | {type: "text"}
  | {type: "image"; images: readonly ReviewImage[]}
  | {type: "blog"; blogUrl: string; images?: readonly ReviewImage[]}
  | {type: "case"; images?: readonly ReviewImage[]; blogUrl?: string};

export type PublicReview = {
  id: string;
  category: string;
  program: string;
  programPath: string;
  title: string;
  body?: string;
  author?: string;
  cohort?: string;
  featured?: boolean;
  order: number;
  date?: string;
} & ReviewMedia;

// Only approved, public-facing excerpts and processed assets belong in this local source.
const approvedReviews = [
  {id:"one-sentence-reflection", category:"writing", program:"one-sentence", programPath:"/writing/one-sentence", type:"text", title:"나를 돌아보는 시간", body:"옛 추억과 나의 일상을 되돌아보는 시간이 되어 좋았습니다!", author:"1일 1문장 참여자", cohort:"2기", featured:true, order:10},
  {id:"one-sentence-topics", category:"writing", program:"one-sentence", programPath:"/writing/one-sentence", type:"text", title:"새로운 글감의 발견", body:"다른 분들의 글을 보며 제가 생각지 못한 글감들을 발견하는 시간이기도 했어요.", author:"1일 1문장 참여자", cohort:"1·2기", order:20},
  {id:"free-class-restart", category:"book-writing", program:"free-class", programPath:"/book-writing/free-class", type:"text", title:"글쓰기를 다시 시작하고 싶어 신청한 무료 특강", body:"학창시절부터 인터넷 소설 쓰는걸 좋아했는데 항상 완결이 제 숙제였어요.\n\n그러다보니 기초부터 차근차근 배워야하는게 아닐까 생각했고, 인터넷을 찾아보다가 이현경선생님의 블로그를 발견하여 강의까지 신청하게 됐습니다.\n\n강의를 듣고 난 후 글쓰기 시작할때 도움이 되는 부분들을 많이 배우게 됐어요.", author:"책쓰기 무료 특강 수강생 · 실제 문자 후기 발췌", featured:true, order:30},
  {id:"published-family-launch", category:"published", program:"launch", programPath:"/book-writing/published", type:"case", title:"아이와 함께한 출간기념회", body:"아이와 나란히 앉아 우리가 만든 책을 이야기하고, 정성 어린 선물과 진심 어린 축하를 나누며 느꼈던 그 깊은 교감은 평생 잊지 못할 것 같습니다.", author:"공저 프로젝트 참여자 · 출간기념회 후기 발췌", order:40},
  {id:"challenge-award", category:"writing", program:"challenge", programPath:"/writing/challenge", type:"image", title:"2024년 100일 글쓰기 챌린지 시상 사례", images:[{src:"/images/writing-challenge-award.webp",alt:"100일 글쓰기 챌린지 상장",width:513,height:727}], order:50},
] satisfies PublicReview[];

export function getLocalPublicReviews(): readonly PublicReview[] {
  return [...approvedReviews].sort((a,b) => Number(!!("featured" in b && b.featured)) - Number(!!("featured" in a && a.featured)) || a.order - b.order);
}
