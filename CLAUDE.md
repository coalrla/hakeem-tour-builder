# Tour Builder 화면 저장소: 수정 전 필독

이 저장소는 **공개**입니다. 이 파일을 포함해 여기 올린 내용은 누구나 볼 수 있습니다.

- 대화와 작업 보고는 한국어로 합니다.
- 화면은 이 저장소, 서버(가격 계산·저장·로그인·메일)는 비공개 저장소 `hakeem-wix-site` 에 있습니다. PC에서는 두 폴더가 나란히 있습니다.
- Tour Builder(바이어 페이지, `admin/index.html`)를 고치기 전에 `../hakeem-wix-site/docs/TOUR_BUILDER_HANDOFF.md` 를 읽습니다.
- 다른 admin 화면이나 서버를 고칠 때는 `../hakeem-wix-site/CLAUDE.md` 의 해당 항목을 읽습니다.

## 화면 파일

빌드 과정이 없습니다. HTML 파일 하나에 화면·스타일·스크립트가 함께 있고, 고친 파일이 그대로 게시됩니다.

| 파일 | 화면 |
|---|---|
| `index.html` | 바이어용 투어 빌더 |
| `admin/index.html` | 견적 요청 관리 |
| `admin/ops.html` | 투어 운영 현황 |
| `admin/rides.html` | 홈페이지 예약·요청 |
| `admin/fair.html` | 박람회 명함 |
| `admin/card.html` | 회사카드 관리 |
| `admin/hr/index.html` | 근무시수표 |
| `account/index.html` | 바이어 My account |
| `guide/index.html` | 투어 빌더 안내 |
| `home/` | 새 홈페이지 |

`vendor/` 는 외부 라이브러리이므로 직접 고치지 않습니다.
`admin/index.html` 과 `index.html` 은 매우 큽니다. 전체를 읽지 말고 검색해서 필요한 부분만 읽습니다.

## 공개 저장소에 넣지 않는 것

- 원가, 마진, 요금표, 할인 코드·할인율
- 업체·가이드 연락처, 개인 전화번호, 고객 정보
- 비밀번호, API 키, 토큰, 은행 계좌
- `window.HK_PREVIEW = true` 줄

`.github/workflows/safety-check.yml` 이 일부를 검사하지만, `main` 에 직접 올리면 올린 **뒤에** 실행됩니다. 검사 대상도 `index.html` 과 `admin/*.html` 뿐이라 `admin/hr/`, `home/`, `account/`, `guide/` 는 빠져 있습니다. 올리기 전에 직접 확인합니다.

## 함께 고쳐야 하는 코드

- **일정 엔진** (`buildItinerary`, `EXTRA_CITY`, `MAX_PAX` 등): `index.html`, `admin/index.html`, `../hakeem-wix-site/src/backend/hakeem-core.js` 세 곳.
- **견적서 PDF** (`quoteDoc`, `qdLists`, `qdOcc`, `qdHotOf`, `qdHot`, `QD_CSS`): `admin/index.html` 에서 고치고 `index.html` 에 똑같이 반영.
- 화면에서 새 값을 저장하면 서버도 그 값을 받아 보존하는지 확인합니다.

## 지킬 것

- 기존 기능이나 버튼은 먼저 물어보고 승인을 받은 뒤에만 뺍니다.
- 바이어에게 가는 화면·메일·PDF 는 영어입니다. 한국어가 섞이지 않게 합니다.
- 관광지 목록의 추가·삭제는 요청받았을 때만 합니다.
- 요청한 부분만 고치고, 파일 전체의 줄바꿈이나 들여쓰기를 바꾸지 않습니다.

## 다른 팀원의 수정 보호 (매번 지킬 것)

여러 사람이 같은 파일을 동시에 고칩니다. 지금 요청한 사람이 아닌 다른 사람의 수정은 건드리지 않습니다. 작성자가 불확실하면 다른 사람의 수정으로 봅니다. 서버 저장소를 고칠 때도 같습니다.

**수정 전**
1. `git fetch origin` 뒤 `git log HEAD..origin/main` 으로 새로 올라온 수정이 있는지 보고, 있으면 먼저 받습니다.
2. 고칠 파일의 최근 기록(`git log origin/main -- <파일>`)과 고칠 줄의 작성자(`git blame`)를 확인합니다.
3. 아직 `main` 에 합쳐지지 않은 최근 원격 브랜치나 PR 이 같은 부분을 고치고 있는지도 봅니다. 이 저장소는 squash 로 합치므로 브랜치가 앞서 있다는 것만으로 미반영이라고 보지 말고 내용을 비교합니다.
4. 다른 사람이 최근에 고친 부분을 바꿔야 하면 **고치기 전에** 누가, 언제, 무엇을 바꿨는지 알리고 물어봅니다.

**올리기 직전**
1. 다시 `git fetch origin` 을 하고, 그사이 올라온 수정이 있으면 먼저 합칩니다.
2. `git diff origin/main` 에 요청한 수정만 있는지 확인합니다. 다른 사람이 넣은 줄이 지워지거나 옛 내용으로 돌아가 있으면 올리지 않습니다.
3. 충돌이 나면 한쪽을 임의로 고르지 않습니다. 양쪽 내용을 보여 주고 물어봅니다.

**하지 않는 것**: 강제 push, 예전 파일이나 아티팩트 내용으로 파일 전체 덮어쓰기, 다른 사람의 커밋 되돌리기, 다른 사람의 브랜치 수정.

작업을 마치면 다른 사람의 새 수정이 있었는지와 그대로 유지됐는지를 함께 보고합니다.

## 작업 순서

1. 위 "수정 전" 확인을 하고 `main` 최신본을 받습니다.
2. 새 브랜치에서 고칩니다.
3. 로컬에서 화면을 열어 확인합니다. 로컬 화면도 **운영 서버**에 연결될 수 있으므로 저장·삭제·메일 발송은 시험하지 않습니다.
4. 바뀐 내용을 보여 주고 승인을 받습니다.
5. 위 "올리기 직전" 확인을 한 뒤 `main` 에 합칩니다.

`main` 에 올리면 GitHub Pages 를 통해 1~2분 뒤 https://tour-builder.hakeemtravel.com 에 반영됩니다. 서버 저장소도 `main` 에 올리면 자동 게시됩니다. 서버와 화면을 함께 바꿀 때는 어느 쪽을 먼저 올려야 안전한지 확인합니다.

이 PC에서는 `git` 명령이 PATH 에 없을 수 있습니다. 그때는 GitHub Desktop 에 포함된 git 을 씁니다: `%LOCALAPPDATA%\GitHubDesktop\app-*\resources\app\git\cmd\git.exe`
