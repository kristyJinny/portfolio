import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'
import { fieldVariants, type FieldVariantProps } from './field-variants'

/** shadcn/ui Textarea를 사이트 토큰으로 바꾼 것. 모양은 Input과 같고 세로로만 늘어난다 */
function Textarea({ className, tone, rows = 4, ...props }: ComponentProps<'textarea'> & FieldVariantProps) {
  return (
    <textarea
      data-slot="textarea"
      rows={rows}
      className={cn(fieldVariants({ tone }), 'min-h-28 resize-y py-3', className)}
      {...props}
    />
  )
}

export { Textarea }
