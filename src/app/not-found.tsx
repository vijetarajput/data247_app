import type { Metadata } from 'next'
import { InfoPage } from './(public)/_info-page'

export const metadata: Metadata = { title: 'Page Not Found' }

export default function NotFound() {
  return (
    <InfoPage title="This page could not be found" backHref="/" backLabel="Back to home">
      <p>The link may be old or typed wrongly.</p>
    </InfoPage>
  )
}
