import type { ReactNode } from 'react'

/** 가이드 페이지 한 항목: 왼쪽 제목·설명 / 오른쪽 예시 (md 이상 12열 3:9) */
export function GuideBlock({ title, desc, children }: { title: string; desc?: string; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-8 md:grid md:grid-cols-12 md:gap-8">
      <div className="md:col-span-3">
        <h2 className="text-title-2">{title}</h2>
        {desc && <p className="mt-2 text-body-2 text-ink-sub">{desc}</p>}
      </div>
      <div className="mt-6 md:col-span-9 md:mt-0">{children}</div>
    </section>
  )
}
