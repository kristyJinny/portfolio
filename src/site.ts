import type { To } from 'react-router'

/** 사이트 표기. 공개 화면에는 실명 대신 이 이름과 로고를 쓴다 */
export const SITE_NAME = 'Portfolio'

/** 홈 화면 섹션 id. 내비 링크와 <Section id>가 같은 값을 쓴다 */
export const SECTION = {
  about: 'about',
  projects: 'projects',
  career: 'career',
  contact: 'contact',
} as const

export interface NavItem {
  id: string
  label: string
  to: To
}

/** 헤더(데스크톱·모바일)와 홈 히어로가 함께 쓰는 메뉴 */
export const NAV_ITEMS: NavItem[] = [
  { id: SECTION.about, label: 'About', to: { pathname: '/', hash: `#${SECTION.about}` } },
  { id: SECTION.projects, label: 'Projects', to: { pathname: '/', hash: `#${SECTION.projects}` } },
  { id: SECTION.career, label: 'Career', to: { pathname: '/', hash: `#${SECTION.career}` } },
  { id: 'guide', label: 'Guide', to: '/guide' },
  // Contact는 모든 페이지 footer에 있으므로 pathname 없이 현재 페이지의 #contact로
  { id: SECTION.contact, label: 'Contact', to: { hash: `#${SECTION.contact}` } },
]
