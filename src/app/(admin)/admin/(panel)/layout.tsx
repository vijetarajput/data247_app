import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import SignOutButton from '@/components/SignOutButton'
import { Logo, Page } from '@/components/ui'
import { requireAdmin } from '@/lib/auth/require-user'
import AdminTabs from './AdminTabs'

export const metadata: Metadata = { title: 'Admin' }

/** Admins only. The database also refuses changes from anyone who is not in `admins`. */
export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdmin()

  return (
    <div className="h-dvh flex flex-col">
      <header className="bg-navy text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-3 flex flex-wrap items-center justify-between gap-3">
          <Link href="/admin" className="flex items-baseline gap-2">
            <Logo onDark />
            <span className="text-haze font-semibold">Admin</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/admin/reset-password"
              className="text-sm font-semibold text-haze hover:text-white"
            >
              Change password
            </Link>
            <SignOutButton to="/admin/login" />
          </div>
        </div>
      </header>
      <AdminTabs />
      {/* FitScreen takes exactly this height. On very short screens, this area scrolls too. */}
      <main className="flex-1 min-h-0 overflow-y-auto">
        <Page className="has-data-fit:h-full has-data-fit:py-5">{children}</Page>
      </main>
    </div>
  )
}
