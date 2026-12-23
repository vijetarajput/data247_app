import type { Metadata } from 'next'
import { LoadError, ModuleCard, Page, PageHeader } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import { MODULES } from '@/lib/modules'

export const metadata: Metadata = { title: 'MCQ Practice' }

export default async function McqPage() {
  const { supabase } = await requireUser()
  const counts = await Promise.all(
    MODULES.map((m) =>
      supabase
        .from('mcqs')
        .select('id', { count: 'exact', head: true })
        .eq('module', m.slug)
        .eq('is_published', true)
    )
  )

  return (
    <Page>
      <PageHeader title="MCQ Practice" subtitle="Pick a module and test what you have learnt." />
      {counts.some((c) => c.error) ? (
        <LoadError />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {MODULES.map((module, i) => {
            const count = counts[i].count ?? 0
            return (
              <ModuleCard
                key={module.slug}
                module={module}
                href={`/mcq/${module.slug}`}
                status={
                  count > 0 ? (
                    `${count} ${count === 1 ? 'question' : 'questions'}`
                  ) : (
                    <span className="text-faint">Coming soon</span>
                  )
                }
              />
            )
          })}
        </div>
      )}
    </Page>
  )
}
