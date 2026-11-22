import type { Metadata } from 'next'
import { InfoPage } from '../_info-page'

export const metadata: Metadata = { title: 'Terms of Service' }

export default function TermsPage() {
  return (
    <InfoPage title="Terms of Service">
      <p>
        This is a demo version of DATA247. The final Terms of Service will be published before the
        public launch.
      </p>
      <p>
        Demo content, including course outlines and lessons, is provided for preview purposes and
        may change without notice.
      </p>
    </InfoPage>
  )
}
