'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { CARD, Icon } from '@/components/ui'
import { getModule, LANGUAGES, MODULES, parseLanguage, type Language } from '@/lib/modules'
import SampleOrders from './SampleOrders'

export type InterviewQuestion = {
  id: string
  section: string
  module: string
  question_en: string
  question_hi: string
  answer_en: string
  answer_hi: string
  code: string
}

const SECTIONS = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'advanced', label: 'Advanced' },
  { value: 'technical', label: 'Technical' },
]

const ABOUT: Record<string, Record<Language, string>> = {
  beginner: {
    en: 'Basic topics, but with the catch that interviewers like to ask about.',
    hi: 'Basic topics, par us trick ke saath jo interviewer poochna pasand karte hain.',
  },
  moderate: {
    en: 'The result looks right but is wrong. Find out why.',
    hi: 'Result sahi dikhta hai par galat hota hai. Wajah batao.',
  },
  advanced: {
    en: 'Real work problems: slow files, wrong totals and big data.',
    hi: 'Asli kaam ki problems: slow file, galat total aur bada data.',
  },
  technical: {
    en: 'SQL, Python, Excel and Power BI mixed. Write the answer yourself first.',
    hi: 'SQL, Python, Excel aur Power BI mix. Pehle answer khud likho.',
  },
}

function Question({
  number,
  question,
  lang,
  showModule,
}: {
  number: number
  question: InterviewQuestion
  lang: Language
  showModule: boolean
}) {
  return (
    <details className={`${CARD} group open:border-line-strong`}>
      <summary className="flex items-start gap-3 p-4 sm:p-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <span className="w-7 shrink-0 font-semibold text-muted tabular-nums">{number}.</span>
        <span className="min-w-0 flex-1 break-words">
          {showModule && (
            <span className="block text-sm font-semibold text-azure mb-0.5">
              {getModule(question.module)?.name}
            </span>
          )}
          <span className="font-semibold text-navy">
            {lang === 'hi' ? question.question_hi : question.question_en}
          </span>
        </span>
        <Icon
          name="chevron_right"
          className="shrink-0 text-azure transition-transform group-open:rotate-90"
        />
      </summary>
      <div className="px-4 sm:px-5 pb-5 sm:pl-15">
        <p className="break-words">{lang === 'hi' ? question.answer_hi : question.answer_en}</p>
        {question.code && (
          <pre
            tabIndex={0}
            className="mt-4 overflow-x-auto rounded-lg bg-ground border border-line p-4 text-sm leading-relaxed font-mono"
          >
            {question.code}
          </pre>
        )}
      </div>
    </details>
  )
}

/** Holds every section in both languages, so switching does not wait for the server. */
export default function InterviewPrep({ questions }: { questions: InterviewQuestion[] }) {
  const params = useSearchParams()
  const lang = parseLanguage(params.get('lang') ?? undefined)
  const section = SECTIONS.find((s) => s.value === params.get('section'))?.value ?? 'beginner'
  const list = questions.filter((q) => q.section === section)
  const mixed = section === 'technical'

  function tab(nextSection: string, nextLang: Language) {
    const href = `/interview?section=${nextSection}&lang=${nextLang}`
    return {
      href,
      prefetch: false,
      onNavigate: (e: { preventDefault: () => void }) => {
        e.preventDefault()
        window.history.replaceState(null, '', href)
      },
    }
  }

  return (
    <>
      <nav aria-label="Section" className="grid grid-cols-4 p-1 rounded-xl bg-line">
        {SECTIONS.map((s) => (
          <Link
            key={s.value}
            {...tab(s.value, lang)}
            aria-current={s.value === section ? 'page' : undefined}
            className={`flex items-center justify-center min-h-11 rounded-lg text-sm sm:text-[15px] font-semibold transition-colors ${
              s.value === section ? 'bg-navy text-white' : 'text-muted hover:text-navy'
            }`}
          >
            {s.label}
          </Link>
        ))}
      </nav>

      <div className="mt-5 mb-5 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-muted">{ABOUT[section][lang]}</p>
        <nav aria-label="Language" className="flex shrink-0 gap-2">
          {LANGUAGES.map((l) => (
            <Link
              key={l.value}
              {...tab(section, l.value)}
              aria-current={l.value === lang ? 'page' : undefined}
              className={`inline-flex items-center min-h-10 px-4 rounded-lg border text-sm font-semibold transition-colors ${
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

      {mixed ? (
        <>
          <SampleOrders lang={lang} />
          <div className="mt-3 space-y-3">
            {list.map((q, i) => (
              <Question key={q.id} number={i + 1} question={q} lang={lang} showModule />
            ))}
          </div>
        </>
      ) : (
        MODULES.map((m) => {
          const own = list.filter((q) => q.module === m.slug)
          if (own.length === 0) return null
          return (
            <section key={m.slug} className="mt-8 first-of-type:mt-0">
              <h2 className="font-semibold text-lg text-navy mb-3">{m.name}</h2>
              <div className="space-y-3">
                {own.map((q, i) => (
                  <Question key={q.id} number={i + 1} question={q} lang={lang} showModule={false} />
                ))}
              </div>
            </section>
          )
        })
      )}
    </>
  )
}
