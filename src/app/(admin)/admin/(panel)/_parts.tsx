'use client'

import { useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { CARD, Icon } from '@/components/ui'
import { MODULES } from '@/lib/modules'

export const FIELD =
  'w-full border border-line-strong rounded-lg px-3.5 min-h-11 py-2 text-base bg-white placeholder-faint'
const SMALL_BUTTON =
  'min-h-10 px-3 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50'

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold mb-1.5">{label}</span>
      {children}
    </label>
  )
}

export function ModuleSelect() {
  return (
    <Field label="Module">
      <select name="module" className={FIELD}>
        {MODULES.map((m) => (
          <option key={m.slug} value={m.slug}>
            {m.name}
          </option>
        ))}
      </select>
    </Field>
  )
}

/** Fills the space under the tabs. Its ScrollBox takes what is left and scrolls inside. */
export function FitScreen({
  title,
  controls,
  children,
}: {
  title: string
  controls?: ReactNode
  children: ReactNode
}) {
  return (
    <div data-fit className="h-full flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 mb-4">
        <h1 className="font-semibold text-[26px] leading-tight tracking-tight text-navy">
          {title}
        </h1>
        {controls}
      </div>
      {children}
    </div>
  )
}

export function ScrollBox({
  label,
  className = '',
  children,
}: {
  label: string
  className?: string
  children: ReactNode
}) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className={`scroll-box flex-1 min-h-60 ${className}`}
    >
      {children}
    </div>
  )
}

/** Runs one change at a time, then reloads the list from the server. */
export function useSave() {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null)

  async function save(change: () => Promise<string>): Promise<boolean> {
    setBusy(true)
    setMessage(null)
    try {
      setMessage({ ok: true, text: await change() })
      router.refresh()
      return true
    } catch (e) {
      const reason = e instanceof Error ? e.message : 'Please try again.'
      setMessage({ ok: false, text: `Not saved. ${reason}` })
      return false
    } finally {
      setBusy(false)
    }
  }
  return { busy, message, save }
}

/** Stays in view, because the button that was pressed may be far down a list. */
export function SaveMessage({ message }: { message: { ok: boolean; text: string } | null }) {
  if (!message) return null
  return (
    <p
      role={message.ok ? 'status' : 'alert'}
      className={`sticky top-4 z-30 mb-4 rounded-lg border p-3 text-sm font-medium ${
        message.ok ? 'bg-azure-soft border-azure text-navy' : 'bg-bad-soft border-bad text-bad'
      }`}
    >
      {message.text}
    </p>
  )
}

export function ItemList({
  title,
  count,
  children,
}: {
  title: string
  count: number
  children: ReactNode
}) {
  return (
    <details className={`${CARD} mt-4`}>
      <summary className="p-4 cursor-pointer font-semibold text-navy">
        {title} <span className="text-muted font-normal">({count})</span>
      </summary>
      <ul className="border-t border-line divide-y divide-line">{children}</ul>
    </details>
  )
}

export function Item({
  title,
  detail,
  hidden,
  children,
}: {
  title: string
  detail?: string
  hidden: boolean
  children: ReactNode
}) {
  return (
    <li className="p-4 sm:flex items-center gap-4">
      <div className="flex-1 min-w-0">
        <p className="font-medium break-words">{title}</p>
        <p className="text-sm text-muted">
          {hidden && <span className="text-bad font-semibold">Hidden from learners. </span>}
          {detail}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-1 mt-2 sm:mt-0 shrink-0">{children}</div>
    </li>
  )
}

export function SmallButton({
  onClick,
  disabled,
  danger = false,
  children,
}: {
  onClick: () => void
  disabled: boolean
  danger?: boolean
  children: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${SMALL_BUTTON} ${danger ? 'text-bad hover:bg-bad-soft' : 'text-azure hover:bg-azure-soft'}`}
    >
      {children}
    </button>
  )
}

export function ReplaceFile({
  label,
  disabled,
  onFile,
}: {
  label: string
  disabled: boolean
  onFile: (file: File) => void
}) {
  return (
    <label
      className={`${SMALL_BUTTON} inline-flex items-center gap-1 text-azure hover:bg-azure-soft cursor-pointer focus-within:outline-3 focus-within:outline-azure`}
    >
      <Icon name="description" className="text-[18px]" />
      Replace PDF
      <input
        type="file"
        accept="application/pdf,.pdf"
        aria-label={label}
        disabled={disabled}
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (file) onFile(file)
        }}
      />
    </label>
  )
}
