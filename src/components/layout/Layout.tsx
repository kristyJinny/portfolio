import { Outlet } from 'react-router'
import { Container } from '@/components/ui/Container'
import { useMobileMenu } from '@/hooks/useMobileMenu'
import { useScrollOnNavigate } from '@/hooks/useScrollOnNavigate'
import { MobileMenu } from './MobileMenu'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

const MOBILE_MENU_ID = 'mobile-menu'

/** 모든 페이지 공통 틀: 헤더 · (모바일 메뉴) · 본문 · Contact footer */
export function Layout() {
  useScrollOnNavigate()
  const menu = useMobileMenu()

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader menuOpen={menu.open} menuId={MOBILE_MENU_ID} onMenuToggle={menu.toggle} />
      {menu.open && <MobileMenu id={MOBILE_MENU_ID} onNavigate={menu.close} />}

      <Container as="main" className="flex-1 pt-6 pb-20 md:pt-10">
        <Outlet />
      </Container>

      <SiteFooter />
    </div>
  )
}
