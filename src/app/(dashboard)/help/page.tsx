import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Help & Support' }

const FAQ = [
  {
    q: 'How do I track my progress?',
    a: 'Open any lesson and press “Mark as Completed”. Your progress appears on My Learning and on your dashboard.',
  },
  {
    q: 'Why do some lessons say “Coming Soon”?',
    a: 'Hindi video lectures and PDF resources are being prepared. Lesson outlines and notes are available now.',
  },
  {
    q: 'Is my progress saved on other devices?',
    a: 'Not yet. In this demo, progress is saved in the browser you are using.',
  },
  {
    q: 'When will Data Science be available?',
    a: 'The Data Science track is planned for a later release.',
  },
]

export default function HelpPage() {
  return (
    <div className="p-6 md:p-8 max-w-3xl">
      <h1 className="text-[#00236f] font-bold text-[28px]">Help &amp; Support</h1>
      <p className="text-[#444651] text-sm mt-1">Answers to common questions about the demo.</p>

      <div className="mt-6 space-y-3">
        {FAQ.map((item) => (
          <div key={item.q} className="bg-white rounded-xl border border-[#e2e7ff] p-5">
            <h2 className="text-[#131b2e] font-semibold text-sm">{item.q}</h2>
            <p className="text-sm text-[#444651] mt-1">{item.a}</p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-sm text-[#444651]">
        Need one-to-one help? Browse our{' '}
        <Link href="/tutors" className="text-[#0051d5] font-medium hover:underline">
          expert tutors
        </Link>
        .
      </p>
    </div>
  )
}
