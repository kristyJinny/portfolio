// 가이드 페이지 표시용 목록. 실제 값은 src/index.css @theme 가 기준
// typeScale.token 은 Tailwind 클래스명 그대로 (이 파일에 문자열로 있어야 CSS가 생성됨)

export const colors = [
  { name: 'brand', use: '포인트, 링크 hover, 포커스' },
  { name: 'brand-strong', use: 'brand 위 hover/pressed' },
  { name: 'brand-soft', use: '강조 배경' },
  { name: 'ink', use: '제목·본문, 진한 타일' },
  { name: 'ink-sub', use: '보조 텍스트' },
  { name: 'ink-mute', use: '캡션·비활성' },
  { name: 'canvas', use: '페이지 배경' },
  { name: 'surface', use: '카드 배경' },
  { name: 'surface-sub', use: '칩·pill 배경' },
  { name: 'line', use: '구분선·테두리' },
  { name: 'danger', use: '오류' },
] as const

export const typeScale = [
  { token: 'text-display', size: '36 → 60', use: '히어로 대제목' },
  { token: 'text-title-1', size: '26 → 36', use: '섹션·페이지 제목' },
  { token: 'text-title-2', size: '20 → 24', use: '하위 제목, 내비 행' },
  { token: 'text-title-3', size: '18', use: '카드 제목' },
  { token: 'text-body-1', size: '16', use: '본문, 입력 필드' },
  { token: 'text-body-2', size: '15', use: '카드 설명, 표' },
  { token: 'text-label', size: '14', use: '버튼, 메뉴' },
  { token: 'text-caption', size: '13', use: '날짜, 태그' },
] as const

export const breakpoints = [
  { name: '(기본)', min: '0', target: '모바일 · 앱 웹뷰 (360~)' },
  { name: 'sm', min: '640px', target: '큰 폰 가로, 작은 태블릿' },
  { name: 'md', min: '768px', target: '태블릿' },
  { name: 'lg', min: '1024px', target: '노트북' },
  { name: 'xl', min: '1280px', target: '데스크톱 (콘텐츠 최대 72rem)' },
] as const

export const radii = [
  { token: 'rounded-card', value: '1.25rem' },
  { token: 'rounded-tile', value: '1.75rem' },
  { token: 'rounded-full', value: 'pill' },
] as const
