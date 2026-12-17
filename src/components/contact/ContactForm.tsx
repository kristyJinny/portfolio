import { useState, type FormEvent } from 'react'
import { ArrowBadge } from '@/components/ui/ArrowBadge'
import { ChoiceChips } from '@/components/ui/ChoiceChips'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { mailtoHref } from '@/lib/mailto'
import { cn } from '@/lib/utils'

const TOPICS = [
  { value: '같이 일해요', placeholder: '프로젝트 내용, 기간, 근무 형태 등을 적어 주세요.' },
  { value: '관심 있어요', placeholder: '궁금한 프로젝트나 이야기 나누고 싶은 내용을 적어 주세요.' },
  { value: '기타 문의', placeholder: '편하게 적어 주세요.' },
] as const

type Topic = (typeof TOPICS)[number]['value']
const TOPIC_VALUES = TOPICS.map((t) => t.value)

/** 서버 없이 mailto로 메일 앱을 연다. 주제·이름·내용을 제목/본문에 미리 채운다 */
export function ContactForm({ email, className }: { email: string; className?: string }) {
  const [topic, setTopic] = useState<Topic>(TOPICS[0].value)
  const placeholder = (TOPICS.find((t) => t.value === topic) ?? TOPICS[0]).placeholder

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const message = String(form.get('message') ?? '').trim()
    const subject = `[포트폴리오] ${topic}${name ? ` - ${name}` : ''}`
    const body = [message, name && `\n\n보낸 분: ${name}`].filter(Boolean).join('')
    window.location.href = mailtoHref(email, { subject, body })
  }

  return (
    <form onSubmit={onSubmit} className={cn('space-y-4', className)}>
      <ChoiceChips legend="문의 주제" name="topic" options={TOPIC_VALUES} value={topic} onChange={setTopic} tone="inverse" />

      <Field label="이름 또는 회사 (선택)" hideLabel>
        {(p) => <Input {...p} tone="inverse" name="name" autoComplete="organization" placeholder="이름 또는 회사 (선택)" />}
      </Field>
      <Field label="내용" hideLabel>
        {(p) => <Textarea {...p} tone="inverse" name="message" placeholder={placeholder} />}
      </Field>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="group flex min-h-14 items-center gap-4 rounded-full bg-white py-2 pr-2 pl-6 text-ink transition-colors duration-300 ease-out-soft hover:bg-brand hover:text-white"
        >
          <span className="text-label">메일 보내기</span>
          <ArrowBadge className="bg-ink text-white group-hover:-rotate-45" />
        </button>
        <p className="text-caption text-white/50">메일 앱이 열리고 제목·내용이 채워집니다</p>
      </div>
    </form>
  )
}
