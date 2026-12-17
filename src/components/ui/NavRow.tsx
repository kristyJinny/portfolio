import { Link, type To } from 'react-router'
import { ArrowBadge } from './ArrowBadge'

/** 메인 화면 큰 내비게이션 행 (pill + 원형 화살표) */
export function NavRow({ to, label, hint }: { to: To; label: string; hint?: string }) {
  return (
    <Link
      to={to}
      className="group flex min-h-16 items-center justify-between gap-4 rounded-full bg-surface-sub py-3 pr-3 pl-6 transition-colors duration-300 ease-out-soft hover:bg-ink hover:text-white md:min-h-20 md:pl-8"
    >
      <span className="flex items-baseline gap-3">
        <span className="text-title-2 md:text-title-1">{label}</span>
        {hint && <span className="text-caption text-ink-mute group-hover:text-white/60">{hint}</span>}
      </span>
      <ArrowBadge
        size="lg"
        className="border border-ink/15 bg-surface text-ink group-hover:-rotate-45 group-hover:border-transparent group-hover:bg-brand group-hover:text-white"
      />
    </Link>
  )
}
