'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { getModule, LANGUAGES, MODULES, parseLanguage, type Language } from '@/lib/modules'
import PracticeRound from './PracticeRound'
import SampleTables from './SampleTables'

export type InterviewQuestion = {
  id: string
  section: string
  module: string
  /** The direct question. Empty when a question has only one part. */
  first_question_en: string
  first_question_hi: string
  first_answer_en: string
  first_answer_hi: string
  first_code: string
  first_hint_en: string
  first_hint_hi: string
  /** What the interviewer asks next. */
  question_en: string
  question_hi: string
  answer_en: string
  answer_hi: string
  hint_en: string
  hint_hi: string
  code: string
}

/** `value` matches the `section` column. The first three are levels. */
const SECTIONS = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'advanced', label: 'Advanced' },
  { value: 'technical', label: 'Practical' },
  { value: 'project', label: 'Project talk' },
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
  /** Project questions belong to no subject. */
  const hasSubjects = section !== 'project'
  const list = questions.filter(
    (q) => q.section === section && (!hasSubjects || subject === 'all' || q.module === subject)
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
      <nav aria-label="Level" className="grid grid-cols-6 sm:grid-cols-5 p-1 rounded-xl bg-line">
        {SECTIONS.map((s, i) => (
          <Link
            key={s.value}
            {...tab(address({ section: s.value }))}
            aria-current={s.value === section ? 'page' : undefined}
            className={`${i < 3 ? 'col-span-2' : 'col-span-3'} sm:col-span-1 flex items-center justify-center min-h-11 rounded-lg text-sm sm:text-[15px] font-semibold transition-colors ${
              s.value === section ? 'bg-navy text-white' : 'text-muted hover:text-navy'
            }`}
          >
            {s.label}
          </Link>
        ))}
      </nav>

      <div className="my-4 flex items-center justify-between gap-3">
        {hasSubjects && (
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
        )}
        <nav aria-label="Language" className="ml-auto flex shrink-0 gap-2">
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
          <SampleTables lang={lang} />
        </div>
      )}
      <PracticeRound
        key={hasSubjects ? `${section}-${subject}` : section}
        questions={list}
        lang={lang}
        storageKey={`data247-interview-${section}-${hasSubjects ? subject : 'all'}-${userId}`}
        withNotepad={section === 'technical' || section === 'project'}
      />
    </>
  )
}
