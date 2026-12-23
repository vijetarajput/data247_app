'use client'

import { useState } from 'react'
import { BTN_PRIMARY, Icon } from '@/components/ui'

export const INPUT_CLASS =
  'w-full border border-line-strong rounded-lg px-3.5 min-h-11 text-base text-ink bg-white placeholder-faint'
export const LABEL_CLASS = 'block text-sm font-semibold text-ink mb-2'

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

/** A password box with an eye button that shows what was typed. */
export function PasswordField({
  name,
  label,
  autoComplete,
  minLength,
  placeholder,
}: {
  name: string
  label: string
  autoComplete: 'new-password' | 'current-password'
  minLength?: number
  placeholder?: string
}) {
  const [visible, setVisible] = useState(false)
  return (
    <div>
      <label htmlFor={name} className={LABEL_CLASS}>
        {label}
      </label>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={visible ? 'text' : 'password'}
          required
          minLength={minLength}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className={`${INPUT_CLASS} pr-12`}
        />
        <button
          type="button"
          aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
          onClick={() => setVisible(!visible)}
          className="absolute right-0.5 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-faint hover:text-ink transition-colors"
        >
          <Icon name={visible ? 'visibility_off' : 'visibility'} className="text-[20px]" />
        </button>
      </div>
    </div>
  )
}
