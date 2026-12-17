import { cn } from '@/lib/utils'
import { ArrowBadge } from './ArrowBadge'

interface Props {
  expanded: boolean
  /** 접혀 있을 때 더 보여 줄 개수 */
  hiddenCount: number
  controls: string
  onClick: () => void
}

/** 목록 아래 "더 보기 / 접기" pill (NavRow와 같은 원형 화살표 언어) */
export function MoreButton({ expanded, hiddenCount, controls, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      aria-controls={controls}
      className="group mx-auto flex min-h-14 w-full max-w-xs items-center justify-between gap-4 rounded-full border border-line bg-surface py-2 pr-2 pl-6 transition-colors duration-300 ease-out-soft hover:border-ink hover:bg-ink hover:text-white sm:w-auto sm:min-w-56"
    >
      <span className="flex items-baseline gap-2">
        <span className="text-label">{expanded ? '접기' : '더 보기'}</span>
        {!expanded && <span className="text-caption text-ink-mute group-hover:text-white/60">+{hiddenCount}</span>}
      </span>
      <ArrowBadge
        className={cn(
          'bg-surface-sub text-ink group-hover:bg-brand group-hover:text-white',
          expanded ? '-rotate-90' : 'rotate-90',
        )}
      />
    </button>
  )
}
