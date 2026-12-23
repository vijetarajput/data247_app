import type { Metadata } from 'next'
import { InfoPage } from '../../../(public)/_info-page'

export const metadata: Metadata = { title: 'Password Updated' }

export default function PasswordUpdatedPage() {
  return (
    <InfoPage title="Password updated" backHref="/" backLabel="Back to home page">
      <p role="status">Go back to the home page and log in with your new password.</p>
    </InfoPage>
  )
}
