export const aboutNavigation = [
  { href: "/about", label: "생각글방 소개" },
  { href: "/about/author", label: "이현경 작가 소개" },
  { href: "/about/books", label: "출간 도서" },
  { href: "/about/lecture", label: "강의 및 활동" },
];

export const educationAreas = [
  { title: "글쓰기와 책쓰기", image: "/images/regular.png", description: "일상의 기록부터 한 권의 책을 완성하기까지.", programs: "책쓰기 정규과정, 무료 특강, 공저 프로젝트, 브런치 및 전자책 글쓰기", href: "/writing" },
  { title: "독서와 문해력 교육", image: "/images/reading.png", description: "스스로 읽고 생각하고 표현하는 힘.", programs: "초·중등 독서논술, 온라인 독서논술, 문해력 교육, 학부모 교육", href: "/reading" },
  { title: "독서와 성장 커뮤니티", image: "/images/about/book-discussion.jpg", description: "함께 읽고 나누며 성장하는 일상.", programs: "생각글방 북클럽, 엄마와 아이 독서 클래스", href: "/bookclub" },
  { title: "자기계발과 코칭", image: "/images/sentence.png", description: "자신을 이해하고 삶의 방향을 설계하는 시간.", programs: "자기계발 강의, 온북코치, 드림보드" },
];

export const authorDirectorships = [
  "생각글방 글쓰기연구소 대표",
  "생각글방 독서논술 대표",
];

export const authorCareer = [
  "㈜대교·㈜재능교육 콘텐츠 서비스 기획 15년",
  "자이언트 북 컨설팅 라이팅 코치·글쓰기 코치",
];

export const qualifications = [
  { field: "글쓰기", items: ["라이팅코치", "글쓰기 지도사 2급"] },
  { field: "독서교육", items: ["독서지도사", "논술지도사", "독서 북아트 전문가", "스토리텔링을 활용한 독서 지도"] },
  { field: "코칭", items: ["KAC 인증코치", "자기 주도 학습 코칭 지도사", "학습 코칭 전문가 1급"] },
  { field: "자기계발", items: ["자기계발강사", "AI 강사"] },
];

export const lectureTopics = ["초등 독서교육 및 문해력", "학부모 교육", "작가 초청 강연", "글쓰기 및 책쓰기", "자기계발 및 코칭"];

export const lectures = [
  ["경기중앙교육도서관", "집에서 시작하는 문해력 수업"],
  ["손기정도서관", "초등 문해력 수업"],
  ["경기평생학습교육관", "새내기 학부모 아카데미"],
  ["꿈벗도서관", "학습만화, 계속 읽어도 될까?"],
  ["우리아이공부카페", "중·고등학교까지 통하는 초등 독서 로드맵"],
  ["대구달성도서관", "학습만화의 장단점"],
  ["모현도서관", "문해력 초등 독서법"],
  ["청주솔숲마을 도서관", "엄마표 문해력 수업"],
  ["벌말도서관", "엄마표 문해력 수업"],
  ["경기 시흥쏙", "나도작가 프로젝트 책쓰기"],
  ["부모교육 강의", "사교육 없이 엄마표 책 육아하는 법"],
  ["부모교육 강의", "초등 저학년, 독서 절대 놓치지 말라"],
];

const featuredLectureHosts = ["손기정도서관", "경기평생학습교육관", "모현도서관", "경기 시흥쏙"];

export const featuredLectures = lectures.filter(([host]) => featuredLectureHosts.includes(host));

export const activities = ["북적북적 북클럽 인문고전 독서모임", "생각글방 책쓰기 클래스", "엄마와 아이 독서 클래스"];

export const lecturePhotos = [
  { id: "literacy-class", caption: "손기정도서관 초등 문해력 수업" },
  { id: "library-talk", caption: "도서관주간 작가와의 만남" },
  { id: "book-signing", caption: "강의 후 도서 사인" },
  { id: "library-signing", caption: "작가 초청 강연 도서 사인" },
  { id: "book-discussion", caption: "도서관 독서교육 강연" },
  { id: "mohyeon-online", caption: "모현도서관 온라인 작가 초청 강연" },
  { id: "siheung-online", caption: "시흥쏙 나도작가 프로젝트" },
  { id: "library-online", caption: "벌말도서관 온라인 문해력 수업" },
  { id: "reading-online", caption: "온라인 초등 독서교육 강의" },
  { id: "writer-online", caption: "온라인 작가 초청 강연" },
  { id: "library-poster", caption: "도서관주간 작가와의 만남 안내" },
  { id: "library-group", caption: "솔숲마을 작은도서관 강연 기념" },
  { id: "book-autograph", caption: "강연 후 독자 도서 사인" },
  { id: "library-presentation", caption: "도서관 독서교육 강의" },
  { id: "auditorium", caption: "도서관주간 작가 초청 강의" },
  { id: "literacy-presentation", caption: "문해력 수업 주제 안내" },
  { id: "book-demonstration", caption: "그림책을 활용한 독서교육 강의" },
];
