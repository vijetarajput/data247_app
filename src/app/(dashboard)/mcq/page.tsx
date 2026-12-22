import type { Metadata } from 'next'
import { LoadError, ModuleCard, PageHeader } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import { MODULES } from '@/lib/modules'

export const metadata: Metadata = { title: 'MCQ Practice' }

export default async function McqPage() {
  const { supabase } = await requireUser()
  const counts = await Promise.all(
    MODULES.map((m) =>
      supabase.from('mcqs').select('id', { count: 'exact', head: true }).eq('module', m.slug)
    )
  )

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <PageHeader title="MCQ Practice" subtitle="Pick a module and test what you have learnt." />
      {counts.some((c) => c.error) ? (
        <LoadError />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    <span className="text-[#757682]">Coming soon</span>
                  )
                }
              />
            )
          })}
        </div>
      )}
    </div>
  )
}
