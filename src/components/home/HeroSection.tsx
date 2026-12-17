import { Logo } from '@/components/brand/Logo'
import { DecoDot } from '@/components/ui/DecoDot'
import { NavRow } from '@/components/ui/NavRow'
import { NAV_ITEMS, SECTION, SITE_NAME } from '@/site'

interface Props {
  roles: string[]
  /** 내비 행 오른쪽 작은 글씨 (메뉴 id → 문구) */
  hints?: Partial<Record<string, string>>
}

// Contact는 바로 아래 footer에 있으므로 히어로 내비에서는 뺀다
const heroNav = NAV_ITEMS.filter((n) => n.id !== SECTION.contact)

/** 모바일: 2열 타일 + 아래 내비 / lg: 타일 2개 + 오른쪽 내비 */
export function HeroSection({ roles, hints = {} }: Props) {
  return (
    <section className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-12 lg:items-stretch">
      <div className="grid aspect-square place-items-center rounded-tile border border-line bg-surface lg:col-span-3 lg:aspect-auto">
        <Logo className="size-16 md:size-24" title={`${SITE_NAME} 로고`} />
      </div>

      <div className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-tile bg-ink p-5 text-white md:p-7 lg:col-span-4">
        <p className="text-caption text-white/50">Role</p>
        <ul className="text-body-2 md:text-title-3">
          {roles.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <DecoDot className="-top-6 -right-6 size-20 md:size-28" />
      </div>

      <nav aria-label="바로가기" className="col-span-2 flex flex-col justify-center gap-3 pt-3 md:gap-4 lg:col-span-5 lg:pt-0 lg:pl-6">
        {heroNav.map((item) => (
          <NavRow key={item.id} to={item.to} label={item.label} hint={hints[item.id]} />
        ))}
      </nav>
    </section>
  )
}
