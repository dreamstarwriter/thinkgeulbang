export const concerns = [
  "책을 쓰고 싶은데 무엇부터 시작해야 할지 모르겠어요.",
  "내 경험도 책이 될 수 있을까요?",
  "꾸준히 글을 쓰고 싶은데 혼자서는 어려워요.",
  "글을 잘 쓰고 싶지만 어떻게 연습해야 할지 모르겠어요.",
  "내 이름으로 된 책을 출간하고 싶어요.",
];

export const values = ["깊이 읽기", "깊이 생각하기", "나만의 글쓰기", "함께 성장하기"];

export const roadmap = [
  { title: "글쓰기 시작", paths: ["/writing/one-sentence", "/writing/challenge"] },
  { title: "나만의 이야기 발견", paths: ["/writing/brunch"] },
  { title: "글을 책으로 만들기", paths: ["/book-writing/coauthor", "/writing/ebook"] },
  { title: "나의 책 완성하기", paths: ["/book-writing/regular"] },
];

type FAQ = { question: string; answer?: string; href: string };
export const faq: FAQ[] = [
  { question: "글쓰기를 처음 시작해도 참여할 수 있나요?", href: "/book-writing/free-class" },
  { question: "책을 쓰고 싶은데 주제가 없어도 되나요?", href: "/news/resources/book-topic" },
  { question: "온라인 수업은 어떻게 진행되나요?", href: "/book-writing/regular" },
  { question: "수업 중 글쓰기 피드백을 받을 수 있나요?", href: "/contact" },
  { question: "수업 신청은 어떻게 하나요?", href: "/apply" },
];

export const author: { name: string; introduction: string; photo?: string; credentials: string[] } = {
  name: "이현경",
  introduction: "책을 읽고 글을 쓰는 일이 삶을 변화시키는 힘이라고 믿습니다. 자신의 이야기를 발견하고 글로 표현하며 한 권의 책으로 완성할 수 있도록 함께합니다.",
  credentials: [],
};

type HomeStory = { title: string; summary: string; slug: string; date: string; image?: string };
export const latestPosts: HomeStory[] = [];
export const featuredReviews: (HomeStory & { category: "글쓰기의 시작" | "글쓰기의 변화" | "나의 첫 출간" })[] = [];
