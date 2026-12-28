export type FamilyBook = {
  year: number;
  cohort: number;
  month: number;
  title: string;
  author: string;
  coverUrl: string;
  publisher?: string;
  editionNote?: string;
};

const cover = (id: number) => `https://image.yes24.com/goods/${id}/xl`;

// Reading dates and group membership follow the operator's records, not publication dates.
// Where an edition was not specified, a representative Korean edition is used.
export const familyMotherBooks: readonly FamilyBook[] = [
  { year: 2026, cohort: 50, month: 7, title: "로빈슨 크루소", author: "대니얼 디포", publisher: "미래엔아이세움", coverUrl: cover(87531434) },
  { year: 2026, cohort: 50, month: 8, title: "어린 임금 단종 이야기", author: "고지은", publisher: "지혜의숲", coverUrl: cover(189045453) },
  { year: 2026, cohort: 50, month: 9, title: "마틸다", author: "로알드 달", publisher: "시공주니어", coverUrl: "https://img.wendybook.com/image_main/img193/193477_l.jpg" },
  { year: 2026, cohort: 50, month: 10, title: "시튼 동물기 늑대왕 로보", author: "어니스트 톰슨 시튼", publisher: "은하수미디어", coverUrl: cover(191698159) },
  { year: 2026, cohort: 50, month: 11, title: "빨간 머리 앤", author: "캐슬린 올름스테드", publisher: "연초록", coverUrl: cover(117483741) },
  { year: 2026, cohort: 50, month: 12, title: "오세암", author: "정채봉", publisher: "샘터", coverUrl: cover(1994983) },
  { year: 2026, cohort: 49, month: 1, title: "찰리와 초콜릿 공장", author: "로알드 달", publisher: "시공주니어", coverUrl: cover(69294378) },
  { year: 2026, cohort: 49, month: 2, title: "멋진 여우씨", author: "로알드 달", publisher: "논장", coverUrl: cover(37100329) },
  { year: 2026, cohort: 49, month: 3, title: "15소년 표류기", author: "쥘 베른", publisher: "미래엔아이세움", coverUrl: cover(87531444) },
  { year: 2026, cohort: 49, month: 4, title: "플랜더스의 개", author: "위다", publisher: "미래엔아이세움", coverUrl: cover(87531426), editionNote: "동일 출판사 개정판 표지" },
  { year: 2026, cohort: 49, month: 5, title: "탈무드", author: "아이세움 편집부", publisher: "미래엔아이세움", coverUrl: "https://contents.kyobobook.co.kr/sih/filters:format(webp)/fit-in/800x1146/pdt/9788937849701.jpg" },
  { year: 2026, cohort: 49, month: 6, title: "삐삐 롱 스타킹", author: "아스트리드 린드그렌", publisher: "시공주니어", coverUrl: cover(155110444) },

  { year: 2025, cohort: 48, month: 7, title: "박성우 시인의 이상한 낱말 사전", author: "박성우", coverUrl: cover(110879464) },
  { year: 2025, cohort: 48, month: 8, title: "어린왕자", author: "앙투안 드 생텍쥐페리", coverUrl: cover(133506) },
  { year: 2025, cohort: 48, month: 9, title: "샬롯의 거미줄", author: "엘윈 브룩스 화이트", coverUrl: cover(176008) },
  { year: 2025, cohort: 48, month: 10, title: "아름다운 가치사전", author: "채인선", coverUrl: cover(1520659) },
  { year: 2025, cohort: 48, month: 11, title: "어린이 월든", author: "헨리 데이비드 소로", coverUrl: cover(90038999), editionNote: "어린이용 그림책 대표 표지" },
  { year: 2025, cohort: 48, month: 12, title: "12살에 부자가 된 키라", author: "보도 섀퍼", coverUrl: cover(14972137) },
  { year: 2025, cohort: 47, month: 5, title: "내 언어의 한계는 내 세계의 한계이다", author: "김종원", coverUrl: cover(126670771) },
  { year: 2025, cohort: 47, month: 6, title: "노인과 바다", author: "어니스트 헤밍웨이", coverUrl: cover(6157159) },
  { year: 2025, cohort: 46, month: 3, title: "이기적 유전자", author: "리처드 도킨스", coverUrl: cover(65067259) },
  { year: 2025, cohort: 46, month: 4, title: "변신 시골의사", author: "프란츠 카프카", coverUrl: cover(17359) },
  { year: 2025, cohort: 45, month: 1, title: "월든", author: "헨리 데이비드 소로", coverUrl: cover(5531156) },
  { year: 2025, cohort: 45, month: 2, title: "이기적 유전자", author: "리처드 도킨스", coverUrl: cover(65067259) },

  { year: 2024, cohort: 44, month: 11, title: "작별하지 않는다", author: "한강", coverUrl: cover(103495056) },
  { year: 2024, cohort: 44, month: 11, title: "소년이 온다", author: "한강", coverUrl: cover(13137546) },
  { year: 2024, cohort: 44, month: 12, title: "채식주의자", author: "한강", coverUrl: cover(108422348) },
  { year: 2024, cohort: 43, month: 9, title: "마흔에 읽는 쇼펜하우어", author: "강용수", coverUrl: cover(122120495) },
  { year: 2024, cohort: 43, month: 10, title: "오십이 된 너에게", author: "박혜란", coverUrl: cover(128940686) },
  { year: 2024, cohort: 42, month: 7, title: "자기만의 방", author: "버지니아 울프", coverUrl: cover(33631480) },
  { year: 2024, cohort: 42, month: 8, title: "나는 읽고 쓰고 버린다", author: "손웅정", coverUrl: cover(126010792) },
  { year: 2024, cohort: 41, month: 5, title: "해방의 밤", author: "은유", coverUrl: cover(124536139) },
  { year: 2024, cohort: 41, month: 6, title: "싯다르타", author: "헤르만 헤세", coverUrl: cover(257435) },
  { year: 2024, cohort: 40, month: 3, title: "이토록 공부가 재미있어지는 순간", author: "박성혁", coverUrl: cover(16384156) },
  { year: 2024, cohort: 40, month: 4, title: "데미안", author: "헤르만 헤세", coverUrl: cover(176787) },
  { year: 2024, cohort: 39, month: 2, title: "죽음의 수용소에서", author: "빅터 프랭클", coverUrl: cover(57619338) },
  { year: 2024, cohort: 38, month: 1, title: "퓨처 셀프", author: "벤저민 하디", coverUrl: cover(122090360) },

  { year: 2023, cohort: 37, month: 12, title: "미움받을 용기", author: "기시미 이치로 · 고가 후미타케", coverUrl: cover(116599423) },
  { year: 2023, cohort: 36, month: 11, title: "나의 꿈 부자 할머니", author: "박지수", coverUrl: cover(121508978) },
  { year: 2023, cohort: 35, month: 10, title: "몰입", author: "황농문", coverUrl: cover(2783642) },
  { year: 2023, cohort: 34, month: 9, title: "비상식적 성공 법칙", author: "간다 마사노리", coverUrl: cover(110103849) },
  { year: 2023, cohort: 33, month: 8, title: "항상 100점 받는 아이의 독서법", author: "이현경", coverUrl: "/images/about/book-reading-method.jpg" },
  { year: 2023, cohort: 32, month: 7, title: "달러구트 꿈 백화점", author: "이미예", coverUrl: cover(91065309) },
  { year: 2023, cohort: 31, month: 6, title: "은유의 글쓰기 상담소", author: "은유", coverUrl: cover(116789562) },
  { year: 2023, cohort: 30, month: 5, title: "어린이라는 세계", author: "김소영", coverUrl: cover(94978691) },
  { year: 2023, cohort: 29, month: 4, title: "위대한 대화", author: "김지수", coverUrl: cover(117390060) },
  { year: 2023, cohort: 28, month: 3, title: "쓰면서 자라는 아이들", author: "한미화", coverUrl: cover(107651480) },
];

// Add children's selections here after the operator supplies the separate list.
export const familyChildBooks: readonly FamilyBook[] = [];
