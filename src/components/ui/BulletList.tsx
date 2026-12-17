import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** 주황 점 목록. children은 <li> */
export function BulletList({
  children,
  size = 'body-2',
  className,
}: {
  children: ReactNode
  size?: 'body-1' | 'body-2'
  className?: string
}) {
  return (
    <ul
      className={cn(
        'list-disc space-y-2 pl-5 text-ink-sub marker:text-brand',
        size === 'body-1' ? 'text-body-1' : 'text-body-2',
        className,
      )}
    >
      {children}
    </ul>
  )
}
