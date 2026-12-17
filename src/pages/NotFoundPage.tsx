import { Link } from 'react-router'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="py-24 text-center">
      <p className="text-display text-ink-mute/40">404</p>
      <p className="mt-4 text-body-1 text-ink-sub">페이지를 찾을 수 없습니다.</p>
      <Button asChild className="mt-6">
        <Link to="/">홈으로</Link>
      </Button>
    </div>
  )
}
