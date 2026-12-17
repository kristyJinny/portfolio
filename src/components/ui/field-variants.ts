import { cva, type VariantProps } from 'class-variance-authority'

/**
 * Input·Textarea 공통 모양
 * - tone=inverse: 어두운 배경(ink 타일, Contact) 위
 * - 글자 16px(text-body-1) 고정: iOS·iPadOS 포커스 확대 방지
 * - 오류: aria-invalid="true" → 빨간 테두리. 메시지는 Field가 aria-describedby로 연결
 */
export const fieldVariants = cva(
  [
    'w-full min-w-0 rounded-card border px-4 text-body-1 transition-[border-color,box-shadow] duration-200 outline-none',
    'selection:bg-brand selection:text-white',
    'focus-visible:border-brand focus-visible:ring-4 focus-visible:ring-brand/15 focus-visible:outline-none',
    'aria-invalid:border-danger aria-invalid:focus-visible:ring-danger/15',
    'disabled:cursor-not-allowed',
  ],
  {
    variants: {
      tone: {
        default: [
          'border-line bg-surface text-ink placeholder:text-ink-mute hover:border-ink/30',
          'disabled:bg-surface-sub disabled:text-ink-mute read-only:bg-canvas',
        ],
        inverse: 'border-white/15 bg-white/5 text-white placeholder:text-white/35 hover:border-white/30',
      },
    },
    defaultVariants: { tone: 'default' },
  },
)

export type FieldVariantProps = VariantProps<typeof fieldVariants>
