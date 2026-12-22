import type { Metadata } from 'next'
import Link from 'next/link'
import { Icon, LoadError } from '@/components/ui'
import { firstName } from '@/lib/auth/names'
import { requireUser } from '@/lib/auth/require-user'

export const metadata: Metadata = { title: 'Dashboard' }

const SECTIONS = [
  {
    icon: 'menu_book',
    iconBg: 'bg-[#dae2fd]',
    iconColor: 'text-[#00236f]',
    title: 'Notes',
    subtitle: 'Hindi and English',
    href: '/notes',
  },
  {
    icon: 'quiz',
    iconBg: 'bg-[#d8f3dc]',
    iconColor: 'text-[#004a31]',
    title: 'MCQ Practice',
    subtitle: 'Module-wise questions',
    href: '/mcq',
  },
  {
    icon: 'play_circle',
    iconBg: 'bg-[#fff3e0]',
    iconColor: 'text-[#e65100]',
    title: 'Video Lectures',
    subtitle: 'Free during launch',
    href: '/videos',
  },
]

export default async function DashboardPage() {
  const { supabase, user } = await requireUser()
  const [notes, done, answered, correct] = await Promise.all([
    supabase.from('notes').select('id', { count: 'exact', head: true }),
    supabase.from('note_progress').select('note_id', { count: 'exact', head: true }),
    supabase.from('mcq_answers').select('mcq_id', { count: 'exact', head: true }),
    supabase
      .from('mcq_answers')
      .select('mcq_id', { count: 'exact', head: true })
      .eq('is_correct', true),
  ])
  const failed = [notes, done, answered, correct].some((r) => r.error)
  const name = firstName(user.user_metadata?.full_name || user.user_metadata?.name)

  const stats = [
    { label: 'Notes completed', value: `${done.count ?? 0}/${notes.count ?? 0}` },
    { label: 'MCQs answered', value: `${answered.count ?? 0}` },
    { label: 'MCQs correct', value: `${correct.count ?? 0}` },
  ]

  return (
    <div className="p-6 md:p-8 max-w-5xl space-y-8">
      <div>
        <h1 className="text-[#00236f] font-bold text-[28px]">
          {name ? `Welcome, ${name}` : 'Welcome'}
        </h1>
        <p className="text-[#444651] text-sm mt-1">Continue your data career preparation.</p>
      </div>

      <section aria-label="Sections" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {SECTIONS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="bg-white rounded-xl p-5 border border-[#e2e7ff] shadow-sm hover:shadow-md hover:border-[#0051d5]/30 transition-all flex sm:flex-col items-center sm:items-start gap-4 sm:gap-3"
          >
            <div
              className={`w-10 h-10 shrink-0 rounded-lg flex items-center justify-center ${item.iconBg}`}
            >
              <Icon name={item.icon} className={`${item.iconColor} text-[22px]`} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#131b2e]">{item.title}</h2>
              <p className="text-xs text-[#444651]">{item.subtitle}</p>
            </div>
          </Link>
        ))}
      </section>

      <section>
        <h2 className="text-[#131b2e] font-semibold text-base mb-3">Your progress</h2>
        {failed ? (
          <LoadError />
        ) : (
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-xl p-4 border border-[#e2e7ff] shadow-sm"
              >
                <dt className="text-xs text-[#444651] font-medium">{stat.label}</dt>
                <dd className="text-[#00236f] font-bold text-[28px] mt-1">{stat.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>
    </div>
  )
}
