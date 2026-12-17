/**
 * mailto: 주소 생성. URLSearchParams는 공백을 '+'로 바꿔 메일 앱에 그대로 보이므로
 * encodeURIComponent로 직접 인코딩한다
 */
export function mailtoHref(to: string, { subject, body }: { subject?: string; body?: string } = {}): string {
  const query = [subject && `subject=${encodeURIComponent(subject)}`, body && `body=${encodeURIComponent(body)}`]
    .filter(Boolean)
    .join('&')
  return `mailto:${to}${query ? `?${query}` : ''}`
}
