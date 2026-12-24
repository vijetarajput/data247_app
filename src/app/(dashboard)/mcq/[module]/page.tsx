import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BackLink, EmptyState, FIT_SCREEN, LoadError, Page, TEXT_LINK } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import { getModule } from '@/lib/modules'
import McqTest from './McqTest'

const LEVEL_ORDER = ['Beginner', 'Intermediate', 'Advanced']

type Props = { params: Promise<{ module: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `${getModule((await params).module)?.name ?? ''} MCQs` }
}

export default async function ModuleMcqPage({ params }: Props) {
  const mod = getModule((await params).module)
  if (!mod) notFound()

  const { supabase, user } = await requireUser()
  const { data: questions, error } = await supabase
    .from('mcqs')
    // The answers are left out. The test asks for them after the learner submits.
    .select('id, topic, difficulty, question, option_a, option_b, option_c, option_d')
    .eq('module', mod.slug)
    .eq('is_published', true)
    .order('created_at')
    .order('id')

  // Easier questions first.
  questions?.sort((a, b) => LEVEL_ORDER.indexOf(a.difficulty) - LEVEL_ORDER.indexOf(b.difficulty))

  return (
    <Page narrow className={FIT_SCREEN}>
      <div className="flex items-center justify-between gap-4">
        <BackLink href="/mcq">All modules</BackLink>
        <h1 className="font-semibold text-xl leading-tight tracking-tight text-navy mb-2">
          {mod.name} MCQs
        </h1>
      </div>
      {error ? (
        <LoadError />
      ) : questions.length === 0 ? (
        <EmptyState icon="quiz" title={`${mod.name} questions are coming soon`}>
          Until then,{' '}
          <Link href="/notes" className={TEXT_LINK}>
            read the notes
          </Link>
          .
        </EmptyState>
      ) : (
        <McqTest questions={questions} moduleSlug={mod.slug} userId={user.id} />
      )}
    </Page>
  )
}
