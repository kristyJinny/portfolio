import { DescriptionList } from '@/components/ui/DescriptionList'
import { TextLink } from '@/components/ui/TextLink'
import { companyText } from '@/edition'
import { periodText } from '@/lib/format'
import { linkStatus } from '@/lib/project'
import type { Project } from '@/types'

/** 사이트 열기 링크(또는 열 수 없는 이유) + 사이트 안 관련 페이지 */
function SiteLinks({ project }: { project: Project }) {
  const status = linkStatus(project)
  return (
    <>
      {status.url ? (
        <TextLink href={status.url} className="font-semibold">
          {status.label}
        </TextLink>
      ) : (
        <span className="text-ink-sub">{status.label}</span>
      )}
      {project.link.kind === 'live' && project.link.apps?.ios && (
        <TextLink href={project.link.apps.ios} className="ml-3">
          App Store
        </TextLink>
      )}
      {project.link.kind === 'live' && project.link.apps?.android && (
        <TextLink href={project.link.apps.android} className="ml-3">
          Google Play
        </TextLink>
      )}
      {project.internalLink && (
        <TextLink to={project.internalLink.to} tone="brand" className="ml-3">
          {project.internalLink.label}
        </TextLink>
      )}
    </>
  )
}

/** 상세 페이지의 기간·역할·소속·사이트 표 */
export function ProjectMeta({ project, className }: { project: Project; className?: string }) {
  return (
    <DescriptionList
      className={className}
      items={[
        { term: '기간', detail: periodText(project) },
        { term: '역할', detail: project.role },
        { term: '소속', detail: companyText(project) },
        { term: '사이트', detail: <SiteLinks project={project} /> },
      ]}
    />
  )
}
