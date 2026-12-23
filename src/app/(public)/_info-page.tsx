import Link from 'next/link'
import type { ReactNode } from 'react'
import { Logo, TEXT_LINK } from '@/components/ui'

export function InfoSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="pt-2 space-y-2">
      <h2 className="text-navy font-semibold text-lg">{title}</h2>
      {children}
    </section>
  )
}

export function ContactEmail() {
  return (
    <a href="mailto:data247official@gmail.com" className={TEXT_LINK}>
      data247official@gmail.com
    </a>
  )
}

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
    <div className="min-h-screen bg-ground flex items-start justify-center p-4 sm:p-6">
      <div className="w-full max-w-xl bg-white rounded-xl border border-line p-6 sm:p-8">
        <Link href="/" className="inline-block mb-6">
          <Logo />
        </Link>
        <h1 className="font-semibold text-[28px] leading-tight tracking-tight text-navy">{title}</h1>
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
