export const reviewGroups = [
  {slug:"book-writing", title:"책쓰기 클래스 후기", programs:[["regular","책쓰기 정규과정"],["free-class","책쓰기 무료 특강"],["coauthor","공저 프로젝트"]]},
  {slug:"writing", title:"글쓰기 프로그램 후기", programs:[["one-sentence","1일 1문장"],["21-day","쓰다 보면 작가"],["challenge","글쓰기 챌린지"],["ebook","전자책 출간 과정"],["brunch","브런치 작가 도전"]]},
  {slug:"bookclub", title:"독서 클래스 후기", programs:[["online","글플러스 온라인 독서수업"],["family","엄마와 아이 독서 클래스"],["adult","생각글방 북클럽"]]},
  {slug:"growth", title:"성장 클래스 후기", programs:[["self-development","자기계발 강의"],["ai","AI 활용 클래스"]]},
  {slug:"reading", title:"독서논술 후기", programs:[["elementary","초등 독서논술"],["middle","중등 독서논술"],["special","방학 특강"]]},
  {slug:"published", title:"출간 후기 및 인터뷰", programs:[["launch","출간기념회"],["interview","수강생 작가 인터뷰"]]},
] as const;

export type ReviewGroup = (typeof reviewGroups)[number];
