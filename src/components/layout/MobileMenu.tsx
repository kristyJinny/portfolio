import { Link } from 'react-router'
import { ArrowIcon } from '@/components/ui/ArrowIcon'
import { NAV_ITEMS } from '@/site'

/**
 * md 미만 전체 화면 메뉴
 * header 밖에 렌더해야 한다: header의 backdrop-blur가 fixed 기준을 header로 바꾸기 때문
 */
export function MobileMenu({ id, onNavigate }: { id: string; onNavigate: () => void }) {
  return (
    <nav
      id={id}
      aria-label="주요 메뉴"
      className="safe-x fixed inset-x-0 top-[calc(3.5rem+env(safe-area-inset-top))] bottom-0 z-10 overflow-y-auto border-t border-line/60 bg-canvas pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <ul className="flex flex-col gap-2">
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <Link
              to={item.to}
              onClick={onNavigate}
              className="group flex min-h-14 items-center justify-between rounded-card px-4 text-title-2 hover:bg-surface-sub"
            >
              {item.label}
              <ArrowIcon className="size-5 text-ink-mute group-hover:text-brand" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
