import Link from 'next/link'
import { CARD, LoadError, PageHeader, TEXT_LINK } from '@/components/ui'
import { requireAdmin } from '@/lib/auth/require-user'
import { MODULES } from '@/lib/modules'
import UsageDashboard, { type Usage } from './UsageDashboard'

const CONTENT = [
  { table: 'mcqs', title: 'MCQs', href: '/admin/mcqs' },
  { table: 'video_lectures', title: 'Videos', href: '/admin/videos' },
  { table: 'notes', title: 'Notes', href: '/admin/notes' },
]

export default async function AdminHomePage() {
  const { supabase } = await requireAdmin()
  const [usage, content] = await Promise.all([
    supabase.rpc('admin_dashboard'),
    Promise.all(
      MODULES.map(async (module) => ({
        module,
        counts: await Promise.all(
          CONTENT.map((c) =>
            supabase
              .from(c.table)
              .select('id', { count: 'exact', head: true })
              .eq('module', module.slug)
              .eq('is_published', true)
          )
        ),
      }))
    ),
  ])

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Who is learning, and what they use most." />
      {usage.error ? <LoadError /> : <UsageDashboard usage={usage.data as Usage} />}

      <section className={`${CARD} p-5 sm:p-6 mt-5`}>
        <h2 className="font-semibold text-lg text-navy">Published content</h2>
        <p className="text-sm text-muted mt-0.5">What learners can see now.</p>
        {content.some((row) => row.counts.some((c) => c.error)) ? (
          <p role="alert" className="text-bad mt-4">
            We could not load these numbers. Please refresh and try again.
          </p>
        ) : (
          <table className="w-full mt-4 text-[15px] tabular-nums">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="py-2 text-left font-medium text-muted">
                  Module
                </th>
                {CONTENT.map((c) => (
                  <th key={c.href} scope="col" className="py-2 text-right">
                    <Link href={c.href} className={TEXT_LINK}>
                      {c.title}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {content.map(({ module, counts }) => (
                <tr key={module.slug}>
                  <th scope="row" className="py-2.5 text-left font-medium">
                    {module.name}
                  </th>
                  {counts.map((c, i) => (
                    <td key={CONTENT[i].href} className="py-2.5 text-right font-semibold">
                      {c.count ?? 0}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  )
}
