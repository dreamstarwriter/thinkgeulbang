export const challengeMetadata = {
  title: "30일 생각 일기 · 100일 글쓰기 챌린지 | 생각글방 글쓰기연구소",
  description: "하루의 생각을 기록하는 30일 생각 일기와 꾸준한 글쓰기 습관을 만드는 100일 글쓰기 챌린지. 생각글방과 함께 글쓰기의 즐거움을 발견하세요.",
};

type Challenge = {
  id: string;
  days: number;
  title: string;
  lead: string;
  description: string;
  features: string[];
  applicationUrl?: string;
};

export const challenges: Challenge[] = [
  {
    id: "thought-diary", days: 30, title: "생각 일기 쓰기", lead: "하루의 생각을 발견하고 기록하는 한 달",
    applicationUrl: "https://forms.gle/GCxGaRv7AJDdDZpq9",
    description: "하루 동안 무엇을 보고, 무엇을 느끼고, 어떤 생각을 했는지 기록합니다. 세 줄이어도 괜찮습니다. 모든 날을 채우지 않아도 괜찮습니다. 나의 일상과 생각을 돌아보는 시간을 가져 보세요.",
    features: [
      "하루 세 줄부터 시작하는 글쓰기",
      "일상, 경험, 감정, 생각을 자유롭게 기록",
      "노트, 블로그, 브런치 등 자유로운 기록 방식",
      "공개하고 싶지 않은 내용은 비공개 또는 모자이크 처리 가능",
      "완벽함보다 기록하는 과정에 집중",
    ],
  },
  {
    id: "writing-habit", days: 100, title: "100일 글쓰기 챌린지", lead: "꾸준히 쓰며 글쓰기 습관을 만드는 시간",
    applicationUrl: "https://forms.gle/qAQ5to6ALGLF66iV7",
    description: "혼자서는 지속하기 어려웠던 글쓰기에 함께 도전합니다. 매일의 글을 기록하고 서로 응원하며 글쓰기 습관을 만들어 갑니다. 100일 동안 쌓인 글은 나만의 소중한 기록이 됩니다.",
    features: [
      "100일 동안 매일 글쓰기 도전",
      "자유로운 글쓰기 주제와 형식",
      "블로그, 브런치, 개인 노트 활용",
      "온라인 글쓰기 인증 및 응원",
      "지속적인 글쓰기 습관 형성",
    ],
  },
];

export const challengeAudience = [
  "꾸준히 글을 쓰는 습관을 만들고 싶은 분",
  "일상과 생각을 기록하고 싶은 분",
  "블로그나 브런치에 꾸준히 글을 쓰고 싶은 분",
  "혼자서는 글쓰기를 지속하기 어려운 분",
  "글을 쓰며 자신을 돌아보고 싶은 분",
  "언젠가 자신의 이야기를 책으로 남기고 싶은 분",
];

export const challengeSteps = [
  {title: "기록하기", text: "하루의 일상과 생각을 자유롭게 글로 표현합니다."},
  {title: "인증하기", text: "정해진 온라인 공간에서 자신의 글쓰기 활동을 인증합니다."},
  {title: "함께 응원하기", text: "다른 참여자들과 글쓰기 경험을 나누고 서로 응원합니다."},
  {title: "도전 마무리", text: "30일 또는 100일 동안의 기록을 돌아보고 다음 글쓰기를 준비합니다."},
];

export const challengePhotos = [
  {src: "/images/writing-challenge-activity.webp", caption: "100일 글쓰기 챌린지 게시판의 참여 기록", width: 675, height: 616},
  {src: "/images/writing-challenge-award.webp", caption: "2024년 100일 글쓰기 챌린지 시상 사례", width: 513, height: 727},
];

export const challengeInformation = [
  ["교육 대상", "글쓰기에 관심 있는 누구나"],
  ["진행 기간", "30일 또는 100일"],
  ["진행 방식", "온라인 글쓰기 및 인증"],
  ["글쓰기 형식", "자유 형식"],
  ["모집 일정", "모집 공지 참고"],
  ["참가비", "모집 공지 참고"],
];

export const challengeFaq = [
  {question: "글쓰기가 처음인데 참여할 수 있나요?", answer: "네. 글쓰기 경험과 관계없이 참여할 수 있습니다. 짧은 글부터 자신의 속도에 맞춰 시작해 보세요."},
  {question: "30일 챌린지와 100일 챌린지는 무엇이 다른가요?", answer: "30일 챌린지는 일상과 생각을 기록하며 자신을 돌아보는 과정입니다. 100일 챌린지는 장기간 꾸준히 글을 쓰며 글쓰기 습관을 만드는 데 초점을 맞춥니다."},
  {question: "블로그가 없어도 참여할 수 있나요?", answer: "네. 블로그뿐 아니라 브런치, 개인 노트 등 자신에게 편한 방식으로 글을 쓸 수 있습니다."},
  {question: "매일 긴 글을 써야 하나요?", answer: "긴 글을 쓰는 것보다 꾸준히 기록하는 과정이 중요합니다. 생각 일기는 세 줄부터 시작할 수 있습니다."},
  {question: "개인적인 글도 모두 공개해야 하나요?", answer: "공개하고 싶지 않은 글은 비공개로 작성하거나 인증 시 해당 내용을 가릴 수 있습니다. 세부 인증 방법은 각 프로그램 모집 안내를 참고해 주세요."},
];
