import data from '@data'
import { Link, useParams } from 'react-router'
import { ProjectMeta } from '@/components/project/ProjectMeta'
import { Thumbnail } from '@/components/project/Thumbnail'
import { ArrowIcon } from '@/components/ui/ArrowIcon'
import { BulletList } from '@/components/ui/BulletList'
import { TagList } from '@/components/ui/Tag'
import { showMemo } from '@/edition'
import { assetUrl } from '@/lib/asset'
import { SECTION, SITE_NAME } from '@/site'
import { NotFoundPage } from './NotFoundPage'

export function ProjectPage() {
  const { slug } = useParams()
  const project = data.projects.find((p) => p.slug === slug)
  if (!project) return <NotFoundPage />

  return (
    <article className="mx-auto max-w-3xl">
      <title>{`${project.name} · ${SITE_NAME}`}</title>
      <Link
        to={{ pathname: '/', hash: `#${SECTION.projects}` }}
        className="inline-flex items-center gap-1.5 text-label text-ink-sub hover:text-ink"
      >
        <ArrowIcon className="size-4 rotate-180" /> 목록
      </Link>

      <div className="mt-6 overflow-hidden rounded-card">
        <Thumbnail project={project} large />
      </div>

      {project.thumb.screens && (
        <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {project.thumb.screens.map((src, i) => (
            <li key={src}>
              <img
                src={assetUrl(src)}
                alt={`${project.name} 앱 화면 ${i + 1}`}
                loading="lazy"
                className="h-auto w-full rounded-card border border-line bg-surface"
              />
            </li>
          ))}
        </ul>
      )}

      <h1 className="mt-8 text-title-1">{project.name}</h1>
      <TagList tags={project.tags} className="mt-4" />

      <ProjectMeta project={project} className="mt-8" />

      <h2 className="mt-12 text-title-2">주요 작업</h2>
      <BulletList size="body-1" className="mt-4">
        {project.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </BulletList>

      {showMemo && project.memo && (
        <aside className="mt-10 rounded-card border border-brand/40 bg-brand-soft p-5 text-body-2 whitespace-pre-line">
          <strong className="mb-1 block">📝 메모</strong>
          {project.memo}
        </aside>
      )}
    </article>
  )
}
