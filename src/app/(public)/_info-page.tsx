import Link from 'next/link'
import type { ReactNode } from 'react'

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
    <div className="min-h-screen bg-[#faf8ff] flex items-start sm:items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-xl bg-white rounded-xl border border-[#e2e7ff] shadow-sm p-6 sm:p-8">
        <div className="flex items-center mb-6">
          <div className="w-8 h-8 rounded-lg bg-[#00236f] flex items-center justify-center">
            <span className="text-white font-bold">D</span>
          </div>
          <span className="text-[#00236f] font-bold text-base ml-2">DATA247</span>
        </div>
        <h1 className="text-[#00236f] font-bold text-2xl">{title}</h1>
        <div className="mt-4 space-y-3 text-sm text-[#444651] leading-relaxed">{children}</div>
        <Link
          href={backHref}
          className="mt-6 inline-flex items-center text-sm font-semibold text-[#0051d5] hover:text-[#00236f]"
        >
          ← {backLabel}
        </Link>
      </div>
    </div>
  )
}
