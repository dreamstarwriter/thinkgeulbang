# 생각글방 홈페이지 복원 지점

## Checkpoint 01 · 메인 및 생각글방 메뉴 중간 완성본

- 저장 날짜: 2026-12-12 (한국 시간)
- 복원 지점: `checkpoint-01-about`
- GitHub: `dreamstarwriter/thinkgeulbang` · `main`
- 커밋 ID: [태그가 가리키는 커밋](https://github.com/dreamstarwriter/thinkgeulbang/commit/checkpoint-01-about). 전체 SHA는 `git rev-parse "checkpoint-01-about^{commit}"`로 확인합니다. 커밋 안에 그 커밋 자체의 SHA를 적으면 SHA가 바뀌므로 태그로 참조합니다.
- 배포 주소: [Netlify 운영 홈페이지](https://thinkgeulbang.netlify.app/)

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

이 명령은 해당 소스에서 확인용 로컬 브랜치를 만듭니다. 원래 작업으로 돌아가려면 `git switch main`을 실행합니다. 공개 사이트를 되돌릴 때에는 기존 Netlify 프로젝트의 Deploys에서 이 태그의 커밋으로 만들어진 운영 배포를 선택합니다. 운영 코드까지 복원할 때에는 main에 복원 커밋을 추가해 이력을 유지합니다.
