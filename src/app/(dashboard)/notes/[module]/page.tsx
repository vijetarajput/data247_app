import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  BackLink,
  CARD,
  EmptyState,
  Icon,
  LoadError,
  ModuleHeader,
  Page,
  ProgressBar,
  TEXT_LINK,
} from '@/components/ui'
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
      .eq('is_published', true)
      .eq('language', lang)
      .order('position'),
    supabase.from('note_progress').select('note_id'),
  ])
  const done = new Set(progress.data?.map((p) => p.note_id))
  const list = notes.data ?? []
  const doneCount = list.filter((n) => done.has(n.id)).length
  const nextId = list.find((n) => !done.has(n.id))?.id

  return (
    <Page>
      <BackLink href={`/notes?lang=${lang}`}>All notes</BackLink>
      <ModuleHeader
        module={mod}
        title={`${mod.name} notes`}
        subtitle={`${language} · ${mod.tagline}`}
      >
        {list.length > 0 && !progress.error && (
          <div className="mt-5 flex items-center gap-4">
            <ProgressBar
              value={doneCount}
              total={list.length}
              label={`${mod.name} notes completed`}
              className="flex-1"
            />
            <p className="text-sm font-semibold text-muted">
              {doneCount} of {list.length} done
            </p>
          </div>
        )}
      </ModuleHeader>

      {notes.error || progress.error ? (
        <LoadError />
      ) : list.length === 0 ? (
        <EmptyState icon="menu_book" title={`${language} notes are coming soon`}>
          <Link href={`/notes/${mod.slug}?lang=${other.value}`} className={TEXT_LINK}>
            Check {mod.name} notes in {other.label}
          </Link>
        </EmptyState>
      ) : (
        <ol className={`${CARD} overflow-hidden divide-y divide-line`}>
          {list.map((note, i) => {
            const isDone = done.has(note.id)
            const isNext = note.id === nextId
            return (
              <li key={note.id}>
                <Link
                  href={`/notes/${mod.slug}/${note.id}`}
                  className={`flex items-center gap-4 px-4 sm:px-6 py-4 transition-colors ${
                    isNext ? 'bg-azure-soft' : 'hover:bg-ground'
                  }`}
                >
                  <span
                    className={`w-9 h-9 shrink-0 rounded-lg flex items-center justify-center text-sm font-semibold ${
                      isDone
                        ? 'bg-azure-soft text-azure'
                        : isNext
                          ? 'bg-azure text-white'
                          : 'bg-ground text-muted'
                    }`}
                  >
                    {isDone ? <Icon name="check" className="text-[22px]" /> : i + 1}
                  </span>
                  <span className="flex-1 min-w-0 font-semibold">{note.title}</span>
                  {isDone && <span className="text-sm font-semibold text-azure">Done</span>}
                  {isNext && (
                    <span className="text-sm font-bold text-azure">
                      {doneCount > 0 ? 'Up next' : 'Start here'}
                    </span>
                  )}
                  <Icon name="chevron_right" className="text-faint text-[22px]" />
                </Link>
              </li>
            )
          })}
        </ol>
      )}
    </Page>
  )
}
