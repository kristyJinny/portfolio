import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'
import { fieldVariants, type FieldVariantProps } from './field-variants'

/**
 * shadcn/ui Input을 사이트 토큰으로 바꾼 것 (shadcn 전용 변수 --input, --ring 등은 쓰지 않음)
 * - 높이 48px: 모바일 터치 영역
 * - 공통 모양(톤·포커스·오류)은 field-variants.ts
 */
function Input({ className, type, tone, ...props }: ComponentProps<'input'> & FieldVariantProps) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        fieldVariants({ tone }),
        'h-12',
        'file:mr-3 file:h-8 file:rounded-full file:border-0 file:bg-surface-sub file:px-3 file:text-label file:text-ink',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
