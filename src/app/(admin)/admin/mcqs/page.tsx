import { LoadError } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import { fetchAll } from '@/lib/supabase/fetch-all'
import McqManager, { type McqItem } from './McqManager'

export default async function AdminMcqsPage() {
  const { supabase } = await requireUser()
  const { data, error } = await fetchAll<McqItem>((from, to) =>
    supabase
      .from('mcqs')
      .select('id, module, topic, difficulty, question, correct_answer, is_published')
      .order('created_at')
      .order('id')
      .range(from, to)
  )
  return error ? <LoadError /> : <McqManager items={data} />
}
