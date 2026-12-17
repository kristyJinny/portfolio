import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { ArrowIcon } from './ArrowIcon'

/**
 * pill 오른쪽 끝의 원형 화살표. NavRow·MoreButton·폼 제출 버튼이 같이 쓴다
 * - 색·회전(hover 시 -rotate-45 등)은 부모 group에 맞춰 className으로
 */
const arrowBadgeVariants = cva(
  'grid shrink-0 place-items-center rounded-full transition duration-300 ease-out-soft',
  {
    variants: {
      size: {
        md: 'size-10 [&>svg]:size-4',
        lg: 'size-11 [&>svg]:size-5',
      },
    },
    defaultVariants: { size: 'md' },
  },
)

export function ArrowBadge({ size, className }: VariantProps<typeof arrowBadgeVariants> & { className?: string }) {
  return (
    <span aria-hidden className={cn(arrowBadgeVariants({ size }), className)}>
      <ArrowIcon />
    </span>
  )
}
