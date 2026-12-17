import { useState, type ComponentProps, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Logo } from '@/components/brand/Logo'
import { GuideBlock } from '@/components/guide/GuideBlock'
import { ArrowBadge } from '@/components/ui/ArrowBadge'
import { ArrowIcon } from '@/components/ui/ArrowIcon'
import { BulletList } from '@/components/ui/BulletList'
import { Button } from '@/components/ui/button'
import { ChoiceChips } from '@/components/ui/ChoiceChips'
import { CopyButton } from '@/components/ui/CopyButton'
import { DecoDot } from '@/components/ui/DecoDot'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/input'
import { MoreButton } from '@/components/ui/MoreButton'
import { NavRow } from '@/components/ui/NavRow'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { TagList } from '@/components/ui/Tag'
import { Textarea } from '@/components/ui/textarea'
import { TextLink } from '@/components/ui/TextLink'
import { breakpoints, colors, radii, typeScale } from '@/design/tokens'
import { SITE_NAME } from '@/site'

/** 가이드 데모: Field + Input */
function InputDemo({
  label,
  help,
  error,
  ...props
}: { label: string; help?: string; error?: string } & ComponentProps<typeof Input>) {
  return (
    <Field label={label} help={help} error={error}>
      {(control) => <Input {...control} {...props} />}
    </Field>
  )
}

/** 실제로 입력해 보는 검증 예시 */
function EmailDemo() {
  const [value, setValue] = useState('')
  const invalid = value.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  return (
    <InputDemo
      label="이메일 (직접 입력해 보세요)"
      type="email"
      inputMode="email"
      autoComplete="email"
      placeholder="name@example.com"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      help="입력하면 형식을 바로 확인합니다."
      error={invalid ? '이메일 형식이 아닙니다.' : undefined}
    />
  )
}

const CHIP_OPTIONS = ['웹', '웹앱', '모바일 웹'] as const

function ChipsDemo() {
  const [value, setValue] = useState<(typeof CHIP_OPTIONS)[number]>(CHIP_OPTIONS[0])
  return <ChoiceChips legend="채널" name="guide-chips" options={CHIP_OPTIONS} value={value} onChange={setValue} />
}

/** 컴포넌트 예시 한 칸: 작은 이름 + 예시 */
function Demo({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-3 text-caption text-ink-mute">{name}</p>
      {children}
    </div>
  )
}

export function GuidePage() {
  return (
    <div className="space-y-14 md:space-y-20">
      <title>{`Design Guide · ${SITE_NAME}`}</title>
      <header>
        <SectionHeading as="h1" size="display" eyebrow="Design Guide" title="이 사이트의 규칙" />
        <p className="mt-4 max-w-2xl text-body-1 text-ink-sub">
          모든 화면은 아래 토큰만 사용합니다. 값은 <code className="rounded bg-surface-sub px-1.5">src/index.css</code>의{' '}
          <code className="rounded bg-surface-sub px-1.5">@theme</code>에서 한 번만 정의합니다.
        </p>
      </header>

      <GuideBlock title="Logo" desc="실명 대신 쓰는 모노그램. favicon과 같은 모양입니다.">
        <div className="flex flex-wrap items-end gap-6">
          <Logo className="size-20" />
          <Logo className="size-12" />
          <Logo className="size-8" />
          <Logo className="size-5" />
        </div>
      </GuideBlock>

      <GuideBlock title="Color" desc="팔레트 값이 아니라 용도 이름으로 씁니다. (bg-surface, text-ink-sub …)">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {colors.map((c) => (
            <li key={c.name} className="overflow-hidden rounded-card border border-line bg-surface">
              <div className="h-16 border-b border-line" style={{ background: `var(--color-${c.name})` }} />
              <div className="p-3">
                <p className="text-label">{c.name}</p>
                <p className="mt-0.5 text-caption text-ink-mute">{c.use}</p>
              </div>
            </li>
          ))}
        </ul>
      </GuideBlock>

      <GuideBlock title="Typography" desc="rem 단위, 제목은 clamp()로 360px→1280px 구간에서 커집니다. 크기는 px 환산(모바일 → 데스크톱).">
        <ul className="divide-y divide-line">
          {typeScale.map((t) => (
            <li key={t.token} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
              <div className="shrink-0 sm:w-40">
                <p className="text-caption font-semibold">{t.token}</p>
                <p className="text-caption text-ink-mute">
                  {t.size}px · {t.use}
                </p>
              </div>
              <p className={`${t.token} truncate`}>다람쥐 헌 쳇바퀴 Aa 123</p>
            </li>
          ))}
        </ul>
      </GuideBlock>

      <GuideBlock title="Webview" desc="앱 웹뷰에서 글자 크기가 깨지지 않게 하는 기본 규칙">
        <BulletList>
          <li>폰트는 <b>rem</b>. html에 px를 고정하지 않아 OS·앱의 글자 크기 설정을 따릅니다.</li>
          <li>본문 16px(1rem), 최소 12px. 입력 필드는 16px 이상 (iOS 포커스 확대 방지).</li>
          <li><code>text-size-adjust: 100%</code>로 가로 회전 시 자동 확대를 막습니다.</li>
          <li><code>viewport-fit=cover</code> + <code>env(safe-area-inset-*)</code>로 노치·홈 인디케이터 영역 확보.</li>
          <li><code>user-scalable=no</code>는 쓰지 않습니다 (확대는 접근성 기능).</li>
          <li>높이는 <code>100vh</code> 대신 <code>100dvh</code> (웹뷰 툴바 높이 변화 대응).</li>
        </BulletList>
      </GuideBlock>

      <GuideBlock title="Breakpoint" desc="모바일 퍼스트. 기본 스타일이 모바일이고, 접두사로 큰 화면을 덧붙입니다.">
        <div className="overflow-x-auto rounded-card border border-line bg-surface">
          <table className="w-full text-left text-body-2">
            <thead className="bg-surface-sub text-label">
              <tr>
                <th className="px-4 py-3">접두사</th>
                <th className="px-4 py-3">min-width</th>
                <th className="px-4 py-3">대상</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {breakpoints.map((b) => (
                <tr key={b.name}>
                  <td className="px-4 py-3 font-semibold">{b.name}</td>
                  <td className="px-4 py-3 text-ink-sub">{b.min}</td>
                  <td className="px-4 py-3 text-ink-sub">{b.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GuideBlock>

      <GuideBlock title="Radius" desc="세 단계만 씁니다.">
        <div className="flex flex-wrap gap-4">
          {radii.map((r) => (
            <div key={r.token} className="text-center">
              <div className={`size-24 border-2 border-ink bg-brand-soft ${r.token}`} />
              <p className="mt-2 text-caption font-semibold">{r.token}</p>
              <p className="text-caption text-ink-mute">{r.value}</p>
            </div>
          ))}
        </div>
      </GuideBlock>

      <GuideBlock title="Button" desc="shadcn/ui Button을 토큰으로 다시 입힌 것. pill 모양, 기본 높이 48px (Input과 같음).">
        <div className="space-y-8">
          <Demo name="variant">
            <div className="flex flex-wrap items-center gap-3">
              <Button>primary</Button>
              <Button variant="brand">brand</Button>
              <Button variant="outline">outline</Button>
              <Button variant="ghost">ghost</Button>
              <Button variant="danger">danger</Button>
              <Button variant="link">link</Button>
            </div>
          </Demo>
          <Demo name="inverse · 어두운 배경 위">
            <div className="flex flex-wrap items-center gap-3 rounded-card bg-ink p-4">
              <Button variant="inverse">inverse</Button>
              <Button variant="inverse" size="sm">
                inverse sm
              </Button>
            </div>
          </Demo>
          <Demo name="size · sm 36 / md 48 / lg 56">
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">sm</Button>
              <Button size="md">md</Button>
              <Button size="lg">lg</Button>
            </div>
          </Demo>
          <Demo name="아이콘 · 아이콘 전용 (aria-label 필수)">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="outline">
                다음 <ArrowIcon />
              </Button>
              <Button size="icon" aria-label="다음">
                <ArrowIcon className="size-5" />
              </Button>
              <Button size="icon-sm" variant="ghost" aria-label="다음">
                <ArrowIcon />
              </Button>
            </div>
          </Demo>
          <Demo name="disabled · asChild(Link로 페이지 이동)">
            <div className="flex flex-wrap items-center gap-3">
              <Button disabled>disabled</Button>
              <Button variant="outline" disabled>
                disabled
              </Button>
              <Button asChild variant="brand">
                <Link to="/">홈으로 (Link)</Link>
              </Button>
            </div>
          </Demo>
          <div className="sm:max-w-md">
            <Demo name="모바일 폼 하단 · 전체 너비">
              <div className="flex flex-col gap-2 sm:flex-row-reverse">
                <Button variant="brand" size="lg" className="w-full sm:flex-1">
                  저장
                </Button>
                <Button variant="outline" size="lg" className="w-full sm:flex-1">
                  취소
                </Button>
              </div>
            </Demo>
          </div>
        </div>
        <BulletList className="mt-6 space-y-1.5">
          <li>한 화면에 brand 버튼은 1개만. 나머지 행동은 primary·outline으로 단계를 나눕니다.</li>
          <li>
            페이지 이동은 <code>&lt;button&gt;</code>이 아니라 <code>asChild</code> + <code>&lt;Link&gt;</code>로 씁니다
            (새 탭 열기·주소 복사가 되도록).
          </li>
          <li>모바일 터치 영역은 44px 이상: 모바일에서는 md(48)·lg(56)를 쓰고, sm(36)은 데스크톱 밀집 영역에만.</li>
          <li>
            기본 <code>type="button"</code>입니다. 폼 제출 버튼만 <code>type="submit"</code>을 직접 적습니다.
          </li>
        </BulletList>
      </GuideBlock>

      <GuideBlock title="Input" desc="shadcn/ui Input·Textarea·Select를 토큰으로 다시 입힌 것. 높이 48px, 글자 16px 고정 (iOS 확대 방지).">
        <div className="grid gap-6 sm:grid-cols-2">
          <InputDemo label="기본" placeholder="placeholder" />
          <InputDemo label="도움말" placeholder="placeholder" help="aria-describedby로 연결된 도움말" />
          <InputDemo label="오류" defaultValue="wrong@" error="aria-invalid=true 면 빨간 테두리" />
          <InputDemo label="비활성" placeholder="disabled" disabled />
          <InputDemo label="읽기 전용" defaultValue="read-only 값" readOnly />
          <InputDemo label="파일" type="file" />
          <div className="sm:col-span-2">
            <EmailDemo />
          </div>
          <Field label="Select" help="Radix Select. 트리거 모양은 Input과 같습니다.">
            {(control) => (
              <Select>
                <SelectTrigger {...control}>
                  <SelectValue placeholder="채널 선택" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="web">웹</SelectItem>
                  <SelectItem value="webapp">웹앱</SelectItem>
                  <SelectItem value="mobile">모바일 웹</SelectItem>
                </SelectContent>
              </Select>
            )}
          </Field>
          <Field label="Select · 오류" error="필수 항목입니다.">
            {(control) => (
              <Select>
                <SelectTrigger {...control}>
                  <SelectValue placeholder="채널 선택" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="web">웹</SelectItem>
                </SelectContent>
              </Select>
            )}
          </Field>
          <Field label="Textarea" className="sm:col-span-2">
            {(control) => <Textarea {...control} placeholder="여러 줄 입력" />}
          </Field>
          <div className="grid gap-4 rounded-card bg-ink p-4 sm:col-span-2 sm:grid-cols-2">
            <Field label="tone=inverse (어두운 배경)" hideLabel>
              {(control) => <Input {...control} tone="inverse" placeholder="tone=inverse" />}
            </Field>
            <Field label="tone=inverse textarea" hideLabel>
              {(control) => <Textarea {...control} tone="inverse" rows={2} placeholder="tone=inverse" />}
            </Field>
          </div>
        </div>
        <BulletList className="mt-6 space-y-1.5">
          <li>
            <code>&lt;Field&gt;</code>가 라벨 <code>htmlFor</code>·<code>aria-describedby</code>·<code>aria-invalid</code>를
            연결합니다. placeholder는 라벨 대신 쓰지 않습니다 (숨길 땐 <code>hideLabel</code>).
          </li>
          <li>
            모바일 키보드: <code>type</code>·<code>inputMode</code>(email, numeric, tel)·<code>autoComplete</code>를 함께 지정합니다.
          </li>
          <li>오류 문구는 색만이 아니라 글자로도 알려 줍니다.</li>
        </BulletList>
      </GuideBlock>

      <GuideBlock title="Components" desc="src/components/ui · 화면에서 반복되는 패턴은 여기서 가져다 씁니다.">
        <div className="space-y-8">
          <Demo name="NavRow">
            <div className="max-w-md">
              <NavRow to="/guide" label="Example" hint="hint" />
            </div>
          </Demo>
          <Demo name="MoreButton · 접힘 / 펼침">
            <div className="flex flex-wrap gap-3">
              <MoreButton expanded={false} hiddenCount={2} controls="" onClick={() => {}} />
              <MoreButton expanded hiddenCount={2} controls="" onClick={() => {}} />
            </div>
          </Demo>
          <Demo name="ArrowBadge · md / lg (NavRow·MoreButton·제출 버튼 공통)">
            <div className="flex flex-wrap items-center gap-3">
              <ArrowBadge className="bg-surface-sub text-ink" />
              <ArrowBadge size="lg" className="border border-ink/15 bg-surface text-ink" />
              <ArrowBadge className="-rotate-45 bg-brand text-white" />
            </div>
          </Demo>
          <Demo name="TextLink · 사이트 안 / 외부(새 창 ↗) / tone">
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-label">
              <TextLink to="/">홈으로</TextLink>
              <TextLink href="https://github.com/kristyJinny">GitHub</TextLink>
              <TextLink to="/guide" tone="muted">
                muted
              </TextLink>
              <TextLink to="/guide" tone="brand">
                brand
              </TextLink>
            </div>
          </Demo>
          <Demo name="ChoiceChips · 단일 선택 (radio)">
            <ChipsDemo />
          </Demo>
          <Demo name="CopyButton">
            <CopyButton text="copy me" variant="outline" size="sm" />
          </Demo>
          <Demo name="Tag · TagList">
            <TagList tags={['React', 'Design Token', 'Mobile-first']} />
          </Demo>
          <Demo name="DecoDot · 타일 모서리 장식">
            <div className="relative h-24 max-w-xs overflow-hidden rounded-tile bg-ink">
              <DecoDot className="-top-6 -right-6 size-20" />
            </div>
          </Demo>
          <Demo name="BulletList">
            <BulletList>
              <li>주황 점 목록</li>
              <li>size: body-1 / body-2</li>
            </BulletList>
          </Demo>
        </div>
      </GuideBlock>
    </div>
  )
}
