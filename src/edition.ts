// 판본(public / submit / private)별로 달라지는 표기만 모은다

export const edition = import.meta.env.VITE_EDITION ?? 'public'

/** 판본에 따라 보여 줄 소속 표기 */
export function companyText(p: { company?: string; companyLabel?: string }): string {
  if (edition !== 'public' && p.company) return p.company
  return p.companyLabel ?? '비공개'
}

export const showMemo = edition === 'private'

/** 헤더 배지 문구. public은 배지 없음 */
export const editionLabel: string | null = edition === 'public' ? null : edition === 'submit' ? '제출용' : '개인용'
