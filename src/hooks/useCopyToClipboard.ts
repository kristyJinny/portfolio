import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * 클립보드 복사 + "복사됨" 상태를 resetMs 뒤 되돌림
 * - 클립보드 API를 못 쓰는 환경(일부 웹뷰, http)은 prompt로 직접 복사하게 한다
 * - 언마운트 시 타이머 정리
 */
export function useCopyToClipboard(resetMs = 2000) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = useCallback(
    async (text: string, fallbackMessage = '아래 내용을 복사해 주세요') => {
      try {
        await navigator.clipboard.writeText(text)
      } catch {
        window.prompt(fallbackMessage, text)
        return false
      }
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), resetMs)
      return true
    },
    [resetMs],
  )

  return { copied, copy }
}
