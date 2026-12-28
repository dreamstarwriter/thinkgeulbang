export const classicsBookClubPath = "/bookclub/classics";

export const classicsBookClubMetadata = {
  title: "북적북적 북클럽 | 인문고전 독서모임 | 생각글방",
  description: "생각글방 북적북적 북클럽은 인문고전을 함께 읽고 생각을 나누는 독서모임입니다. 1기부터 6기까지 함께 읽은 여덟 권의 책을 만나보세요.",
};

type ClassicsBook = {
  cohort: number;
  title: string;
  author: string;
  coverUrl: string;
};

const cover = (id: number) => `https://image.yes24.com/goods/${id}/xl`;

// Reference covers from YES24. The reading dates and editions used in the sessions
// have not been provided; display only the confirmed cohort, work and author.
export const classicsBookClubArchive: readonly ClassicsBook[] = [
  { cohort: 1, title: "동물농장", author: "조지 오웰", coverUrl: cover(17352) },
  { cohort: 1, title: "인간실격", author: "다자이 오사무", coverUrl: cover(1387488) },
  { cohort: 2, title: "자기만의 방", author: "버지니아 울프", coverUrl: cover(33631480) },
  { cohort: 2, title: "위대한 개츠비", author: "스콧 피츠제럴드", coverUrl: cover(370331) },
  { cohort: 3, title: "변신", author: "프란츠 카프카", coverUrl: cover(91323284) },
  { cohort: 4, title: "노인과 바다", author: "어니스트 헤밍웨이", coverUrl: cover(123688716) },
  { cohort: 5, title: "참을 수 없는 존재의 가벼움", author: "밀란 쿤데라", coverUrl: cover(3657268) },
  { cohort: 6, title: "스토너", author: "존 윌리엄스", coverUrl: cover(15718330) },
];
