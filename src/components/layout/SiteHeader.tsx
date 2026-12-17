import { Link, NavLink } from 'react-router'
import { Logo } from '@/components/brand/Logo'
import { Container } from '@/components/ui/Container'
import { NAV_ITEMS, SITE_NAME } from '@/site'
import { EditionBadge } from './EditionBadge'
import { MenuToggle } from './MenuToggle'

interface Props {
  menuOpen: boolean
  menuId: string
  onMenuToggle: () => void
}

/** 상단 고정 헤더. md 이상은 가로 메뉴, 미만은 햄버거 */
export function SiteHeader({ menuOpen, menuId, onMenuToggle }: Props) {
  return (
    <header className="sticky top-0 z-10 border-b border-line/60 bg-canvas/85 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      {/* 높이 h-14(3.5rem)는 MobileMenu의 top 값과 짝 */}
      <Container className="flex h-14 items-center justify-between md:h-16">
        <Link to="/" className="flex items-center gap-2.5" aria-label={`${SITE_NAME} 홈`}>
          <Logo className="size-8" />
          <span className="hidden text-label sm:inline">{SITE_NAME}</span>
        </Link>

        <nav className="hidden md:block" aria-label="주요 메뉴">
          <ul className="flex items-center gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={item.to}
                  className="rounded-full px-3 py-2 text-label text-ink-sub transition-colors hover:bg-surface-sub hover:text-ink"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="ml-1">
              <EditionBadge />
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <EditionBadge />
          <MenuToggle open={menuOpen} controls={menuId} onClick={onMenuToggle} />
        </div>
      </Container>
    </header>
  )
}
