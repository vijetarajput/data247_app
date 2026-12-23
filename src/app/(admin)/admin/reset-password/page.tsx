import type { Metadata } from 'next'
import { requireAdmin } from '@/lib/auth/require-user'
import { InfoPage } from '../../../(public)/_info-page'
import AdminResetForm from './AdminResetForm'

export const metadata: Metadata = { title: 'New Admin Password' }

type Props = { searchParams: Promise<{ token_hash?: string }> }

export default async function AdminResetPasswordPage({ searchParams }: Props) {
  const { token_hash: tokenHash } = await searchParams

  if (tokenHash) {
    return (
      <InfoPage
        title="Set a new admin password"
        backHref="/admin/login"
        backLabel="Back to admin login"
      >
        <AdminResetForm tokenHash={tokenHash} />
      </InfoPage>
    )
  }

  const { user } = await requireAdmin()

  return (
    <InfoPage title="Set a new admin password" backHref="/admin" backLabel="Back to admin home">
      <p>
        For <strong className="break-all">{user.email}</strong>
      </p>
      <AdminResetForm />
    </InfoPage>
  )
}
