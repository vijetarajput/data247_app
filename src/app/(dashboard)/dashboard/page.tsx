'use client'

import Link from 'next/link'
import { SUBJECTS, getAllLessons } from '@/lib/demo/courses'
import { useDemoProgress } from '@/lib/demo/progress'
import { firstName, useCurrentUser } from '@/lib/auth/use-current-user'

/* ---------- Data ---------- */

const QUICK_ACCESS = [
  {
    icon: 'menu_book',
    iconBg: 'bg-[#dae2fd]',
    iconColor: 'text-[#00236f]',
    title: 'Notes & Videos',
    subtitle: 'Study materials',
    href: '/learning',
  },
  {
    icon: 'terminal',
    iconBg: 'bg-[#d8f3dc]',
    iconColor: 'text-[#004a31]',
    title: 'Practice MCQs',
    subtitle: '500+ questions',
    href: '/practice',
  },
  {
    icon: 'quiz',
    iconBg: 'bg-[#fff3e0]',
    iconColor: 'text-[#e65100]',
    title: 'Interview Prep',
    subtitle: 'HR & Technical',
    href: '/interview-prep',
  },
  {
    icon: 'group',
    iconBg: 'bg-[#ede7f6]',
    iconColor: 'text-[#6200ea]',
    title: 'Find a Tutor',
    subtitle: 'Book a session',
    href: '/tutors',
  },
]

/* ---------- Components ---------- */

function Icon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>
      {name}
    </span>
  )
}

/* ---------- Page ---------- */

export default function DashboardPage() {
  const { ready, completedFor } = useDemoProgress()
  const currentUser = useCurrentUser()
  const name = currentUser.status === 'signed-in' ? firstName(currentUser.user.name) : null

  const rows = SUBJECTS.map((subject) => {
    const lessons = getAllLessons(subject)
    const done = lessons.filter((l) => completedFor(subject.slug).includes(l.slug)).length
    return { subject, lessons, done }
  })
  const totalLessons = rows.reduce((n, r) => n + r.lessons.length, 0)
  const totalDone = ready ? rows.reduce((n, r) => n + r.done, 0) : 0
  const coursesDone = ready ? rows.filter((r) => r.done === r.lessons.length).length : 0

  // Never recommend a finished course: prefer one in progress, otherwise the
  // next unfinished one. `null` means every course is complete.
  const unfinished = rows.filter((r) => !ready || r.done < r.lessons.length)
  const current = unfinished.find((r) => ready && r.done > 0) ?? unfinished[0] ?? null
  const currentNext = current
    ? (current.lessons.find((l) => !completedFor(current.subject.slug).includes(l.slug)) ??
      current.lessons[0])
    : null
  const currentPct =
    current && ready ? Math.round((current.done / current.lessons.length) * 100) : 0

  const stats = [
    {
      label: 'Lessons Completed',
      icon: 'check_circle',
      iconBg: 'bg-[#d8f3dc]',
      iconColor: 'text-[#004a31]',
      value: `${totalDone}/${totalLessons}`,
      subtext: 'Across all courses',
    },
    {
      label: 'Courses Completed',
      icon: 'workspace_premium',
      iconBg: 'bg-[#dae2fd]',
      iconColor: 'text-[#00236f]',
      value: `${coursesDone}/${SUBJECTS.length}`,
      subtext: 'Data Analytics track',
    },
  ]

  return (
    <div className="p-6 md:p-8 max-w-5xl space-y-8">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-[#00236f] font-bold text-[28px]">
            {name ? `Welcome back, ${name} 👋` : 'Welcome back 👋'}
          </h1>
          <p className="text-[#444651] text-sm mt-1">Continue your Data Analytics preparation</p>
        </div>
        <button
          type="button"
          aria-label="Notifications"
          className="w-9 h-9 shrink-0 rounded-lg border border-[#e2e7ff] bg-white flex items-center justify-center hover:bg-[#f2f3ff] cursor-pointer transition-colors"
        >
          <Icon name="notifications" className="text-[#444651] text-[20px]" />
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl p-4 border border-[#e2e7ff] shadow-sm"
          >
            <div className="flex justify-between items-start">
              <p className="text-xs text-[#444651] font-medium">{stat.label}</p>
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${stat.iconBg}`}
              >
                <Icon name={stat.icon} className={`${stat.iconColor} text-[18px]`} />
              </div>
            </div>
            <p className="text-[#00236f] font-bold text-[28px] mt-2">{stat.value}</p>
            <p className="text-xs text-[#757682] mt-0.5">{stat.subtext}</p>
          </div>
        ))}
      </div>

      {/* Continue learning */}
      <section>
        <h2 className="text-[#131b2e] font-semibold text-base mb-3">Continue Learning</h2>
        {current && currentNext ? (
          <div className="bg-white rounded-xl p-5 border border-[#e2e7ff] shadow-sm flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-[#dae2fd] flex items-center justify-center">
                <Icon name={current.subject.icon} className="text-[#00236f] text-[26px]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[#00236f] font-semibold text-sm">{current.subject.name}</p>
                <p className="text-xs text-[#444651] mt-0.5 truncate">Next: {currentNext.title}</p>
                <div className="mt-3 w-full h-1.5 bg-[#e2e7ff] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0051d5] rounded-full"
                    style={{ width: `${currentPct}%` }}
                  />
                </div>
                <p className="text-xs text-[#757682] mt-1">{currentPct}% complete</p>
              </div>
            </div>
            <Link
              href={`/learning/${current.subject.slug}/${currentNext.slug}`}
              className="shrink-0 text-center bg-[#00236f] text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-[#1e3a8a] transition-colors"
            >
              Continue →
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl p-5 border border-[#e2e7ff] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-[#d8f3dc] flex items-center justify-center">
                <Icon name="workspace_premium" className="text-[#004a31] text-[26px]" />
              </div>
              <div>
                <p className="text-[#00236f] font-semibold text-sm">All courses completed 🎉</p>
                <p className="text-xs text-[#444651] mt-0.5">
                  Great work! You can revisit any lesson at any time.
                </p>
              </div>
            </div>
            <Link
              href="/learning"
              className="shrink-0 text-center bg-[#00236f] text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-[#1e3a8a] transition-colors"
            >
              Review Courses →
            </Link>
          </div>
        )}
      </section>

      {/* Quick access */}
      <section>
        <h2 className="text-[#131b2e] font-semibold text-base mb-3">Quick Access</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {QUICK_ACCESS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="bg-white rounded-xl p-5 border border-[#e2e7ff] shadow-sm hover:shadow-md hover:border-[#0051d5]/30 transition-all cursor-pointer flex flex-col gap-3"
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.iconBg}`}
              >
                <Icon name={item.icon} className={`${item.iconColor} text-[22px]`} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#131b2e]">{item.title}</p>
                <p className="text-xs text-[#444651]">{item.subtitle}</p>
              </div>
              <span className="text-[#0051d5] text-xs font-medium mt-auto">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent activity */}
      <section>
        <h2 className="text-[#131b2e] font-semibold text-base mb-3">Recent Activity</h2>
        <div className="bg-white rounded-xl p-8 border border-[#e2e7ff] text-center flex flex-col items-center">
          <Icon name="history" className="text-[#c5c5d3] text-[40px]" />
          <p className="text-[#444651] text-sm font-medium mt-2">No activity yet</p>
          <p className="text-xs text-[#757682] mt-1">Start practicing to see your progress here</p>
          <Link
            href="/practice"
            className="bg-[#00236f] text-white text-xs font-semibold px-4 py-2 rounded-lg mt-4 hover:bg-[#1e3a8a] transition-colors"
          >
            Start Practicing →
          </Link>
        </div>
      </section>
    </div>
  )
}
