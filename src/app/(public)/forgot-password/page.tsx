import type { Metadata } from 'next'
import { InfoPage } from '../_info-page'

export const metadata: Metadata = { title: 'Forgot Password' }

export default function ForgotPasswordPage() {
  return (
    <InfoPage title="Forgot your password?">
      <p>Self-service password reset is not available in this demo version yet.</p>
      <p>
        If you signed up with Google, use <strong>Continue with Google</strong> on the sign-in
        page. Otherwise, contact the DATA247 team to have your password reset.
      </p>
    </InfoPage>
  )
}
