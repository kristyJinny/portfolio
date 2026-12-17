import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  /** 제목 위 작은 주황 라벨 */
  eyebrow: string
  title: ReactNode
  /** 페이지 대표 제목이면 h1 */
  as?: 'h1' | 'h2'
  size?: 'display' | 'title-1'
  /** aria-labelledby 연결용 */
  id?: string
  className?: string
}

/** eyebrow + 제목. 섹션·페이지 머리에 공통으로 쓴다 */
export function SectionHeading({ eyebrow, title, as: Heading = 'h2', size = 'title-1', id, className }: Props) {
  return (
    <div className={className}>
      <p className="text-label text-brand">{eyebrow}</p>
      <Heading id={id} className={cn('mt-2', size === 'display' ? 'text-display' : 'text-title-1')}>
        {title}
      </Heading>
    </div>
  )
}
