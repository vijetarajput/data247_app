import type { Metadata } from 'next'
import ForgotPasswordForm from '../../../(public)/forgot-password/ForgotPasswordForm'
import { InfoPage } from '../../../(public)/_info-page'

export const metadata: Metadata = { title: 'Admin Password' }

export default function AdminForgotPasswordPage() {
  return (
    <InfoPage
      title="Reset admin password"
      backHref="/admin/login"
      backLabel="Back to admin login"
    >
      <p>Enter the admin email and we will send a link to set a new password.</p>
      <ForgotPasswordForm next="admin-reset" />
    </InfoPage>
  )
}
