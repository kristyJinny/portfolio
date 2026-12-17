import { cn } from '@/lib/utils'

const tones = { brand: 'bg-brand', ink: 'bg-ink' } as const

/**
 * 타일 모서리에 걸치는 장식 원 (사이트 공통 시각 언어)
 * 부모에 relative + overflow-hidden, 위치·크기는 className으로
 */
export function DecoDot({ tone = 'brand', className }: { tone?: keyof typeof tones; className?: string }) {
  return <span aria-hidden className={cn('pointer-events-none absolute rounded-full', tones[tone], className)} />
}
