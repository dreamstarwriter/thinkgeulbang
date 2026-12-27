export type Recruitment = "모집 예정" | "모집 중" | "모집 마감" | "상시 모집";
export type Program = {
  path: string;
  title: string;
  image: string;
  description: string;
  recruitment?: Recruitment;
  schedule?: string;
  price?: string;
  curriculum?: string[];
  applicationUrl?: string;
};
export const programs: Program[] = [
  {path:"/book-writing/regular",title:"책쓰기 정규과정",image:"regular",description:"기획부터 집필, 출간까지. 내 책을 완성하는 정규 클래스"},
  {path:"/book-writing/free-class",title:"책쓰기 무료 특강",image:"workshop",description:"책쓰기의 첫걸음. 무료로 시작해 보세요."},
  {path:"/writing/coauthor",title:"공저 프로젝트",image:"coauthor",description:"함께 쓰고, 함께 출간하는 공동 저자 프로젝트"},
  {path:"/writing/one-sentence",title:"1일 1문장",image:"sentence",description:"매일 한 문장으로 꾸준히 쓰는 글쓰기 습관"},
  {path:"/writing/challenge",title:"글쓰기 챌린지",image:"challenge",description:"주제에 맞게 쓰며 꾸준함을 키우는 실전 챌린지"},
  {path:"/writing/ebook",title:"전자책 출간 과정",image:"ebook",description:"내 경험과 지식을 전자책으로 출간하기"},
  {path:"/writing/brunch",title:"브런치 작가 도전",image:"brunch",description:"내 글을 세상과 나누는 브런치 작가 되기"},
];
export const programGroups = [
  {path:"/writing/practice",title:"글쓰기 프로그램",image:"sentence",description:"1일 1문장과 글쓰기 챌린지로 꾸준히 쓰는 습관을 만듭니다.",courses:["/writing/one-sentence","/writing/challenge"]},
  {path:"/writing/publishing",title:"전자책, 브런치",image:"ebook",description:"전자책 출간부터 브런치 작가 도전까지.",courses:["/writing/ebook","/writing/brunch"]},
];

const featuredProgramPaths = ["/book-writing/regular","/book-writing/free-class","/writing/coauthor"];
export const homePrograms = [
  ...featuredProgramPaths.map(path => programs.find(program => program.path === path)!),
  ...programGroups,
  {path:"/reading",title:"생각글방 독서논술",image:"reading",description:"책을 읽고, 질문하고, 토론하며 생각을 쓰는 초·중등 수업."},
];

export const site: {
  name: string; description: string;
  business: Partial<Record<"대표자" | "사업자등록번호" | "연락처" | "이메일" | "주소", string>>;
  socials: {label:string; url:string}[];
  contactChannels: {label:string; url:string}[];
} = {
  name:"생각글방 글쓰기연구소",
  description:"책을 읽고, 생각을 나누며, 자신의 이야기가 글이 되고 책으로 완성되는 여정을 함께합니다.",
  business:{}, socials:[], contactChannels:[{label:"네이버 톡톡",url:"https://talk.naver.com/WC3E1W"}],
};
export const books: {title:string; author?:string; cover:string; description:string}[] = [];
export type MetricKey = "students" | "books" | "graduates" | "satisfaction";
export const metrics: Partial<Record<MetricKey, string>> = {};
export const previewMetrics: Record<MetricKey, string> = {
  students:"1,000+ 명",
  books:"60+ 권",
  graduates:"100+ 명",
  satisfaction:"4.9 / 5.0",
};
export const resources: {path:string; title:string; description:string; accessUrl?:string; boardPath?:string}[] = [
  {path:"/resources/ebook-guide",boardPath:"/news/resources/ebook-guide",title:"전자책 쓰는 법 A to Z",description:"전자책을 기획하고 원고를 준비하는 과정을 살펴봅니다."},
  {path:"/resources/book-topic",boardPath:"/news/resources/book-topic",title:"내 책 주제 찾기 워크시트",description:"나의 경험에서 한 권의 책이 될 주제를 찾아봅니다."},
  {path:"/resources/community",boardPath:"/news/notices/community",title:"카톡 예비작가방",description:"책쓰기를 준비하는 사람들과 소식을 나누는 공간입니다."},
  {path:"/resources/diagnosis",title:"우리 아이 글쓰기 진단",description:"아이의 읽기와 글쓰기 습관을 살펴봅니다."},
];
