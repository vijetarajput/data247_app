import type { Metadata } from 'next'
import { InfoPage } from '../_info-page'
import ForgotPasswordForm from './ForgotPasswordForm'

export const metadata: Metadata = { title: 'Forgot Password' }

export default function ForgotPasswordPage() {
  return (
    <InfoPage title="Forgot your password?">
      <p>Enter your email and we will send you a link to set a new password.</p>
      <ForgotPasswordForm />
      <p>
        Signed up with Google? Use <strong>Continue with Google</strong> on the sign-in page. You
        do not need a password.
      </p>
    </InfoPage>
  )
}
