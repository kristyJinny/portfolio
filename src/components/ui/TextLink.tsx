import { cva, type VariantProps } from 'class-variance-authority'
import type { ReactNode } from 'react'
import { Link, type To } from 'react-router'
import { cn } from '@/lib/utils'

const textLinkVariants = cva('underline underline-offset-4 transition-colors hover:text-brand', {
  variants: {
    tone: {
      /** 부모 글자색을 따른다 (어두운 배경 포함) */
      inherit: '',
      muted: 'text-ink-sub',
      brand: 'font-semibold text-brand hover:text-brand-strong',
    },
  },
  defaultVariants: { tone: 'inherit' },
})

type Props = VariantProps<typeof textLinkVariants> & { children: ReactNode; className?: string } & (
    | { href: string; to?: never }
    | { to: To; href?: never }
  )

/**
 * 문장 속 밑줄 링크
 * - to: 사이트 안 이동(react-router Link)
 * - href: http(s)면 새 창 + ↗ 표시 + 스크린리더용 "(새 창)". mailto: 등은 그대로
 */
export function TextLink({ children, className, tone, ...target }: Props) {
  const cls = cn(textLinkVariants({ tone }), className)
  if (target.to !== undefined) {
    return (
      <Link to={target.to} className={cls}>
        {children}
      </Link>
    )
  }
  const external = /^https?:\/\//.test(target.href)
  return (
    <a href={target.href} className={cls} {...(external && { target: '_blank', rel: 'noreferrer' })}>
      {children}
      {external && (
        <>
          <span aria-hidden> ↗</span>
          <span className="sr-only"> (새 창)</span>
        </>
      )}
    </a>
  )
}
