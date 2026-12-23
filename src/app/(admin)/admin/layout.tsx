import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import SignOutButton from '@/components/SignOutButton'
import { Logo, Page } from '@/components/ui'
import { isAdmin, requireUser } from '@/lib/auth/require-user'
import { InfoPage } from '../../(public)/_info-page'
import AdminTabs from './AdminTabs'

export const metadata: Metadata = { title: 'Admin' }

/** Admins only. The database also refuses changes from anyone who is not in `admins`. */
export default async function AdminLayout({ children }: { children: ReactNode }) {
  const { user } = await requireUser()

  if (!(await isAdmin())) {
    return (
      <InfoPage title="This is not an admin account" backHref="/dashboard" backLabel="Back to dashboard">
        <p>
          You are signed in as <strong className="break-all">{user.email}</strong>. To manage
          content, sign out and sign in with the admin account.
        </p>
        <SignOutButton />
      </InfoPage>
    )
  }

  return (
    <div className="min-h-dvh">
      <header className="bg-navy text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-3 flex flex-wrap items-center justify-between gap-3">
          <Link href="/admin" className="flex items-baseline gap-2">
            <Logo onDark />
            <span className="text-haze font-semibold">Admin</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-sm font-semibold text-haze hover:text-white">
              Student site
            </Link>
            <SignOutButton />
          </div>
        </div>
      </header>
      <AdminTabs />
      <main>
        <Page>{children}</Page>
      </main>
    </div>
  )
}
