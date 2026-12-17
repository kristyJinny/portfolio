import type { ComponentProps } from 'react'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import { Button } from './button'

type Props = Omit<ComponentProps<typeof Button>, 'onClick' | 'children' | 'asChild'> & {
  text: string
  label?: string
  /** 복사 후 스크린리더에 읽어 줄 문구 */
  doneMessage?: string
  /** 클립보드를 못 쓸 때 prompt 안내 문구 */
  fallbackMessage?: string
}

/** 누르면 text를 복사하고 잠시 "복사됨"으로 바뀌는 버튼 */
export function CopyButton({ text, label = '복사', doneMessage = '복사했습니다', fallbackMessage, ...buttonProps }: Props) {
  const { copied, copy } = useCopyToClipboard()
  return (
    <>
      <Button {...buttonProps} onClick={() => copy(text, fallbackMessage)}>
        {copied ? '복사됨' : label}
      </Button>
      <span className="sr-only" aria-live="polite">
        {copied ? doneMessage : ''}
      </span>
    </>
  )
}
