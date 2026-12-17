import { Fragment, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface DescriptionItem {
  term: string
  detail: ReactNode
}

/** 이름-값 표 (기간·역할·소속 …) */
export function DescriptionList({ items, className }: { items: DescriptionItem[]; className?: string }) {
  return (
    <dl className={cn('grid grid-cols-[4.5rem_1fr] gap-y-3 rounded-card bg-surface p-5 text-body-2 md:p-6', className)}>
      {items.map(({ term, detail }) => (
        <Fragment key={term}>
          <dt className="text-ink-mute">{term}</dt>
          <dd>{detail}</dd>
        </Fragment>
      ))}
    </dl>
  )
}
