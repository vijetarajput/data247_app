import { BTN_PRIMARY } from '@/components/ui'

export const INPUT_CLASS =
  'w-full border border-line-strong rounded-lg px-3.5 min-h-11 text-base text-ink bg-white placeholder-faint'
export const LABEL_CLASS = 'block text-sm font-semibold text-ink mb-1.5'

export function SubmitButton({ busy, children }: { busy: boolean; children: string }) {
  return (
    <button type="submit" disabled={busy} className={`${BTN_PRIMARY} w-full`}>
      {busy ? 'Please wait…' : children}
    </button>
  )
}

export function FormError({ message }: { message: string }) {
  if (!message) return null
  return (
    <p role="alert" className="text-bad text-sm">
      {message}
    </p>
  )
}
