import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type Props = HTMLAttributes<HTMLElement> & { as?: 'div' | 'main' | 'footer' | 'section' }

/** 페이지 가로 폭(최대 72rem) + 좌우 여백(노치 safe-area 포함) */
export function Container({ as: Comp = 'div', className, ...props }: Props) {
  return <Comp className={cn('safe-x mx-auto w-full max-w-6xl md:px-8', className)} {...props} />
}
