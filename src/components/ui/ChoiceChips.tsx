import { cva, type VariantProps } from 'class-variance-authority'

const chipVariants = cva(
  [
    'inline-flex min-h-10 items-center rounded-full border px-4 text-label transition-colors',
    'peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white',
    'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand',
  ],
  {
    variants: {
      tone: {
        default: 'border-line bg-surface text-ink-sub hover:border-ink',
        inverse: 'border-white/20 text-white/80 hover:border-white',
      },
    },
    defaultVariants: { tone: 'default' },
  },
)

interface Props<T extends string> extends VariantProps<typeof chipVariants> {
  /** 스크린리더용 그룹 이름 */
  legend: string
  name: string
  options: readonly T[]
  value: T
  onChange: (value: T) => void
  className?: string
}

/** pill 모양 단일 선택. 실제 radio를 쓰므로 방향키·폼 제출이 그대로 동작 */
export function ChoiceChips<T extends string>({ legend, name, options, value, onChange, tone, className }: Props<T>) {
  return (
    <fieldset className={className}>
      <legend className="sr-only">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              className="peer sr-only"
            />
            <span className={chipVariants({ tone })}>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
