import { catalog } from "./about-books";

export const ebookMetadata = {
  title: "AI 활용 전자책 출간 과정 | 생각글방 전자책 e-클래스",
  description: "나만의 경험과 노하우를 전자책으로 만들어 보세요. 전자책 주제 선정, AI 활용 집필, 편집, 표지 디자인, 유페이퍼 등록까지 배우는 생각글방 4주 전자책 출간 과정입니다.",
};

export const ebookClassTerms: {
  tuition: string;
  regularClassCredit: string;
  applicationUrl: string | null;
} = {
  tuition: "150,000원 (카드, 현금 가능)",
  regularClassCredit: "15만 원",
  applicationUrl: null,
};

export const ebookAudience = [
  "나만의 경험과 노하우를 책으로 만들고 싶은 분",
  "전자책을 쓰고 싶지만 시작이 어려운 분",
  "AI를 글쓰기에 활용하고 싶은 분",
  "블로그에 쌓인 글을 책으로 만들고 싶은 분",
  "나만의 전문성과 콘텐츠를 만들고 싶은 분",
  "종이책 출간에 앞서 전자책에 도전하고 싶은 분",
];

export const ebookSteps = [
  {title: "전자책 주제 찾기", text: "내 경험에서 책의 주제를 찾습니다."},
  {title: "목차 및 구성 기획", text: "템플릿으로 목차를 설계합니다."},
  {title: "AI 활용 원고 집필", text: "AI로 아이디어를 넓혀 초고를 씁니다."},
  {title: "편집·디자인·출간", text: "표지 제작과 유페이퍼 등록을 배웁니다."},
];

export const ebookAiTopics = [
  "주제 확장",
  "목차 구성",
  "문장 퇴고",
  "소개 문구 작성",
];

type EbookExample = { title: string; author: string; cover: string; buyUrl: string };
const featuredIds = ["blog-writing", "ebook-writing", "writing-workbook", "brunch-writing"];
const instructorBooks = catalog.flatMap(({id, title, cover, buyUrl}) =>
  featuredIds.includes(id) && cover && buyUrl ? [{title, author: "이현경", cover, buyUrl}] : []
);

export const ebookExampleGroups: { label: string; books: EbookExample[] }[] = [
  {label: "생각글방 대표 저서", books: instructorBooks},
  {label: "수강생 출간 사례", books: []},
];

export const ebookReviews: {title: string; quote: string; source: string}[] = [];

export const ebookFaq = [
  {question: "글쓰기가 처음이어도 참여할 수 있나요?", answer: "네. 자신의 경험과 노하우를 바탕으로 전자책 주제를 찾고 글을 구성하는 방법부터 안내합니다."},
  {question: "전자책 주제가 정해지지 않아도 괜찮을까요?", answer: "네. 자신의 경험과 관심 분야에서 전자책 주제를 발견하는 방법을 배웁니다."},
  {question: "AI를 잘 다루지 못해도 참여할 수 있나요?", answer: "AI를 활용하여 전자책을 기획하고 집필하는 방법을 안내합니다."},
  {question: "전자책 표지도 직접 만들 수 있나요?", answer: "전자책 편집 및 표지 제작 방법을 수업에서 안내합니다."},
  {question: "전자책 출간 후 판매도 가능한가요?", answer: "유페이퍼 등록 방법과 전자책 판매처를 안내합니다. 실제 판매 여부는 출간 플랫폼의 등록 조건 및 심사 기준에 따라 달라질 수 있습니다."},
];
