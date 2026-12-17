import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/**
 * shadcn/ui Button을 사이트 토큰으로 바꾼 것 (shadcn 전용 변수 --primary, --ring 등은 쓰지 않음)
 * - 모양: pill(rounded-full). NavRow·MoreButton과 같은 언어
 * - 기본 높이 48px = Input과 같음. sm(36px)은 터치 영역 44px 미만이라 데스크톱 밀집 영역에만
 * - 페이지 이동은 <button>이 아니라 asChild + <Link>로
 */
const buttonVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full whitespace-nowrap text-label',
    'transition-[background-color,border-color,color,transform] duration-200 ease-out-soft active:scale-[0.98]',
    'disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        /** 기본 행동 */
        primary: 'bg-ink text-white hover:bg-brand',
        /** 화면에서 가장 강조할 행동 1개 */
        brand: 'bg-brand text-white hover:bg-brand-strong',
        /** 보조 행동 */
        outline: 'border border-line bg-surface text-ink hover:border-ink',
        /** 어두운 배경(ink 타일) 위 보조 행동 */
        inverse: 'border border-white/20 text-white/80 hover:border-white hover:text-white',
        /** 툴바·목록 안의 가벼운 행동 */
        ghost: 'text-ink-sub hover:bg-surface-sub hover:text-ink',
        /** 삭제 등 되돌리기 어려운 행동 */
        danger: 'bg-danger text-white hover:bg-danger/85',
        /** 문장 속 링크처럼 */
        link: 'h-auto! px-0! text-ink underline underline-offset-4 hover:text-brand',
      },
      size: {
        sm: 'h-9 px-4',
        md: 'h-12 px-6',
        lg: 'h-14 px-8 text-body-1 font-semibold',
        icon: 'size-12',
        'icon-sm': 'size-9',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

function Button({
  className,
  variant = 'primary',
  size = 'md',
  asChild = false,
  type,
  ...props
}: ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'button'
  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      // 폼 안에서 의도치 않은 submit 방지: 기본 type="button"
      type={asChild ? type : (type ?? 'button')}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button }
