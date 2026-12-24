import type { Metadata } from 'next'
import { EmptyState, FIT_SCREEN, LoadError, Page } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import InterviewPrep from './InterviewPrep'

export const metadata: Metadata = { title: 'Interview Preparation' }

export default async function InterviewPage() {
  const { supabase, user } = await requireUser()
  const { data: questions, error } = await supabase
    .from('interview_questions')
    .select(
      `id, section, module,
      first_question_en, first_question_hi, first_answer_en, first_answer_hi, first_code, first_hint_en, first_hint_hi,
      question_en, question_hi, answer_en, answer_hi, code, hint_en, hint_hi`
    )
    .eq('is_published', true)
    .order('position')

  return (
    <Page narrow className={FIT_SCREEN}>
      <h1 className="font-semibold text-[22px] lg:text-[26px] leading-tight tracking-tight text-navy">
        Interview Preparation
      </h1>
      <p className="hidden sm:block text-muted mt-1">
        A direct question first, then the interviewer’s next question. Just like a real interview.
      </p>
      {error ? (
        <LoadError />
      ) : questions.length === 0 ? (
        <EmptyState icon="work" title="Interview questions are coming soon">
          Until then, revise with the notes.
        </EmptyState>
      ) : (
        <InterviewPrep questions={questions} userId={user.id} />
      )}
    </Page>
  )
}
