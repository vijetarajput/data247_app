import type { Metadata } from 'next'
import { requireUser } from '@/lib/auth/require-user'
import { InfoPage } from '../_info-page'
import LearnerResetForm from './LearnerResetForm'

export const metadata: Metadata = { title: 'Set a New Password' }

type Props = { searchParams: Promise<{ token_hash?: string }> }

export default async function ResetPasswordPage({ searchParams }: Props) {
  const { token_hash: tokenHash } = await searchParams

  if (tokenHash) {
    return (
      <InfoPage title="Set a new password">
        <LearnerResetForm tokenHash={tokenHash} />
      </InfoPage>
    )
  }

  const { user } = await requireUser()
  return (
    <InfoPage title="Set a new password" backHref="/settings" backLabel="Back to settings">
      <p>
        For <strong className="break-all">{user.email}</strong>
      </p>
      <LearnerResetForm />
    </InfoPage>
  )
}
