'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { getModule, LANGUAGES, MODULES, parseLanguage, type Language } from '@/lib/modules'
import PracticeRound from './PracticeRound'
import SampleOrders from './SampleOrders'

export type InterviewQuestion = {
  id: string
  section: string
  module: string
  question_en: string
  question_hi: string
  answer_en: string
  answer_hi: string
  hint_en: string
  hint_hi: string
  code: string
}

/** `value` matches the `section` column. The first three are levels; the last is hands-on. */
const SECTIONS = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'advanced', label: 'Advanced' },
  { value: 'technical', label: 'Practical' },
]

/** Holds every section in both languages, so switching does not wait for the server. */
export default function InterviewPrep({
  questions,
  userId,
}: {
  questions: InterviewQuestion[]
  userId: string
}) {
  const params = useSearchParams()
  const lang = parseLanguage(params.get('lang') ?? undefined)
  const section = SECTIONS.find((s) => s.value === params.get('section'))?.value ?? 'beginner'
  const subject = getModule(params.get('subject') ?? '')?.slug ?? 'all'
  const list = questions.filter(
    (q) => q.section === section && (subject === 'all' || q.module === subject)
  )

  function address(change: { section?: string; subject?: string; lang?: Language }) {
    const next = { section, subject, lang, ...change }
    return `/interview?${new URLSearchParams(next)}`
  }

  function show(href: string) {
    window.history.replaceState(null, '', href)
  }

  function tab(href: string) {
    return {
      href,
      prefetch: false,
      onNavigate: (e: { preventDefault: () => void }) => {
        e.preventDefault()
        show(href)
      },
    }
  }

  return (
    <>
      <nav aria-label="Level" className="grid grid-cols-4 p-1 rounded-xl bg-line">
        {SECTIONS.map((s) => (
          <Link
            key={s.value}
            {...tab(address({ section: s.value }))}
            aria-current={s.value === section ? 'page' : undefined}
            className={`flex items-center justify-center min-h-11 rounded-lg text-sm sm:text-[15px] font-semibold transition-colors ${
              s.value === section ? 'bg-navy text-white' : 'text-muted hover:text-navy'
            }`}
          >
            {s.label}
          </Link>
        ))}
      </nav>

      <div className="my-4 flex items-center justify-between gap-3">
        <select
          aria-label="Subject"
          value={subject}
          onChange={(e) => show(address({ subject: e.target.value }))}
          className="min-h-11 min-w-0 rounded-lg border border-line-strong bg-white px-3 text-base sm:text-[15px] font-semibold text-navy cursor-pointer"
        >
          <option value="all">All subjects</option>
          {MODULES.map((m) => (
            <option key={m.slug} value={m.slug}>
              {m.name}
            </option>
          ))}
        </select>
        <nav aria-label="Language" className="flex shrink-0 gap-2">
          {LANGUAGES.map((l) => (
            <Link
              key={l.value}
              {...tab(address({ lang: l.value }))}
              aria-current={l.value === lang ? 'page' : undefined}
              className={`inline-flex items-center min-h-11 px-3 sm:px-4 rounded-lg border text-sm font-semibold transition-colors ${
                l.value === lang
                  ? 'bg-azure-soft border-azure text-azure'
                  : 'bg-white border-line text-muted hover:text-navy'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>

      {section === 'technical' && (
        <div className="mb-3">
          <SampleOrders lang={lang} />
        </div>
      )}
      <PracticeRound
        key={`${section}-${subject}`}
        questions={list}
        lang={lang}
        storageKey={`data247-interview-${section}-${subject}-${userId}`}
        withNotepad={section === 'technical'}
      />
    </>
  )
}
