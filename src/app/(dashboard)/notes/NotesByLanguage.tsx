'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ModuleCard } from '@/components/ui'
import { LANGUAGES, MODULES, parseLanguage } from '@/lib/modules'

/** Holds the counts for both languages, so switching does not wait for the server. */
export default function NotesByLanguage({
  notes,
}: {
  notes: { module: string; language: string; done: boolean }[]
}) {
  const lang = parseLanguage(useSearchParams().get('lang') ?? undefined)

  const other = LANGUAGES.find((l) => l.value !== lang)!

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-6">
        <nav aria-label="Language" className="inline-flex p-1 rounded-xl bg-line">
          {LANGUAGES.map((l) => {
            const href = `/notes?lang=${l.value}`
            return (
              <Link
                key={l.value}
                href={href}
                prefetch={false}
                onNavigate={(e) => {
                  e.preventDefault()
                  window.history.replaceState(null, '', href)
                }}
                aria-current={l.value === lang ? 'page' : undefined}
                className={`inline-flex items-center min-h-11 px-6 rounded-lg text-[15px] font-semibold transition-colors ${
                  l.value === lang ? 'bg-navy text-white' : 'text-muted hover:text-navy'
                }`}
              >
                {l.label}
              </Link>
            )
          })}
        </nav>
        <p className="text-sm text-muted">
          {lang === 'hi'
            ? 'Hindi notes are written in Hinglish (Hindi in English letters).'
            : 'Notes written in English.'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {MODULES.map((module) => {
          const list = notes.filter((n) => n.module === module.slug && n.language === lang)
          const inOther = notes.some((n) => n.module === module.slug && n.language === other.value)
          const useOther = list.length === 0 && inOther
          const done = list.filter((n) => n.done).length
          return (
            <ModuleCard
              key={module.slug}
              module={module}
              href={`/notes/${module.slug}?lang=${useOther ? other.value : lang}`}
              progress={{ done, total: list.length }}
              status={
                useOther ? (
                  `Available in ${other.label}`
                ) : list.length === 0 ? (
                  <span className="text-faint">Coming soon</span>
                ) : done > 0 ? (
                  `${done} of ${list.length} notes done`
                ) : (
                  `${list.length} ${list.length === 1 ? 'note' : 'notes'}`
                )
              }
            />
          )
        })}
      </div>
    </>
  )
}
