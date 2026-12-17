import { useId, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Field가 컨트롤(Input·Textarea …)에 넘겨 주는 연결 속성 */
export interface FieldControlProps {
  id: string
  'aria-invalid'?: true
  'aria-describedby'?: string
}

interface Props {
  label: string
  /** 화면에서 라벨을 숨기고 스크린리더에만 (placeholder로 대신하지 않는다) */
  hideLabel?: boolean
  help?: string
  /** 있으면 help 대신 표시 + aria-invalid */
  error?: string
  className?: string
  children: (control: FieldControlProps) => ReactNode
}

/**
 * 라벨 + 컨트롤 + 도움말/오류 문구 연결을 한곳에서
 * @example <Field label="이메일" error={err}>{(p) => <Input {...p} type="email" />}</Field>
 */
export function Field({ label, hideLabel, help, error, className, children }: Props) {
  const id = useId()
  const msgId = `${id}-msg`
  const message = error ?? help
  return (
    <div className={className}>
      <label htmlFor={id} className={cn('mb-2 block text-label', hideLabel && 'sr-only')}>
        {label}
      </label>
      {children({ id, 'aria-invalid': error ? true : undefined, 'aria-describedby': message ? msgId : undefined })}
      {message && (
        <p id={msgId} className={cn('mt-1.5 text-caption', error ? 'text-danger' : 'text-ink-mute')}>
          {message}
        </p>
      )}
    </div>
  )
}
