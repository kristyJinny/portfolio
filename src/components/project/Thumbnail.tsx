import { DecoDot } from '@/components/ui/DecoDot'
import { assetUrl } from '@/lib/asset'
import { cn } from '@/lib/utils'
import type { Project, ThumbTone } from '@/types'

/** 홈 상단 타일과 같은 언어: 토큰 톤 배경 + 모서리 원 + 영문 라벨 */
const tones: Record<ThumbTone, { box: string; caption: string; dot: 'brand' | 'ink' }> = {
  ink: { box: 'bg-ink text-white', caption: 'text-white/50', dot: 'brand' },
  surface: { box: 'border border-line bg-surface text-ink', caption: 'text-ink-mute', dot: 'brand' },
  soft: { box: 'bg-brand-soft text-ink', caption: 'text-brand-strong/70', dot: 'brand' },
  brand: { box: 'bg-brand text-white', caption: 'text-white/70', dot: 'ink' },
}

export function Thumbnail({ project, large = false }: { project: Project; large?: boolean }) {
  const { tone, label, caption, image } = project.thumb

  // 상세(large)에서는 실제 화면을 크게 보여 준다
  if (image && large) {
    return (
      <img
        src={assetUrl(image)}
        alt={`${project.name} 화면`}
        className="h-auto w-full rounded-card border border-line bg-surface"
      />
    )
  }

  const t = tones[tone]
  return (
    <div
      className={cn(
        'relative flex aspect-video w-full flex-col justify-between overflow-hidden rounded-card',
        large ? 'p-6 md:p-10' : 'p-5 md:p-6',
        t.box,
      )}
      aria-hidden
    >
      <p className={cn('text-caption', t.caption)}>{caption}</p>
      <p className={cn('relative z-10', image ? 'max-w-[40%]' : 'max-w-[80%]', large ? 'text-display' : 'text-title-2')}>
        {label}
      </p>
      {/* 카드: 타일 위에 실제 화면을 창처럼 걸쳐 둔다 */}
      {image && (
        <img
          src={assetUrl(image)}
          alt=""
          className="absolute right-0 bottom-0 w-[58%] translate-x-[6%] translate-y-[22%] rounded-tl-lg border border-ink/10 shadow-xl shadow-ink/15 transition-transform duration-500 ease-out-soft group-hover:translate-y-[14%]"
        />
      )}
      <DecoDot
        tone={t.dot}
        className={cn(
          'z-0 transition-transform duration-500 ease-out-soft group-hover:scale-110',
          large ? '-top-12 -right-12 size-40 md:size-56' : '-top-8 -right-8 size-24',
        )}
      />
    </div>
  )
}
