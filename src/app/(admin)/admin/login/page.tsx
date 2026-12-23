import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { isAdmin } from '@/lib/auth/require-user'
import { InfoPage } from '../../../(public)/_info-page'
import AdminLoginForm from './AdminLoginForm'

export const metadata: Metadata = { title: 'Admin Login' }

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  if (await isAdmin()) redirect('/admin')
  const resetFailed = (await searchParams).error === 'reset_failed'

  return (
    <InfoPage title="Admin login" backHref="/" backLabel="Back to home page">
      <AdminLoginForm
        initialError={
          resetFailed
            ? 'This reset link did not work. Ask for a new one, and open it in the same browser.'
            : ''
        }
      />
    </InfoPage>
  )
}
