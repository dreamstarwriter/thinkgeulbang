export const bookClubPath = "/bookclub/adult";

export const bookClubMetadata = {
  title: "생각글방 북클럽 | 월간 온라인 독서모임 | 생각글방",
  description: "한 달에 한 권, 생각글방 북클럽에서 함께 책을 읽고 이야기를 나눕니다. 이달의 선정 도서와 온라인 ZOOM 모임 일정을 확인해 보세요.",
};

type BookClubSession = {
  cohort: number;
  startsAt: string;
  title: string;
  author: string;
  coverUrl: string;
  fee: number;
  announcementUrl?: string;
  applicationUrl?: string;
  status: "open" | "planned" | "closed";
};

export const bookClubSessions: readonly BookClubSession[] = [
  {
    cohort: 34,
    startsAt: "2026-12-29T10:00:00+09:00",
    title: "불편한 편의점",
    author: "김호연",
    coverUrl: "https://image.yes24.com/goods/99308021/xl",
    fee: 10000,
    announcementUrl: "https://blog.naver.com/elbehk/224509717008",
    status: "open",
  },
  {
    cohort: 35,
    startsAt: "2027-01-26T10:00:00+09:00",
    title: "사피엔스",
    author: "유발 하라리",
    coverUrl: "https://image.yes24.com/goods/23030284/xl",
    fee: 10000,
    status: "planned",
  },
];


type ArchivedBook = Pick<BookClubSession, "cohort" | "title" | "author" | "coverUrl"> & {
  period: string;
};

const cover = (id: number) => `https://image.yes24.com/goods/${id}/xl`;

export const bookClubArchive: readonly ArchivedBook[] = [
  { cohort: 1, period: "2024년 1월", title: "퓨처셀프", author: "벤저민 하디", coverUrl: cover(122090360) },
  { cohort: 2, period: "2024년 2월", title: "죽음의 수용소에서", author: "빅터 프랭클", coverUrl: cover(57619338) },
  { cohort: 3, period: "2024년 3월", title: "이토록 공부가 재미있어지는 순간", author: "박성혁", coverUrl: cover(16384156) },
  { cohort: 4, period: "2024년 4월", title: "싸울 때마다 투명해진다", author: "은유", coverUrl: cover(34426223) },
  { cohort: 5, period: "2024년 5월", title: "웬만해선 아무렇지 않다", author: "이기호", coverUrl: cover(24529315) },
  { cohort: 6, period: "2024년 6월", title: "불안", author: "알랭 드 보통", coverUrl: cover(6111280) },
  { cohort: 7, period: "2024년 7월", title: "모순", author: "양귀자", coverUrl: cover(8759796) },
  { cohort: 8, period: "2024년 8월", title: "나는 메트로폴리탄 미술관의 경비원입니다", author: "패트릭 브링리", coverUrl: cover(123675187) },
  { cohort: 9, period: "2024년 9월", title: "국어 잘하는 아이가 이깁니다", author: "나민애", coverUrl: cover(125384743) },
  { cohort: 10, period: "2024년 10월", title: "강원국의 글쓰기", author: "강원국", coverUrl: cover(61411299) },
  { cohort: 11, period: "2024년 11월", title: "글은 어떻게 삶이 되는가", author: "김종원", coverUrl: cover(121926425) },
  { cohort: 12, period: "2024년 12월", title: "글쓰기의 최전선", author: "은유", coverUrl: cover(17619989) },
  { cohort: 13, period: "2025년 1월", title: "헨쇼 선생님께", author: "비벌리 클리어리", coverUrl: cover(1468134) },
  { cohort: 14, period: "2025년 2월", title: "모든 것은 기본에서 시작한다", author: "손웅정", coverUrl: cover(104086365) },
  { cohort: 15, period: "2025년 3월", title: "거인의 노트", author: "김익한", coverUrl: cover(117722000) },
  { cohort: 16, period: "2025년 4월", title: "유시민의 글쓰기 특강", author: "유시민", coverUrl: cover(17245030) },
  { cohort: 17, period: "2025년 5월", title: "남에게 좋은 사람보다 나에게 좋은 사람", author: "조원희", coverUrl: cover(123666231) },
  { cohort: 18, period: "2025년 6월", title: "생각의 속도가 부의 크기를 바꾼다", author: "샐리 퍼시", coverUrl: cover(138723556) },
  { cohort: 19, period: "2025년 7월", title: "청춘의 독서", author: "유시민", coverUrl: cover(43732493) },
  { cohort: 20, period: "2025년 8월", title: "나를 돌보지 않는 나에게", author: "정여울", coverUrl: cover(80490970) },
  { cohort: 21, period: "2025년 9월", title: "소년이 온다", author: "한강", coverUrl: cover(13137546) },
  { cohort: 22, period: "2025년 10월", title: "나부터 달라지는 중", author: "안지언 외", coverUrl: "/images/about/book-changing-myself.jpg" },
  { cohort: 23, period: "2025년 11월", title: "월든", author: "데이비드 소로", coverUrl: cover(5531156) },
  { cohort: 24, period: "2025년 12월", title: "뉴욕타임스 편집장의 글을 잘 쓰는 법", author: "트리시 홀", coverUrl: cover(104084181) },
  { cohort: 25, period: "2026년 1월", title: "나는 이렇게 될 것이다", author: "구본형", coverUrl: cover(10986563) },
  { cohort: 26, period: "2026년 2월", title: "보물지도", author: "모치즈키 도시타카", coverUrl: cover(115786400) },
  { cohort: 27, period: "2026년 3월", title: "어른의 행복은 조용하다", author: "태수", coverUrl: cover(136298166) },
  { cohort: 28, period: "2026년 4~5월", title: "아티스트웨이", author: "줄리아 카메론", coverUrl: cover(92560496) },
  { cohort: 29, period: "2026년 6월", title: "인생의 오후에도 축제는 벌어진다", author: "와카타케 치사코", coverUrl: cover(183678227) },
  { cohort: 30, period: "2026년 7월", title: "시대예보 : 경량문명의 탄생", author: "송길영", coverUrl: cover(152644797) },
  { cohort: 31, period: "2026년 9월", title: "세네카, 오늘을 빼앗기고 있는 당신에게", author: "하와이 대저택", coverUrl: cover(192474512) },
  { cohort: 32, period: "2026년 10월", title: "그랬다고 적었다", author: "김애란", coverUrl: cover(195042981) },
  { cohort: 33, period: "2026년 11월", title: "늙음의 레슨", author: "우치다 타츠루", coverUrl: cover(195253744) },
];
