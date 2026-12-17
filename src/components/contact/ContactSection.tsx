import data from '@data'
import { useId } from 'react'
import { CopyButton } from '@/components/ui/CopyButton'
import { DecoDot } from '@/components/ui/DecoDot'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TextLink } from '@/components/ui/TextLink'
import { mailtoHref } from '@/lib/mailto'
import { SECTION } from '@/site'
import { ContactForm } from './ContactForm'

/** 모든 페이지 하단 연락 타일. 메일 앱이 없는 환경을 위해 주소 복사도 제공 */
export function ContactSection() {
  const { email, links } = data.profile
  const headingId = useId()

  return (
    <section
      id={SECTION.contact}
      aria-labelledby={headingId}
      className="relative overflow-hidden rounded-tile bg-ink p-6 text-white md:p-10 lg:grid lg:grid-cols-2 lg:gap-12"
    >
      <DecoDot className="-bottom-10 -left-10 size-28 md:size-36" />

      <div className="relative">
        <SectionHeading eyebrow="Contact" title="같이 일해요" id={headingId} />
        <p className="mt-4 max-w-md text-body-2 text-white/70">
          개인정보와 보안을 위해 회사명과 세부 내용은 간단히 적었습니다. 더 궁금한 점은 편하게 메일 주세요.
        </p>

        <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-label">
          <li className="flex items-center gap-2">
            <TextLink href={mailtoHref(email)}>{email}</TextLink>
            <CopyButton
              text={email}
              variant="inverse"
              size="sm"
              className="h-auto px-2.5 py-1 text-caption"
              doneMessage="메일 주소를 복사했습니다"
              fallbackMessage="메일 주소를 복사해 주세요"
            />
          </li>
          {links.map((l) => (
            <li key={l.url}>
              <TextLink href={l.url}>{l.label}</TextLink>
            </li>
          ))}
        </ul>
      </div>

      <ContactForm email={email} className="relative mt-10 lg:mt-0" />
    </section>
  )
}
