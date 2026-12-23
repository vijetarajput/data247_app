import Link from 'next/link'
import { CARD, Icon, LoadError, PageHeader } from '@/components/ui'
import { requireAdmin } from '@/lib/auth/require-user'
import { MODULES } from '@/lib/modules'

const SECTIONS = [
  { table: 'mcqs', title: 'MCQs', action: 'Upload from Excel', icon: 'quiz', href: '/admin/mcqs' },
  {
    table: 'video_lectures',
    title: 'Videos',
    action: 'Add a YouTube video',
    icon: 'play_circle',
    href: '/admin/videos',
  },
  { table: 'notes', title: 'Notes', action: 'Add a PDF', icon: 'menu_book', href: '/admin/notes' },
]

export default async function AdminHomePage() {
  const { supabase } = await requireAdmin()
  const sections = await Promise.all(
    SECTIONS.map(async (section) => ({
      ...section,
      counts: await Promise.all(
        MODULES.map((m) =>
          supabase
            .from(section.table)
            .select('id', { count: 'exact', head: true })
            .eq('module', m.slug)
            .eq('is_published', true)
        )
      ),
    }))
  )

  return (
    <>
      <PageHeader title="Admin home" subtitle="What learners can see now, and where to add more." />
      {sections.some((s) => s.counts.some((c) => c.error)) ? (
        <LoadError />
      ) : (
        <div className="grid md:grid-cols-3 gap-5">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className={`${CARD} p-6 flex flex-col hover:border-azure transition-colors`}
            >
              <h2 className="flex items-center gap-2 font-bold text-lg text-navy">
                <Icon name={section.icon} className="text-azure" />
                {section.title}
              </h2>
              <p className="mt-3 font-bold text-[34px] leading-none text-navy">
                {section.counts.reduce((sum, c) => sum + (c.count ?? 0), 0)}
              </p>
              <dl className="mt-4 divide-y divide-line">
                {MODULES.map((m, i) => (
                  <div key={m.slug} className="flex justify-between py-2 text-[15px]">
                    <dt className="text-muted">{m.name}</dt>
                    <dd className="font-semibold">{section.counts[i].count ?? 0}</dd>
                  </div>
                ))}
              </dl>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-azure">
                {section.action}
                <Icon name="chevron_right" className="text-[20px]" />
              </span>
            </Link>
          ))}
        </div>
      )}
    </>
  )
}
