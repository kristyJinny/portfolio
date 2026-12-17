import { useEffect } from 'react'

/** locked 동안 페이지(뒤 배경) 스크롤 잠금. 해제 시 원래 값으로 되돌린다 */
export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return
    const root = document.documentElement
    const prev = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = prev
    }
  }, [locked])
}
