import { useEffect } from 'react'
import { useLocation } from 'react-router'

/** 경로가 바뀌면 맨 위로, #hash가 있으면 해당 섹션으로 */
export function useScrollOnNavigate() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
    // key: 같은 #hash를 다시 눌러도 스크롤되도록
  }, [pathname, hash, key])
}
