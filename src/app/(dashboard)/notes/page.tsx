import type { Metadata } from 'next'
import { LoadError, Page, PageHeader } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import NotesByLanguage from './NotesByLanguage'

export const metadata: Metadata = { title: 'Notes' }

export default async function NotesPage() {
  const { supabase } = await requireUser()
  const [notes, progress] = await Promise.all([
    supabase.from('notes').select('id, module, language').eq('is_published', true),
    supabase.from('note_progress').select('note_id'),
  ])
  const done = new Set(progress.data?.map((p) => p.note_id))

  return (
    <Page>
      <PageHeader title="Notes" subtitle="Pick a language, then a module." />
      {notes.error || progress.error ? (
        <LoadError />
      ) : (
        <NotesByLanguage
          notes={notes.data.map((n) => ({
            module: n.module,
            language: n.language,
            done: done.has(n.id),
          }))}
        />
      )}
    </Page>
  )
}
