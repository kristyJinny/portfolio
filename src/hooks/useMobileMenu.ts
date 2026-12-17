import { useCallback, useEffect, useState } from 'react'
import { useBodyScrollLock } from './useBodyScrollLock'

/** md(768px) 이상이면 모바일 메뉴가 필요 없다 */
const DESKTOP_QUERY = '(min-width: 48rem)'

/** 모바일 메뉴: 열리면 뒤 스크롤 잠금, Esc·화면 확대(md 이상) 시 닫기 */
export function useMobileMenu() {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const toggle = useCallback(() => setOpen((v) => !v), [])

  useBodyScrollLock(open)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    const mq = window.matchMedia(DESKTOP_QUERY)
    const onMq = () => mq.matches && close()
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open, close])

  return { open, close, toggle }
}
