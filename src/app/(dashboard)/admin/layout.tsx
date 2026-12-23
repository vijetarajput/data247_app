import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { Page, PageHeader } from '@/components/ui'
import { isAdmin } from '@/lib/auth/require-user'
import AdminTabs from './AdminTabs'

export const metadata: Metadata = { title: 'Manage Content' }

/** Owner only. The database also refuses changes from anyone who is not in `admins`. */
export default async function AdminLayout({ children }: { children: ReactNode }) {
  if (!(await isAdmin())) notFound()

  return (
    <Page>
      <PageHeader title="Manage content" subtitle="Only you can see this page." />
      <AdminTabs />
      {children}
    </Page>
  )
}
