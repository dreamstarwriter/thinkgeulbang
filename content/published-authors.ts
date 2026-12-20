import { catalog } from "./about-books";

const caseDetails = [
  { catalogId: "because-mother", category: "개인저서 출간 사례 - 안지언 작가", description: "엄마로 살아가는 시간의 기록" },
  { catalogId: "mother-child", category: "공저 출간 사례", description: "다섯 가족이 함께 쓴 감정의 기록" },
  { catalogId: "changing-myself", category: "공저 출간 사례", description: "변화와 성장에 관한 이야기" },
];

export const publishedAuthorBooks = caseDetails.map(detail => {
  const book = catalog.find(item => item.id === detail.catalogId);
  if (!book?.cover || !book.buyUrl) throw new Error(`Missing catalog entry or assets: ${detail.catalogId}`);
  return { ...detail, title: book.title, cover: book.cover, buyUrl: book.buyUrl };
});

export const publishingPhotos = [
  { file: "publishing-contract", caption: "공저 출판 계약 기념" },
  { file: "published-book", caption: "완성된 책과 꽃다발" },
  { file: "event-table", caption: "책과 선물을 준비한 현장" },
  { file: "celebration-cake", caption: "출간 축하 케이크" },
];
