import type { ReactNode } from 'react'
import { redirect } from 'next/navigation'
import { LoadError, Page } from '@/components/ui'
import { isAdmin, requireUser } from '@/lib/auth/require-user'
import DashboardShell from './DashboardShell'
import RecordActivity from './RecordActivity'

/** Learner pages need a signed-in user who has completed onboarding. Admins have their own home. */
export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const { supabase, user } = await requireUser()
  const [{ data: profile, error }, admin] = await Promise.all([
    supabase.from('users').select('id').eq('id', user.id).maybeSingle(),
    isAdmin(),
  ])

  if (admin) redirect('/admin')
  if (!error && !profile) redirect('/onboarding')

  return (
    <DashboardShell displayName={user.name || user.email?.split('@')[0] || 'Student'}>
      {error ? (
        <Page>
          <LoadError />
        </Page>
      ) : (
        <>
          <RecordActivity />
          {children}
        </>
      )}
    </DashboardShell>
  )
}
