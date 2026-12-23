import type { Metadata } from 'next'
import { requireUser } from '@/lib/auth/require-user'
import { InfoPage } from '../_info-page'
import ResetPasswordForm from './ResetPasswordForm'

export const metadata: Metadata = { title: 'Set a New Password' }

export default async function ResetPasswordPage() {
  const { user } = await requireUser()

  return (
    <InfoPage title="Set a new password" backHref="/settings" backLabel="Back to settings">
      <p>
        For <strong className="break-all">{user.email}</strong>
      </p>
      <ResetPasswordForm />
    </InfoPage>
  )
}
