export const bookCategories = [
  { id: "personal", label: "개인 저서" },
  { id: "coauthor", label: "공저" },
  { id: "planned", label: "출간 기획" },
  { id: "ebook", label: "전자책" },
] as const;

type BookCategory = (typeof bookCategories)[number]["id"];
type CatalogBook = { id: string; title: string; categories: BookCategory[]; cover?: string; buyUrl?: string };

export const catalog: CatalogBook[] = [
  { id: "reading-method", title: "항상 100점 받는 아이의 독서법", categories: ["personal"], cover: "/images/about/book-reading-method.jpg", buyUrl: "https://product.kyobobook.co.kr/detail/S000202823529" },
  { id: "home-literacy", title: "엄마표 문해력 수업", categories: ["personal"], cover: "/images/about/book-home-literacy.jpg" },
  { id: "slow-down", title: "속도를 줄이면 비로소 보이는 것들", categories: ["coauthor"], cover: "/images/about/book-slow-down.jpg", buyUrl: "https://product.kyobobook.co.kr/detail/S000061450398" },
  { id: "sentence-to-me", title: "그 문장이 내게로 왔다", categories: ["coauthor"], cover: "/images/about/book-sentence-to-me.jpg", buyUrl: "https://product.kyobobook.co.kr/detail/S000202672609" },
  { id: "365-pages", title: "365 페이지를 쓰는 인생", categories: ["coauthor"], cover: "/images/about/book-365-pages.jpg", buyUrl: "https://product.kyobobook.co.kr/detail/S000213500809" },
  { id: "write-through-hardship", title: "나는 힘들 때마다 글을 씁니다", categories: ["coauthor"], cover: "/images/about/book-write-through-hardship.jpg", buyUrl: "https://product.kyobobook.co.kr/detail/S000214964739" },
  { id: "mother-child", title: "잔소리하는 엄마, 투덜대는 아이", categories: ["coauthor","planned"], cover: "/images/about/book-mother-child.jpg", buyUrl: "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=385435699" },
  { id: "changing-myself", title: "나부터 달라지는 중", categories: ["planned"], cover: "/images/about/book-changing-myself.jpg", buyUrl: "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=367521484" },
  { id: "because-mother", title: "엄마라는 이유만으로", categories: ["planned"], cover: "/images/about/book-because-mother.jpg", buyUrl: "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=374347100" },
  { id: "reading-technique", title: "저절로 성적이 오르는 책 읽기의 기술", categories: ["ebook"], cover: "/images/about/book-reading-technique.jpg", buyUrl: "https://kmong.com/gig/293396" },
  { id: "study-room", title: "한 권으로 끝내는 공부방 창업", categories: ["ebook"], cover: "/images/about/book-study-room.jpg", buyUrl: "https://www.yes24.com/product/goods/116918846" },
  { id: "dream-map", title: "어린이책 읽고 내 아이 꿈지도 만드는 법", categories: ["ebook"], cover: "/images/about/book-dream-map.jpg", buyUrl: "https://dreamstarsam.upaper.kr/content/1169601" },
  { id: "blog-writing", title: "블로그로 글쓰기 연습 하는 법", categories: ["ebook"], cover: "/images/about/book-blog-writing.jpg", buyUrl: "https://dreamstarsam.upaper.kr/content/1195327" },
  { id: "ebook-writing", title: "전자책으로 글쓰기 연습 하는 법", categories: ["ebook"], cover: "/images/about/book-ebook-writing.jpg", buyUrl: "https://dreamstarsam.upaper.kr/content/1208101" },
  { id: "writing-workbook", title: "초, 중등 글쓰기 워크북", categories: ["ebook"], cover: "/images/about/book-writing-workbook.jpg", buyUrl: "https://dreamstarsam.upaper.kr/content/1220415" },
  { id: "brunch-writing", title: "브런치 작가 되는 글쓰기", categories: ["ebook"], cover: "/images/about/book-brunch-writing.jpg", buyUrl: "https://dreamstarsam.upaper.kr/content/1220414" },
];
