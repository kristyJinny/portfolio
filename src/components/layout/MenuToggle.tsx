import { cn } from '@/lib/utils'

const bar = 'absolute left-0 h-0.5 w-5 rounded-full bg-ink'

/** 햄버거 ↔ X 버튼 (md 미만) */
export function MenuToggle({ open, controls, onClick }: { open: boolean; controls: string; onClick: () => void }) {
  return (
    <button
      type="button"
      className="-mr-2 grid size-11 place-items-center rounded-full hover:bg-surface-sub"
      aria-expanded={open}
      aria-controls={controls}
      aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
      onClick={onClick}
    >
      <span className="relative block h-3.5 w-5" aria-hidden>
        <span className={cn(bar, 'transition-all duration-300 ease-out-soft', open ? 'top-1.5 rotate-45' : 'top-0')} />
        <span className={cn(bar, 'top-1.5 transition-opacity', open && 'opacity-0')} />
        <span className={cn(bar, 'transition-all duration-300 ease-out-soft', open ? 'top-1.5 -rotate-45' : 'top-3')} />
      </span>
    </button>
  )
}
