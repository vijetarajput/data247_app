import type { Metadata } from 'next'
import { LoadError, PageHeader } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import NotesByLanguage from './NotesByLanguage'

export const metadata: Metadata = { title: 'Notes' }

export default async function NotesPage() {
  const { supabase } = await requireUser()
  const { data: notes, error } = await supabase.from('notes').select('module, language')

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <PageHeader title="Notes" subtitle="Pick a language, then a module." />
      {error ? <LoadError /> : <NotesByLanguage notes={notes} />}
    </div>
  )
}
