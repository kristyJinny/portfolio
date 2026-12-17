import data from '@data'
import { CareerRow } from '@/components/career/CareerRow'
import { HeroSection } from '@/components/home/HeroSection'
import { ProjectCard } from '@/components/project/ProjectCard'
import { Section } from '@/components/ui/Section'
import { ShowMoreList } from '@/components/ui/ShowMoreList'
import { TextLink } from '@/components/ui/TextLink'
import { SECTION } from '@/site'

export function HomePage() {
  const { profile, projects, careers } = data
  return (
    <>
      <HeroSection
        roles={profile.roles}
        hints={{ projects: `${projects.length}`, career: `${careers.length}`, guide: 'Design Token' }}
      />

      <Section id={SECTION.about} eyebrow="About" title="화면을 규칙으로 만듭니다">
        <p className="max-w-2xl text-body-1 text-ink-sub md:text-title-3 md:font-normal md:leading-relaxed">
          {profile.intro}
        </p>
        {profile.links.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-4 text-label">
            {profile.links.map((l) => (
              <li key={l.url}>
                <TextLink href={l.url} tone="muted">
                  {l.label}
                </TextLink>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section id={SECTION.projects} eyebrow="Projects" title="작업한 프로젝트">
        <ShowMoreList
          items={projects}
          getKey={(p) => p.slug}
          render={(p) => <ProjectCard project={p} />}
          className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
        />
      </Section>

      <Section id={SECTION.career} eyebrow="Career" title="일해 온 곳">
        <ShowMoreList
          items={careers}
          getKey={(c) => c.period.start}
          render={(c) => <CareerRow career={c} />}
          className="border-b border-line"
        />
      </Section>
    </>
  )
}
