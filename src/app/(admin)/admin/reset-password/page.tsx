import type { Metadata } from 'next'
import { requireAdmin } from '@/lib/auth/require-user'
import { InfoPage } from '../../../(public)/_info-page'
import AdminResetForm from './AdminResetForm'

export const metadata: Metadata = { title: 'New Admin Password' }

export default async function AdminResetPasswordPage() {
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
