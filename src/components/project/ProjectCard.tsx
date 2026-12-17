import { Link } from 'react-router'
import { periodText } from '@/lib/format'
import type { Project } from '@/types'
import { Thumbnail } from './Thumbnail'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link to={`/work/${project.slug}`} className="group block">
      <div className="overflow-hidden rounded-card transition duration-300 ease-out-soft group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-ink/10">
        <Thumbnail project={project} />
      </div>
      <p className="mt-4 text-caption text-ink-mute">{periodText(project)}</p>
      <h3 className="mt-1 text-title-3 group-hover:text-brand">{project.name}</h3>
      <p className="mt-1 text-body-2 text-ink-sub">{project.summary}</p>
    </Link>
  )
}
