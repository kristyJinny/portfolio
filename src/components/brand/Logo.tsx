/** 추상 모노그램 로고. 실명 대신 사용 (favicon.svg와 같은 모양) */
export function Logo({ className = 'size-8', title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <rect width="32" height="32" rx="9" fill="var(--color-ink)" />
      <path d="M10 24V8h6.5a5.5 5.5 0 0 1 0 11H10" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinejoin="round" />
      <circle cx="22.5" cy="22.5" r="2.6" fill="var(--color-brand)" />
    </svg>
  )
}
