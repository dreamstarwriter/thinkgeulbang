# 생각글방 글쓰기연구소 홈페이지

첨부 목업을 기준으로 구현한 1차 검토용 프로젝트입니다. Next.js App Router, TypeScript, Tailwind CSS, Lucide를 사용합니다.

## 시작하기

Node.js 20.9 이상과 pnpm이 필요합니다. 이 디렉터리에서 실행합니다.

    pnpm install --frozen-lockfile
    pnpm dev

브라우저에서 http://localhost:3000/ 을 엽니다. 전체 메뉴는 /site-map 에서 확인할 수 있습니다.

    pnpm typecheck
    pnpm build
    pnpm start

## 구성과 작업 순서

- app/에는 홈, 공통 레이아웃, 사이트맵·robots, 정의된 경로의 검토용 페이지가 있습니다.
- components/에는 반응형 메뉴, 푸터, 도서 캐러셀이 있습니다.
- content/에는 사이트 정보, 프로그램, 신청 경로, 공개 URL과 메뉴 구조가 있습니다.
- public/images/에는 첨부 이미지에서 분리한 검토용 사진과 로고가 있습니다.
- 홈 디자인 확인 후 과정 상세 템플릿을 확장하고, 이어서 독서논술·블로그·후기·무료 자료·신청 콘텐츠를 채웁니다. 블로그 Markdown과 후기 상세 URL은 게시할 콘텐츠가 준비될 때 활성화합니다.

## Vercel 배포 준비

Vercel의 프로젝트 루트로 이 폴더를 지정하고 Next.js 프리셋을 선택합니다. 실제 도메인이 확정된 후 SITE_URL 환경변수에 https:// 로 시작하는 기본 주소를 넣습니다. 이 값으로 canonical URL, Open Graph 절대 경로, sitemap.xml이 구성됩니다. 검토용 하위 페이지는 metadata의 noindex로 설정하고 XML 사이트맵에서 제외했습니다.

현재 외부 공개 배포는 진행하지 않았습니다. 신청 및 문의는 실제 채널이 등록되면 연결되며, 프로젝트 자체에는 개인정보 입력·저장 기능이 없습니다. 게시 전 대표 정보, 공식 연락 채널, 프로그램별 일정과 교육비, 이용 조건과 개인정보 안내를 확인합니다.
