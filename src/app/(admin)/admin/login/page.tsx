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
  const resetFailed = (await searchParams).error === 'reset_failed'
  if (!resetFailed && (await isAdmin())) redirect('/admin')

  return (
    <InfoPage title="Admin login" backHref="/" backLabel="Back to home page">
      <AdminLoginForm
        initialError={
          resetFailed
            ? 'This reset link is old or already used, so your password has not changed. Press “Forgot or change password” for a new link.'
            : ''
        }
      />
    </InfoPage>
  )
}
