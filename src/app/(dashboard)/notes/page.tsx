import type { Metadata } from 'next'
import Link from 'next/link'
import { LoadError, ModuleCard, PageHeader } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import { LANGUAGES, MODULES, parseLanguage } from '@/lib/modules'

export const metadata: Metadata = { title: 'Notes' }

export default async function NotesPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const lang = parseLanguage((await searchParams).lang)
  const { supabase } = await requireUser()
  const { data: notes, error } = await supabase.from('notes').select('module').eq('language', lang)

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <PageHeader title="Notes" subtitle="Pick a language, then a module." />

      <nav aria-label="Language" className="flex gap-2 mb-2">
        {LANGUAGES.map((l) => (
          <Link
            key={l.value}
            href={`/notes?lang=${l.value}`}
            aria-current={l.value === lang ? 'page' : undefined}
            className={`text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors ${
              l.value === lang
                ? 'bg-[#00236f] text-white'
                : 'bg-white border border-[#e2e7ff] text-[#444651] hover:bg-[#f2f3ff]'
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <p className="text-xs text-[#757682] mb-6">
        {lang === 'hi'
          ? 'Hindi notes are written in Hinglish (Hindi in English letters).'
          : 'Notes written in English.'}
      </p>

      {error ? (
        <LoadError />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MODULES.map((module) => {
            const count = notes.filter((n) => n.module === module.slug).length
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
      )}
    </div>
  )
}
