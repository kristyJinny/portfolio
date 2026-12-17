# Portfolio

Frontend Developer 포트폴리오

React 19 · TypeScript · Vite · React Router · Tailwind CSS v4

```bash
npm install
npm run dev      # http://localhost:5173/portfolio/
npm run build
```

## 구조

```
src/
  data/projects.ts   공개용 데이터 (회사명·메모 넣지 않음)
  types.ts           Project 타입
  edition.ts         판본별 표시 규칙 (public / submit / private)
  index.css          디자인 토큰 (@theme): 색상·타이포·라운드. 화면은 이 토큰만 사용
  design/tokens.ts   가이드 페이지 표시용 토큰 목록
  site.ts            사이트 이름 (실명 대신 로고 + SITE_NAME)
  components/        Layout, Logo, ProjectCard, Thumbnail
  components/ui/     NavRow, Tag, Section, ArrowIcon, input·button(shadcn)
  lib/utils.ts       cn() — tailwind-merge에 글자 크기 토큰 등록
  pages/             HomePage, ProjectPage(/work/:slug), GuidePage(/guide), NotFoundPage
```

## 디자인 가이드

`/guide`에서 토큰·컴포넌트를 볼 수 있습니다.

- 반응형: 모바일 퍼스트 (기본 = 360px~, `sm` 640 / `md` 768 / `lg` 1024 / `xl` 1280)
- 폰트: rem 단위, 제목은 `clamp()`로 화면 폭에 따라 커짐. 본문·입력 16px, 최소 12px
- 폼 컴포넌트: shadcn/ui를 `npx shadcn@latest add <이름>`으로 추가한 뒤 shadcn 변수(`border-input`, `ring` 등)를 사이트 토큰으로 바꿔 씁니다. `shadcn init`은 index.css를 덮어쓰므로 실행하지 않습니다. `add` 후 `cn`이라는 npm 패키지가 함께 설치되고 `import { cn } from "cn"`으로 바뀌는 경우가 있으니, 패키지를 지우고 `@/lib/utils`로 고칩니다
- 웹뷰: `viewport-fit=cover` + safe-area, `text-size-adjust: 100%`, `100dvh`

## 프로젝트 추가

`src/data/projects.ts`의 `projects` 배열에 항목을 추가합니다.

- 썸네일: `thumb.color`만 있으면 색상 그라데이션, `thumb.image`(public/ 기준 경로)를 채우면 이미지
- 링크: `live`(사이트 열림) / `private`(admin·internal·app → 🔒 표시) / `closed`(서비스 종료)

## 판본

| 판본 | 환경변수 | 소속 표시 | 메모 |
|---|---|---|---|
| public | 기본값 | `companyLabel` | 숨김 |
| submit | `VITE_EDITION=submit` | `company` | 숨김 |
| private | `VITE_EDITION=private` | `company` | 표시 |

제출용·개인용 데이터는 이 레포에 두지 않고 `PORTFOLIO_DATA=<다른 데이터 파일 경로>`로 바꿔 끼워 빌드합니다.

## 배포

`main`에 push하면 GitHub Actions가 GitHub Pages로 배포합니다 (Settings → Pages → Source: GitHub Actions).
레포 이름이 `<아이디>.github.io`이면 `BASE_PATH=/`로 빌드합니다.
