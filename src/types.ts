/** 앱 스토어 링크 (있으면 사이트 링크 옆에 함께 보인다) */
export type AppLinks = { ios?: string; android?: string }

export type ProjectLink =
  | { kind: 'live'; url: string; apps?: AppLinks }
  /** 앱 안의 웹뷰처럼 직접 열 수 없는 화면도 apps로 앱 자체는 안내할 수 있다 */
  | { kind: 'private'; reason: 'admin' | 'internal' | 'app'; apps?: AppLinks }
  | { kind: 'closed' }
  /** 지금 보고 있는 이 사이트 */
  | { kind: 'self' }

export type ThumbTone = 'ink' | 'surface' | 'soft' | 'brand'

export interface Project {
  slug: string
  /** 사이트 이름 */
  name: string
  /** 카드에 보이는 한 줄 소개 */
  summary: string
  /** 특성 (기술, 유형) */
  tags: string[]
  /** 'YYYY-MM'. end 없으면 진행 중 */
  period: { start: string; end?: string }
  role: string
  /**
   * 썸네일. image(public/ 기준 경로)를 채우면 이미지로 바뀜
   * - tone: 사이트 토큰 톤 (ink 검정 / surface 흰색 / soft 연주황 / brand 주황)
   * - label: 타일에 크게 들어갈 짧은 영문, caption: 위쪽 작은 글씨
   * - screens: 상세 페이지에 추가로 보여 줄 화면 (예: 앱 세로 화면)
   */
  thumb: { tone: ThumbTone; label: string; caption?: string; image?: string; screens?: string[] }
  link: ProjectLink
  /** 상세 페이지 본문 항목 */
  highlights: string[]
  /** 공개용 일반 표현 (예: "패션 이커머스 기업") */
  companyLabel?: string
  /** 실제 회사명: 공개 레포 데이터에는 넣지 않는다 */
  company?: string
  /** 개인 메모: 공개 레포 데이터에는 넣지 않는다 */
  memo?: string
  /** 사이트 안의 관련 페이지 (예: 디자인 가이드) */
  internalLink?: { label: string; to: string }
}

export interface Career {
  /** 'YYYY-MM'. end 없으면 재직 중 */
  period: { start: string; end?: string }
  /** 공개용 일반 표현 */
  companyLabel: string
  /** 실제 회사명: 공개 레포 데이터에는 넣지 않는다 */
  company?: string
  role: string
  /** 주요 업무 한 줄 */
  work: string
  freelance?: boolean
}

export interface Profile {
  /** 실명: 공개 화면에는 표시하지 않는다 (로고로 대체) */
  name?: string
  title: string
  /** 메인 타일에 줄 단위로 보이는 역할 */
  roles: string[]
  intro: string
  /** 연락용 메일 (footer 메일 보내기) */
  email: string
  links: { label: string; url: string }[]
}

export interface PortfolioData {
  profile: Profile
  projects: Project[]
  careers: Career[]
}
