// 공개용 데이터. 이 파일은 공개 레포에 올라간다.
// - company(실제 회사명), memo 필드는 넣지 않는다 (커밋 히스토리에도 남으므로)
// - 사이트 이름도 고객사가 드러나면 일반 표현으로 쓴다
// - 내용·기간의 출처는 resume-private/_base/resume.html
import type { PortfolioData } from '../types'

const data: PortfolioData = {
  profile: {
    title: 'Frontend Developer',
    roles: ['Frontend Developer', 'UI Publisher', 'Design System'],
    intro:
      '약 9년 동안 금융, 커머스, 공공 분야 웹 서비스를 구축하고 운영해 왔습니다. 사용자 서비스와 관리자 시스템을 모두 작업했고, 반복되는 화면을 공통 컴포넌트와 스타일 가이드로 정리하는 일을 꾸준히 해 왔습니다.',
    email: 'kristyjinny@gmail.com',
    links: [{ label: 'GitHub', url: 'https://github.com/kristyJinny' }],
  },
  projects: [
    {
      slug: 'portfolio-site',
      name: '포트폴리오 사이트',
      summary: '디자인 가이드(토큰)를 먼저 정하고 그 기준으로 만든 이 사이트',
      tags: ['React 19', 'Tailwind CSS v4', 'Design Token', 'Mobile-first'],
      period: { start: '2026-12' },
      role: '기획 · 디자인 · 개발',
      thumb: { tone: 'brand', label: 'Portfolio Site', caption: 'Design Token' },
      link: { kind: 'self' },
      companyLabel: '개인 프로젝트',
      internalLink: { label: '디자인 가이드 보기', to: '/guide' },
      highlights: [
        '색상·타이포·라운드를 Tailwind v4 @theme 토큰으로 정의하고, 화면에서는 의미 단위 토큰만 사용',
        '모바일 퍼스트 반응형, clamp() 기반 유동 타이포 스케일 (360px → 1280px)',
        '앱 웹뷰 대응: rem 단위, 16px 이상 입력 폰트, safe-area, text-size-adjust',
        '공개·제출·개인용 판본을 데이터 파일 교체로 빌드',
      ],
    },
    {
      slug: 'location-community-app',
      name: '위치기반 커뮤니티 앱',
      summary: '앱 · 관리자 웹 · DB 풀스택 사이드 프로젝트',
      tags: ['React Native', 'Supabase', 'Side Project'],
      period: { start: '2026-10' },
      role: '풀스택 개발 (기획자와 협업)',
      thumb: { tone: 'ink', label: 'Community App', caption: 'React Native' },
      link: { kind: 'private', reason: 'app' }, // TODO: 출시되면 live로
      companyLabel: '개인 프로젝트',
      highlights: [
        'HTML 프로토타입을 화면별 명세서로 정리해 Claude Code에 작업을 맡기고 lint·타입 검사·pgTAP 테스트로 확인',
        '카카오 OIDC(ID 토큰 + nonce), 네이버 OAuth2(PKCE) 소셜 로그인',
        '회원탈퇴·30일 재가입 제한, 관리자 권한·로그인 잠금, RLS 접근 제어',
      ],
    },
    {
      slug: 'location-community-admin',
      name: '위치기반 커뮤니티 앱 관리자 웹',
      summary: '앱과 같은 Supabase를 쓰는 운영용 관리자 웹, 실제 배포까지 1인 풀스택 개발',
      tags: ['React 19', 'TypeScript', 'Supabase', 'Cloudflare Workers', 'Back Office'],
      period: { start: '2026-10' },
      role: '1인 풀스택 개발 (설계 · 프론트 · DB · 배포)',
      thumb: { tone: 'soft', label: 'Community Admin', caption: 'Supabase', image: 'thumbs/community-admin-login.png' },
      link: { kind: 'private', reason: 'admin' }, // 배포됨, 비공개 운영 중
      companyLabel: '개인 프로젝트',
      highlights: [
        'Vite + React 19 + TypeScript SPA, 디자인 시안(HTML)을 옮겨 대시보드·회원·콘텐츠·공지/약관·이벤트·배너·관리자 메뉴 구현',
        'Supabase: 모든 데이터를 admin_* RPC(Postgres 함수)로 처리, RLS·역할별 메뉴 권한, Storage 배너 이미지, Edge Function(관리자 계정 생성·주소 좌표 변환)',
        '관리자 인증: 5회 실패 시 잠금, 30분 미사용 자동 로그아웃, 슈퍼관리자 전용 메뉴, 활동 로그',
        '대시보드 차트(일·주·월, 전기간 대비 증감)를 라이브러리 없이 SVG로 구현, 다크 모드 지원',
        '공공데이터 CSV 등록: 열 연결 → 주소로 좌표 찾기 → 미리보기 → 등록, 재업로드 시 갱신',
        'Cloudflare Workers 정적 호스팅으로 실제 배포, noindex·iframe 차단 등 보안 헤더 적용',
      ],
    },
    {
      slug: 'fashion-commerce-admin',
      name: '패션 쇼핑몰 관리자 시스템 구축',
      summary: '레거시 관리자 시스템(BO)을 디자인 스타일 가이드 기준으로 React 전환하는 구축 프로젝트',
      tags: ['React', 'TypeScript', 'Back Office', 'Legacy → React'],
      period: { start: '2026-03' },
      role: 'Frontend UI 개발',
      thumb: { tone: 'surface', label: 'Commerce Admin', caption: 'React 전환' },
      link: { kind: 'private', reason: 'admin' },
      companyLabel: '패션 이커머스 기업',
      highlights: [
        '레거시 관리자 시스템을 React/TypeScript로 전환하는 프로젝트성 구축',
        '디자인 스타일 가이드 기준으로 운영·마케팅 담당자용 Admin 화면 구현',
        '반복되는 UI 패턴을 공통 컴포넌트로 개발해 전체 화면에 적용',
        'Claude를 반복 작업 단축에서 개발 전반으로 활용 범위 확장',
      ],
    },
    {
      slug: 'fashion-commerce-operation',
      name: '패션 쇼핑몰 사이트 운영',
      summary: 'React 기반 패션 쇼핑몰 사용자 화면(FO) 웹 · 웹앱 · 모바일 웹 운영',
      tags: ['React', 'Front Office', '웹 · 웹앱 · 모바일 웹', '운영'],
      period: { start: '2026-03' },
      role: 'Frontend UI 개발 · 운영',
      thumb: {
        tone: 'soft',
        label: 'Commerce Site',
        caption: 'Web · App · Mobile',
        image: 'thumbs/lf-web.jpg',
        screens: ['thumbs/lf-app01.webp', 'thumbs/lf-app02.webp'],
      },
      link: {
        kind: 'live',
        url: 'https://www.lfmall.co.kr/',
        apps: {
          ios: 'https://apps.apple.com/kr/app/lfmall/id705758824',
          android: 'https://play.google.com/store/apps/details?id=kr.co.lgfashion.lgfashionshop.v28',
        },
      },
      companyLabel: '패션 이커머스 기업',
      highlights: [
        'React 환경에서 웹(PC) · 웹앱 · 모바일 웹 사용자 화면 개발·운영',
        '검색결과 상품추천 구좌 신설',
        '모바일 검색 필터·리뷰 탭 개선, iOS 화면 이슈 대응',
      ],
    },
    {
      slug: 'nft-platform-react',
      name: 'NFT 플랫폼 & Admin React 전환',
      summary: '정적 페이지 기반 서비스·Admin을 React SPA로 전환',
      tags: ['TypeScript', 'Next.js 13', 'Recoil', 'FO + BO'],
      period: { start: '2023-03', end: '2024-08' },
      role: '퍼블리싱 약 90% 담당',
      thumb: { tone: 'soft', label: 'NFT Platform', caption: 'React SPA', image: 'thumbs/nft-town.jpg' },
      link: { kind: 'closed' }, // TODO: 운영 중이면 live로
      companyLabel: '결제·데이터 플랫폼 기업',
      highlights: [
        '정적 페이지 기반 서비스·Admin을 React SPA로 전환, 퍼블리싱 약 90% 담당',
        'Figma 기반 스타일 가이드 정리, 공통 UI 컴포넌트화',
        'Next.js 13 라우팅, Recoil 상태 관리, Axios API 연동 참여',
      ],
    },
    {
      slug: 'cms-integrated-login',
      name: 'CMS 서비스 통합 로그인',
      summary: '서비스별 로그인 진입 경로를 단일 인증 플로우로 통합한 로그인 UI',
      tags: ['SCSS', 'EJS', '반응형', 'PL'],
      period: { start: '2024-09', end: '2025-06' },
      role: '퍼블리싱 PL',
      thumb: { tone: 'ink', label: '통합 로그인', caption: 'Auth UI', image: 'thumbs/cms-integrated-login.jpg' },
      link: { kind: 'live', url: 'https://id.hsfms.co.kr/login' },
      companyLabel: '결제·데이터 플랫폼 기업',
      highlights: [
        '서비스별 로그인 진입 경로를 분석해 단일 인증 플로우의 통합 로그인 UI 구축',
        '성공·실패·입력값 검증 등 UI 상태 정의, 반응형 구현',
        '스타일 가이드 초안, 공통 컴포넌트·클래스 네이밍 규칙 수립',
      ],
    },
    {
      slug: 'bank-app-webview',
      name: '금융 앱 웹뷰 운영',
      summary: '은행 앱 내 이벤트·프로모션 웹뷰 페이지 개발·운영',
      tags: ['Vue 3', 'Front Office', '앱 웹뷰', '웹 접근성'],
      period: { start: '2025-09', end: '2025-12' },
      role: '퍼블리셔 · 기능 개발',
      thumb: {
        tone: 'surface',
        label: 'Banking Webview',
        caption: 'Vue 3',
        image: 'thumbs/sol-main.png',
        screens: [
          'thumbs/sol-app01.webp',
          'thumbs/sol-app02.webp',
          'thumbs/sol-app03.webp',
          'thumbs/sol-app04.webp',
          'thumbs/sol-app05.webp',
        ],
      },
      link: {
        kind: 'private',
        reason: 'app',
        apps: {
          ios: 'https://apps.apple.com/kr/app/id357484932',
          android: 'https://play.google.com/store/apps/details?id=com.shinhan.sbanking',
        },
      },
      companyLabel: '시중 은행',
      highlights: [
        'Vue 3 기반 이벤트·프로모션 페이지 기능 개발, API 연동·화면 상태 관리',
        '반복 구조를 공통 UI 컴포넌트·스타일 가이드로 재정리해 유지보수 효율 개선',
        '반응형·웹 표준·웹 접근성 기준 화면 개선',
      ],
    },
    {
      slug: 'bank-back-office',
      name: '은행 내부 업무지원 시스템',
      summary: '디자인 시스템 기반 React 컴포넌트로 업무 화면 구현',
      tags: ['React', 'SCSS', 'Back Office'],
      period: { start: '2025-06', end: '2025-09' },
      role: 'Frontend 퍼블리셔',
      thumb: { tone: 'soft', label: 'Back Office', caption: 'React' },
      link: { kind: 'private', reason: 'internal' },
      companyLabel: '시중 은행',
      highlights: [
        '디자인 시스템·컴포넌트 가이드 기반으로 React 컴포넌트를 조합해 업무 화면 구현',
        '웹 접근성·크로스 브라우징 대응',
      ],
    },
  ],
  // 출처: _base/resume.html Experience. 회사명은 공개 레포에 넣지 않고 일반 표현으로
  careers: [
    {
      period: { start: '2026-03' },
      companyLabel: 'IT 서비스 기업',
      role: '퍼블리셔 / Frontend UI 개발',
      work: '패션 쇼핑몰 관리자 시스템 구축(레거시 → React 전환) · 쇼핑몰 사이트 운영(React, 웹/웹앱/모바일 웹)',
      freelance: true,
    },
    {
      period: { start: '2025-09', end: '2025-12' },
      companyLabel: 'IT 서비스 기업',
      role: '퍼블리셔',
      work: '은행 앱 웹뷰 운영',
      freelance: true,
    },
    {
      period: { start: '2025-06', end: '2025-09' },
      companyLabel: 'IT 서비스 기업',
      role: 'Frontend 퍼블리셔',
      work: '은행 내부 업무지원 시스템',
      freelance: true,
    },
    {
      period: { start: '2023-03', end: '2025-06' },
      companyLabel: '결제·데이터 플랫폼 기업',
      role: '데이터플랫폼(DP) 책임연구원',
      work: 'NFT 플랫폼 & Admin, CMS 통합 로그인, CMS 스퀘어',
    },
    {
      period: { start: '2022-04', end: '2022-10' },
      companyLabel: 'IT 서비스 기업',
      role: '퍼블리셔',
      work: '은행 기업 고객 비대면 서비스 개선, 패션 플랫폼 운영',
      freelance: true,
    },
    {
      period: { start: '2021-07', end: '2022-04' },
      companyLabel: 'IT 서비스 기업',
      role: '퍼블리셔 대리',
      work: '건설사 주거 브랜드 웹접근성, 공공기관, 통신사 프로젝트',
    },
    {
      period: { start: '2018-05', end: '2021-06' },
      companyLabel: 'IT 서비스 기업',
      role: '퍼블리셔 대리',
      work: '카드사 운영·PLCC·앱, 유통사, 증권사, 보안 기업 프로젝트',
    },
    {
      period: { start: '2016-09', end: '2018-03' },
      companyLabel: 'IT 서비스 기업',
      role: '퍼블리셔 사원',
      work: '통신사 SNS 인증회원, 저축은행, 화학 기업 등',
    },
  ],
}

export default data
