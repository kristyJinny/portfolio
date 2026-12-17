import { useId, useRef, useState, type ReactNode } from 'react'
import { MoreButton } from './MoreButton'

interface Props<T> {
  items: T[]
  /** 처음에 보여 줄 개수 */
  limit?: number
  getKey: (item: T) => string
  render: (item: T) => ReactNode
  /** <ul>에 줄 클래스 (grid 등) */
  className?: string
}

/**
 * limit개만 보여 주고 나머지는 "더 보기"로 펼친다.
 * - 펼치면 새로 나온 첫 항목으로 포커스 이동 (키보드·스크린리더 사용자가 위치를 잃지 않게)
 * - 접으면 목록 맨 위로 스크롤
 */
export function ShowMoreList<T>({ items, limit = 6, getKey, render, className = '' }: Props<T>) {
  const [expanded, setExpanded] = useState(false)
  const listId = useId()
  const listRef = useRef<HTMLUListElement>(null)
  const firstNewRef = useRef<HTMLLIElement>(null)

  const hiddenCount = items.length - limit
  const visible = expanded ? items : items.slice(0, limit)

  function toggle() {
    if (expanded) {
      setExpanded(false)
      listRef.current?.scrollIntoView({ block: 'start' })
    } else {
      setExpanded(true)
      requestAnimationFrame(() => firstNewRef.current?.focus({ preventScroll: true }))
    }
  }

  return (
    <>
      <ul id={listId} ref={listRef} className={className}>
        {visible.map((item, i) => (
          <li
            key={getKey(item)}
            ref={i === limit ? firstNewRef : undefined}
            tabIndex={i === limit ? -1 : undefined}
            className={i >= limit ? 'animate-reveal outline-none' : undefined}
          >
            {render(item)}
          </li>
        ))}
      </ul>
      {hiddenCount > 0 && (
        <div className="mt-10 md:mt-12">
          <MoreButton expanded={expanded} hiddenCount={hiddenCount} controls={listId} onClick={toggle} />
        </div>
      )}
    </>
  )
}
