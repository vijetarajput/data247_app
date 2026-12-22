import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BackLink, EmptyState, LoadError, PageHeader } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import { getModule } from '@/lib/modules'
import Practice from './Practice'

const LEVEL_ORDER = ['Beginner', 'Intermediate', 'Advanced']

type Props = { params: Promise<{ module: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `${getModule((await params).module)?.name ?? ''} MCQs` }
}

export default async function ModuleMcqPage({ params }: Props) {
  const mod = getModule((await params).module)
  if (!mod) notFound()

  const { supabase } = await requireUser()
  const { data: questions, error } = await supabase
    .from('mcqs')
    .select(
      'id, topic, difficulty, question, option_a, option_b, option_c, option_d, correct_answer, explanation'
    )
    .eq('module', mod.slug)
    .order('created_at')
    .order('id')

  // Easier questions first.
  questions?.sort(
    (a, b) => LEVEL_ORDER.indexOf(a.difficulty) - LEVEL_ORDER.indexOf(b.difficulty)
  )

  return (
    <div className="p-6 md:p-8 max-w-3xl">
      <BackLink href="/mcq">All modules</BackLink>
      <PageHeader title={`${mod.name} MCQs`} subtitle={mod.tagline} />
      {error ? (
        <LoadError />
      ) : questions.length === 0 ? (
        <EmptyState icon="quiz" title={`${mod.name} questions are coming soon`}>
          Until then,{' '}
          <Link href="/notes" className="text-[#0051d5] font-medium hover:underline">
            read the notes
          </Link>
          .
        </EmptyState>
      ) : (
        <Practice questions={questions} />
      )}
    </div>
  )
}
