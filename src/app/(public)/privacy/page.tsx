import type { Metadata } from 'next'
import { InfoPage } from '../_info-page'

export const metadata: Metadata = { title: 'Privacy Policy' }

export default function PrivacyPage() {
  return (
    <InfoPage title="Privacy Policy">
      <p>
        This is a demo version of DATA247. The final Privacy Policy will be published before the
        public launch.
      </p>
      <p>
        In the meantime: we store your account details (name and email) and your onboarding
        choices to personalise your learning experience. We also store which notes
        you complete and your MCQ answers, to show your progress.
      </p>
    </InfoPage>
  )
}
