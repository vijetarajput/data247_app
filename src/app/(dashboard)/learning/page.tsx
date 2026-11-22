'use client'

import Link from 'next/link'
import {
  COMING_SOON_SUBJECTS,
  SUBJECTS,
  countLessons,
  getAllLessons,
  type Subject,
} from '@/lib/demo/courses'
import { useDemoProgress } from '@/lib/demo/progress'
import { ComingSoonBadge, DemoNote, Icon, ProgressBar } from './_components'

function SubjectCard({
  subject,
  completed,
  ready,
}: {
  subject: Subject
  completed: string[]
  ready: boolean
}) {
  const lessons = getAllLessons(subject)
  const total = lessons.length
  const done = lessons.filter((l) => completed.includes(l.slug)).length
  const pct = total ? Math.round((done / total) * 100) : 0
  const started = ready && done > 0
  const finished = ready && done === total
  const firstOpen = lessons.find((l) => !completed.includes(l.slug)) ?? lessons[0]
  const href = started && !finished
    ? `/learning/${subject.slug}/${firstOpen.slug}`
    : `/learning/${subject.slug}`

  return (
    <div className="bg-white rounded-xl border border-[#e2e7ff] shadow-sm hover:shadow-md hover:border-[#0051d5]/30 transition-all overflow-hidden flex flex-col">
      <div className="p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${subject.iconBg}`}
            >
              <Icon name={subject.icon} className={subject.iconColor} />
            </div>
            <h2 className="text-[#00236f] font-semibold text-base truncate">{subject.name}</h2>
          </div>
          <span
            className={`text-[10px] font-medium px-2 py-0.5 rounded-full whitespace-nowrap ${
              finished
                ? 'bg-[#d8f3dc] text-[#004a31]'
                : started
                  ? 'bg-[#dae2fd] text-[#0051d5]'
                  : 'bg-[#f2f3ff] text-[#757682]'
            }`}
          >
            {finished ? 'Completed' : started ? 'In Progress' : 'Not Started'}
          </span>
        </div>

        <p className="mt-2 text-xs text-[#444651]">{subject.tagline}</p>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#757682]">
          <span className="flex items-center gap-1">
            <Icon name="play_lesson" className="text-[14px]" />
            {countLessons(subject)} lessons
          </span>
          <span className="flex items-center gap-1">
            <Icon name="folder_open" className="text-[14px]" />
            {subject.modules.length} modules
          </span>
        </div>
      </div>

      <div className="px-5 pb-3 mt-auto">
        <p className="text-[10px] text-[#757682] mb-1">
          {ready ? `${done} of ${total} lessons · ${pct}% complete` : `${total} lessons`}
        </p>
        <ProgressBar value={ready ? pct : 0} label={`${subject.name} progress`} />
      </div>

      <div className="px-5 py-3 border-t border-[#e2e7ff] bg-[#faf8ff]">
        <Link
          href={href}
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#0051d5] hover:text-[#00236f] transition-colors"
        >
          {finished ? 'Review Course' : started ? 'Continue Learning' : 'Start Learning'}
          <Icon name="arrow_forward" className="text-[16px]" />
        </Link>
      </div>
    </div>
  )
}

export default function LearningPage() {
  const { ready, completedFor } = useDemoProgress()

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-[#00236f] font-bold text-[28px]">My Learning</h1>
        <p className="text-[#444651] text-sm mt-1">Data Analytics Track</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SUBJECTS.map((subject) => (
          <SubjectCard
            key={subject.slug}
            subject={subject}
            completed={completedFor(subject.slug)}
            ready={ready}
          />
        ))}

        {COMING_SOON_SUBJECTS.map((subject) => (
          <div
            key={subject.slug}
            aria-disabled="true"
            className="bg-[#f2f3ff] rounded-xl border border-dashed border-[#c5c5d3] p-5 flex flex-col"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#e2e7ff] flex items-center justify-center shrink-0">
                  <Icon name={subject.icon} className="text-[#757682]" />
                </div>
                <h2 className="text-[#444651] font-semibold text-base truncate">{subject.name}</h2>
              </div>
              <ComingSoonBadge />
            </div>
            <p className="mt-2 text-xs text-[#757682]">{subject.tagline}</p>
          </div>
        ))}
      </div>

      <DemoNote />

      <div className="mt-6 bg-[#00236f] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-white font-semibold text-base">Need help with any module?</p>
          <p className="text-[#90a8ff] text-sm mt-1">
            Book a 30-minute session with a verified expert tutor
          </p>
        </div>
        <Link
          href="/tutors"
          className="shrink-0 text-center bg-white text-[#00236f] font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-[#eaedff] transition-colors"
        >
          Find a Tutor →
        </Link>
      </div>
    </div>
  )
}
