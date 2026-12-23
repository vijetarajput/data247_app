import type { Metadata } from 'next'
import { CARD, Page, PageHeader, TEXT_LINK } from '@/components/ui'

export const metadata: Metadata = { title: 'Help & Support' }

const FAQ = [
  {
    q: 'How do I track my progress?',
    a: 'Open a note and press “Mark as completed”. Completed notes and MCQ scores appear on your dashboard, on every device you sign in from.',
  },
  {
    q: 'Which language are the Hindi notes in?',
    a: 'They are in Hinglish: Hindi written in English letters.',
  },
  {
    q: 'Why do some sections say “Coming soon”?',
    a: 'That content is still being prepared. It will appear in the same place when it is ready.',
  },
  {
    q: 'Do I have to pay for video lectures?',
    a: 'No. They are free during launch.',
  },
  {
    q: 'How do I delete my account?',
    a: 'Open Settings and choose “Delete account”. Your profile, progress and answers are deleted with it.',
  },
]

export default function HelpPage() {
  return (
    <Page narrow>
      <PageHeader title="Help & Support" subtitle="Answers to common questions." />
      <div className={`${CARD} px-6 divide-y divide-line`}>
        {FAQ.map((item) => (
          <div key={item.q} className="py-5">
            <h2 className="font-semibold text-lg text-navy">{item.q}</h2>
            <p className="text-muted mt-1">{item.a}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-muted">
        Need more help? Write to{' '}
        <a href="mailto:data247official@gmail.com" className={TEXT_LINK}>
          data247official@gmail.com
        </a>
        .
      </p>
    </Page>
  )
}
