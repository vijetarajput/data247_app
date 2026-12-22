import type { Metadata } from 'next'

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
]

export default function HelpPage() {
  return (
    <div className="p-6 md:p-8 max-w-3xl">
      <h1 className="text-[#00236f] font-bold text-[28px]">Help &amp; Support</h1>
      <p className="text-[#444651] text-sm mt-1">Answers to common questions.</p>

      <div className="mt-6 space-y-3">
        {FAQ.map((item) => (
          <div key={item.q} className="bg-white rounded-xl border border-[#e2e7ff] p-5">
            <h2 className="text-[#131b2e] font-semibold text-sm">{item.q}</h2>
            <p className="text-sm text-[#444651] mt-1">{item.a}</p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-sm text-[#444651]">
        Need more help? Write to{' '}
        <a
          href="mailto:data247official@gmail.com"
          className="text-[#0051d5] font-medium hover:underline"
        >
          data247official@gmail.com
        </a>
        .
      </p>
    </div>
  )
}
