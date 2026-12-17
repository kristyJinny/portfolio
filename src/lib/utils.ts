import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/**
 * index.css @theme 의 커스텀 글자 크기 토큰을 알려 준다.
 * 안 알려 주면 text-body-1(크기)과 text-ink(색)를 같은 그룹으로 보고 하나를 지워 버림
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['display', 'title-1', 'title-2', 'title-3', 'body-1', 'body-2', 'label', 'caption'],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
