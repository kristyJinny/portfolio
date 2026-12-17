import { editionLabel } from '@/edition'

/** 제출용·개인용 빌드에서만 보이는 배지 */
export function EditionBadge() {
  if (!editionLabel) return null
  return <span className="rounded-full bg-ink px-2.5 py-1 text-caption text-white">{editionLabel}</span>
}
