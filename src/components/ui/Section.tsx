import { useId, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'

interface Props {
  id?: string
  eyebrow: string
  title: string
  children: ReactNode
  className?: string
}

/** 홈 화면 섹션: 머리(eyebrow + 제목) + 본문. 제목을 aria-labelledby로 연결 */
export function Section({ id, eyebrow, title, children, className }: Props) {
  const headingId = useId()
  return (
    <section id={id} aria-labelledby={headingId} className={cn('mt-20 md:mt-28', className)}>
      <SectionHeading eyebrow={eyebrow} title={title} id={headingId} />
      <div className="mt-8 md:mt-10">{children}</div>
    </section>
  )
}
