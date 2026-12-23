import Link from 'next/link'
import type { ReactNode } from 'react'
import { Logo } from '@/components/ui'

export function InfoPage({
  title,
  children,
  backHref = '/login',
  backLabel = 'Back to sign in',
}: {
  title: string
  children: ReactNode
  backHref?: string
  backLabel?: string
}) {
  return (
    <div className="min-h-screen bg-ground flex items-start sm:items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-card p-6 sm:p-8">
        <Link href="/" className="inline-block mb-6">
          <Logo />
        </Link>
        <h1 className="font-display font-extrabold text-[28px] leading-tight tracking-tight text-navy">
          {title}
        </h1>
        <div className="mt-4 space-y-3 text-muted leading-relaxed">{children}</div>
        <Link
          href={backHref}
          className="mt-6 inline-flex items-center text-sm font-semibold text-azure hover:text-navy"
        >
          ← {backLabel}
        </Link>
      </div>
    </div>
  )
}
