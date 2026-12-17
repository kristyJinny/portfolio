import { Tag } from '@/components/ui/Tag'
import { companyText } from '@/edition'
import { periodText } from '@/lib/format'
import type { Career } from '@/types'

/** 모바일: 기간 위 / 내용 아래, md 이상: 기간 왼쪽 열 */
export function CareerRow({ career }: { career: Career }) {
  return (
    <div className="grid gap-2 border-t border-line py-6 md:grid-cols-[11rem_1fr] md:gap-8 md:py-8">
      <p className="text-caption text-ink-mute md:pt-1">{periodText(career, '현재')}</p>
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-title-3">{companyText(career)}</h3>
          {career.freelance && <Tag>프리랜서</Tag>}
        </div>
        <p className="mt-1 text-body-2 text-ink-sub">{career.role}</p>
        <p className="mt-3 text-body-2 text-ink">{career.work}</p>
      </div>
    </div>
  )
}
