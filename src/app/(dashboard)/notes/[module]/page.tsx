import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BackLink, EmptyState, Icon, LoadError, PageHeader } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import { getModule, LANGUAGES, parseLanguage } from '@/lib/modules'

type Props = {
  params: Promise<{ module: string }>
  searchParams: Promise<{ lang?: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `${getModule((await params).module)?.name ?? ''} Notes` }
}

export default async function ModuleNotesPage({ params, searchParams }: Props) {
  const mod = getModule((await params).module)
  if (!mod) notFound()

  const lang = parseLanguage((await searchParams).lang)
  const language = LANGUAGES.find((l) => l.value === lang)!.label
  const other = LANGUAGES.find((l) => l.value !== lang)!

  const { supabase } = await requireUser()
  const [notes, progress] = await Promise.all([
    supabase
      .from('notes')
      .select('id, title')
      .eq('module', mod.slug)
      .eq('language', lang)
      .order('position'),
    supabase.from('note_progress').select('note_id'),
  ])
  const done = new Set(progress.data?.map((p) => p.note_id))

  return (
    <div className="p-6 md:p-8 max-w-3xl">
      <BackLink href={`/notes?lang=${lang}`}>All notes</BackLink>
      <PageHeader title={`${mod.name} Notes`} subtitle={`${language} · ${mod.tagline}`} />

      {notes.error || progress.error ? (
        <LoadError />
      ) : notes.data.length === 0 ? (
        <EmptyState icon="menu_book" title={`${language} notes are coming soon`}>
          <Link
            href={`/notes/${mod.slug}?lang=${other.value}`}
            className="text-[#0051d5] font-medium hover:underline"
          >
            Check {mod.name} notes in {other.label}
          </Link>
        </EmptyState>
      ) : (
        <ol className="bg-white rounded-xl border border-[#e2e7ff] shadow-sm divide-y divide-[#e2e7ff]">
          {notes.data.map((note, i) => (
            <li key={note.id}>
              <Link
                href={`/notes/${mod.slug}/${note.id}`}
                className="flex items-center gap-4 p-4 hover:bg-[#f2f3ff] transition-colors"
              >
                <span className="w-7 shrink-0 text-center text-xs font-semibold text-[#757682]">
                  {i + 1}
                </span>
                <span className="flex-1 min-w-0 text-sm font-medium text-[#131b2e]">
                  {note.title}
                </span>
                {done.has(note.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#004a31]">
                    <Icon name="check_circle" className="text-[18px]" />
                    Done
                  </span>
                )}
                <Icon name="chevron_right" className="text-[#757682] text-[20px]" />
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
