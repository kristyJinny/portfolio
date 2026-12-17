import type { Project } from '@/types'

const privateReason = {
  admin: '관리자 전용 시스템',
  internal: '사내 서비스',
  app: '앱 내부 화면',
} as const

/** 프로젝트 사이트 링크 상태 → 표시 문구 (+ 열 수 있으면 url) */
export function linkStatus(p: Project): { label: string; url?: string } {
  switch (p.link.kind) {
    case 'live':
      return { label: '사이트 보기', url: p.link.url }
    case 'private':
      return { label: `🔒 ${privateReason[p.link.reason]}` }
    case 'closed':
      return { label: '서비스 종료' }
    case 'self':
      return { label: '지금 보고 있는 사이트' }
  }
}
