'use client'

import { BTN_PRIMARY } from '@/components/ui'
import { InfoPage } from './(public)/_info-page'

export default function ErrorPage() {
  return (
    <InfoPage title="Something went wrong" backHref="/" backLabel="Back to home">
      <p>Please check your internet and try again.</p>
      <button type="button" onClick={() => window.location.reload()} className={BTN_PRIMARY}>
        Try again
      </button>
    </InfoPage>
  )
}
