# 생각글방 홈페이지 복원 지점

## Checkpoint 01 · 메인 및 생각글방 메뉴 중간 완성본

- 저장 날짜: 2026-12-12 (한국 시간)
- 복원 지점: `checkpoint-01-about`
- GitHub: `dreamstarwriter/thinkgeulbang` · `main`
- 체크포인트 커밋: `3d1e1d521ea6ce5ff10d805ff7b973ac33f8ff41` ([GitHub 커밋](https://github.com/dreamstarwriter/thinkgeulbang/commit/3d1e1d521ea6ce5ff10d805ff7b973ac33f8ff41))
- Netlify 자동 배포: **Published** · [운영 주소](https://thinkgeulbang.netlify.app/) · [체크포인트 운영 배포](https://app.netlify.com/projects/thinkgeulbang/deploys/6b1d13c8e28f60bd1ec92e99)
- Vercel 자동 배포: **Ready** · [운영 주소](https://thinkgeulbang.vercel.app/) · [체크포인트 운영 배포](https://vercel.com/thinkgeulbang/thinkgeulbang/BuT5rUcgoXvRSSuUHjCGcf2NRsMn)
- 두 프로젝트는 GitHub의 같은 `main` 커밋을 자동 배포했습니다. 두 공개 주소의 홈과 생각글방 메뉴 내 네 상세 페이지가 모두 정상 응답했습니다. 이 기록을 추가한 후속 문서 커밋은 홈페이지 소스와 체크포인트 태그를 바꾸지 않습니다.

### 완성한 범위

- `/` 메인 홈페이지
- `/about` 생각글방 소개
- `/about/author` 이현경 작가 소개
- `/about/books` 출간 도서
- `/about/lecture` 강의 및 활동

### 남은 작업

- 후속 메뉴의 상세 콘텐츠 제작과 운영에 필요한 신청·상담·무료 자료의 실제 주소 등록
- 《엄마표 문해력 수업》의 구매 링크 확인 후 등록
- 수강생 출간 사례, 후기, 블로그 게시물, FAQ 답변 등 확인된 운영 자료 등록

### 이 버전으로 돌아오는 방법

현재 수정 중인 파일을 먼저 저장 또는 커밋합니다. 기존 main을 유지하면서 이 복원 지점의 소스를 열어 보려면 PowerShell에서 다음 명령을 실행합니다.

```powershell
git fetch origin --tags
git switch -c restore-checkpoint-01-about checkpoint-01-about
```

이 명령은 확인용 로컬 브랜치를 만듭니다. 원래 작업으로 돌아가려면 `git switch main`을 실행합니다. 운영 코드 전체를 되돌릴 때에는 main에 복원 커밋을 추가해 이력을 유지합니다.

운영 사이트만 되돌릴 때는 각 프로젝트의 위 체크포인트 배포를 선택합니다.

- Netlify: 체크포인트 배포 상세에서 **Publish deploy**를 선택합니다. [Netlify 복원 안내](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#rollbacks)
- Vercel: 기존 프로젝트의 Deployments에서 체크포인트 운영 배포를 선택하고 **Instant Rollback**을 사용합니다. [Vercel 복원 안내](https://vercel.com/docs/instant-rollback)
