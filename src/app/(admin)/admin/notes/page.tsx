import { LoadError } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import NoteManager from './NoteManager'

export default async function AdminNotesPage() {
  const { supabase } = await requireUser()
  const { data, error } = await supabase
    .from('notes')
    .select('id, module, language, position, title, storage_path, is_published')
    .order('position')
  return error ? <LoadError /> : <NoteManager items={data} />
}
