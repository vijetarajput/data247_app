'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ModuleCard } from '@/components/ui'
import { LANGUAGES, MODULES, parseLanguage } from '@/lib/modules'

/** Holds the counts for both languages, so switching does not wait for the server. */
export default function NotesByLanguage({
  notes,
}: {
  notes: { module: string; language: string }[]
}) {
  const lang = parseLanguage(useSearchParams().get('lang') ?? undefined)

  return (
    <>
      <nav aria-label="Language" className="flex gap-2 mb-2">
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
              className={`text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors ${
                l.value === lang
                  ? 'bg-[#00236f] text-white'
                  : 'bg-white border border-[#e2e7ff] text-[#444651] hover:bg-[#f2f3ff]'
              }`}
            >
              {l.label}
            </Link>
          )
        })}
      </nav>
      <p className="text-xs text-[#757682] mb-6">
        {lang === 'hi'
          ? 'Hindi notes are written in Hinglish (Hindi in English letters).'
          : 'Notes written in English.'}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MODULES.map((module) => {
          const count = notes.filter(
            (n) => n.module === module.slug && n.language === lang
          ).length
          return (
            <ModuleCard
              key={module.slug}
              module={module}
              href={`/notes/${module.slug}?lang=${lang}`}
              status={
                count > 0 ? (
                  `${count} ${count === 1 ? 'note' : 'notes'}`
                ) : (
                  <span className="text-[#757682]">Coming soon</span>
                )
              }
            />
          )
        })}
      </div>
    </>
  )
}
