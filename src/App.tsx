import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { Layout } from '@/components/layout/Layout'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { ProjectPage } from '@/pages/ProjectPage'

/**
 * 디자인 가이드는 방문자 대부분이 열지 않고, 데모용 Select(Radix)·아이콘 코드가 무겁다
 * → 별도 청크로 나눠 열 때만 불러온다
 */
const GuidePage = lazy(() => import('@/pages/GuidePage').then((m) => ({ default: m.GuidePage })))

/** 청크를 받는 동안 footer가 위로 튀지 않게 자리만 잡아 둔다 */
function PageFallback() {
  return (
    <div className="min-h-[60vh]" aria-busy="true">
      <span className="sr-only">페이지를 불러오는 중입니다</span>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="work/:slug" element={<ProjectPage />} />
        <Route
          path="guide"
          element={
            <Suspense fallback={<PageFallback />}>
              <GuidePage />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
