type Period = { start: string; end?: string }

/** 'YYYY-MM' 기간 → 'YYYY.MM – YYYY.MM'. end가 없으면 ongoing 문구 */
export function periodText({ period }: { period: Period }, ongoing = '진행 중'): string {
  const f = (s: string) => s.replace('-', '.')
  return `${f(period.start)} – ${period.end ? f(period.end) : ongoing}`
}
