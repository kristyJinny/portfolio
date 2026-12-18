# Portfolio

Frontend Developer 포트폴리오 사이트입니다.
디자인 가이드(토큰)를 먼저 정하고, 그 기준으로 화면을 만들었습니다.

**Stack** — React 19 · TypeScript · Vite · React Router · Tailwind CSS v4 · shadcn/ui

## 실행

```bash
npm install
npm run dev      # http://localhost:5173/portfolio/
npm run build
npm run lint
```

## 구조

```
src/
  data/        프로젝트·경력 데이터
  design/      디자인 가이드 페이지용 토큰 목록
  components/  레이아웃, 프로젝트 카드, 공통 UI
  hooks/       스크롤·메뉴·클립보드 훅
  lib/         유틸 함수
  pages/       Home, Project(/work/:slug), Guide(/guide), NotFound
  index.css    디자인 토큰 (@theme): 색상·타이포·라운드
```

## 디자인 가이드

사이트의 `/guide` 페이지에서 토큰과 컴포넌트를 볼 수 있습니다.

- 색상·타이포·라운드를 Tailwind v4 `@theme` 토큰으로 정의하고, 화면에서는 토큰만 사용
- 모바일 퍼스트 반응형 (360px~, `sm` 640 / `md` 768 / `lg` 1024 / `xl` 1280)
- `clamp()` 기반 유동 타이포 스케일, rem 단위, 본문·입력 16px
- 앱 웹뷰 대응: `viewport-fit=cover` + safe-area, `text-size-adjust: 100%`, `100dvh`

## 배포

`main` 브랜치에 push하면 GitHub Actions가 GitHub Pages로 배포합니다.
