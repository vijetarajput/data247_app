import type { Metadata } from 'next'
import { EmptyState, LoadError, Page, PageHeader } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import InterviewPrep from './InterviewPrep'

export const metadata: Metadata = { title: 'Interview Preparation' }

export default async function InterviewPage() {
  const { supabase } = await requireUser()
  const { data: questions, error } = await supabase
    .from('interview_questions')
    .select('id, section, module, question_en, question_hi, answer_en, answer_hi, code')
    .eq('is_published', true)
    .order('position')

  return (
    <Page narrow>
      <PageHeader
        title="Interview Preparation"
        subtitle="Say your answer out loud first. Then open the question and check."
      />
      {error ? (
        <LoadError />
      ) : questions.length === 0 ? (
        <EmptyState icon="work" title="Interview questions are coming soon">
          Until then, revise with the notes.
        </EmptyState>
      ) : (
        <InterviewPrep questions={questions} />
      )}
    </Page>
  )
}
