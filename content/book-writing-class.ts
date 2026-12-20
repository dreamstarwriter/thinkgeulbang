export const curriculum = [
  { title: "내 책의 방향 찾기", description: ["내 경험에서 주제와 독자를 찾습니다.", "핵심 메시지를 정하고 목차를 만듭니다."] },
  { title: "첫 원고 쓰기", description: ["한 꼭지를 이루는 글의 구조를 배웁니다.", "배운 구조에 맞춰 첫 초고를 씁니다."] },
  { title: "글쓰기 템플릿과 메시지", description: ["템플릿을 활용해 경험을 글로 옮깁니다.", "한 편에 하나의 핵심 메시지를 담습니다."] },
  { title: "경험과 생각을 연결하는 글쓰기", description: ["사례와 정보를 자신의 생각과 연결합니다.", "문단의 흐름을 살피며 집필을 이어갑니다."] },
  { title: "스토리텔링", description: ["경험에서 이야기로 쓸 순간을 고릅니다.", "독자가 떠올릴 수 있는 장면으로 씁니다."] },
  { title: "원고 구조 점검과 집중 집필", description: ["원고에서 겹치거나 빠진 내용을 찾습니다.", "목차를 보완하고 남은 원고를 씁니다."] },
  { title: "초고 완성", description: ["부족한 꼭지를 채우고 원고를 연결합니다.", "한 권 분량의 초고 완성을 목표로 합니다."] },
  { title: "1차 퇴고와 출간 계획", description: ["초고의 전체 구조와 문장을 점검합니다.", "이후 퇴고와 출판 방향을 정합니다."] },
];

export const recommendedFor = [
  "내 이름으로 된 책을 출간하고 싶은 분",
  "경험과 전문성을 책으로 남기고 싶은 분",
  "육아와 일상의 경험을 글로 쓰고 싶은 분",
  "무엇부터 써야 할지 막막한 분",
  "혼자서는 원고 완성이 어려운 분",
  "꾸준히 글을 쓰고 싶은 분",
];

export const classApplicationLinks = {
  regular: "https://forms.gle/2i4wyE4NtYKa8wSv8",
  freeClass: "https://forms.gle/nhR1LcbBoJvCojku6",
};

export const classInformation = {
  tuition: "1,500,000원",
  schedule: ["매주 화요일 오전 10시", "매주 금요일 저녁 8시"],
  format: "ZOOM 실시간 수업 · 1:1 원고 코칭",
};

// 모집 정보가 확정되면 기수와 시작일을 등록합니다.
export const recruitment: { cohort?: string; startsOn?: string } = {};

export const membershipBenefits = [
  { title: "정규 수업 시간 선택", description: "화 10:00 · 금 20:00", detail: "ZOOM 실시간 수업" },
  { title: "책쓰기·전자책·브런치 글쓰기", description: "종이책뿐 아니라 전자책 출간과 브런치 글쓰기까지 배울 수 있습니다." },
  { title: "책쓰기 전 과정 코칭", description: "주제 선정, 목차 구성, 집필, 퇴고, 출간 기획서 작성, 투고와 출간 준비까지 함께합니다." },
  { title: "월 1회 생각글방 독서모임", description: "책을 읽고 생각을 나누며 글쓰기의 소재와 관점을 넓힙니다." },
  { title: "자이언트 문장 수업", description: "좋은 문장을 읽고 분석하며 자신의 문장을 다듬는 연습을 합니다." },
  { title: "공저 프로젝트 참여", description: "여러 사람과 함께 글을 쓰고 책을 만드는 공저 프로젝트에 참여할 수 있습니다." },
  { title: "자녀 독서논술 코칭", description: "독서 습관과 문해력·글쓰기 지도를 함께 고민합니다." },
  { title: "엄마의 경험을 책으로", description: "육아와 일의 경험을 책의 주제와 원고로 발전시킵니다." },
] as const;

export const courseFaq = [
  { question: "글쓰기가 처음이어도 참여할 수 있나요?", answer: "네. 자신의 경험에서 책의 주제를 발견하고 목차를 구성하는 과정부터 함께합니다." },
  { question: "책의 주제가 정해지지 않아도 되나요?", answer: "자신의 경험과 관심사, 전문성을 살펴보며 책의 방향과 핵심 메시지를 찾습니다." },
  { question: "8주 안에 반드시 원고를 완성해야 하나요?", answer: "8주 동안 초고 완성을 목표로 진행하지만 개인의 집필 속도에 따라 이후에도 원고를 이어서 쓸 수 있습니다." },
  { question: "5년 재수강은 어떻게 진행되나요?", answer: "최초 1회 등록 후 5년 동안 정규 책쓰기 클래스에 무료로 다시 참여할 수 있습니다." },
  { question: "출판사 투고까지 도움을 받을 수 있나요?", answer: "원고 퇴고, 출간 기획서 작성, 출판사 투고 및 출간 준비까지 코칭합니다. 출판 계약을 보장하는 것은 아닙니다." },
];
