'use client'

import Link from 'next/link'
import { getAllLessons, type Subject } from '@/lib/demo/courses'
import { useDemoProgress } from '@/lib/demo/progress'
import { DemoNote, Icon, ProgressBar } from '../_components'

export default function SubjectView({ subject }: { subject: Subject }) {
  const { ready, completedFor } = useDemoProgress()
  const completed = completedFor(subject.slug)
  const lessons = getAllLessons(subject)
  const done = lessons.filter((l) => completed.includes(l.slug)).length
  const pct = Math.round((done / lessons.length) * 100)
  const nextLesson = lessons.find((l) => !completed.includes(l.slug)) ?? lessons[0]
  const started = ready && done > 0
  const finished = ready && done === lessons.length

  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <nav aria-label="Breadcrumb" className="text-xs text-[#757682] mb-4 flex items-center gap-1">
        <Link href="/learning" className="hover:text-[#0051d5]">
          My Learning
        </Link>
        <Icon name="chevron_right" className="text-[14px]" />
        <span className="text-[#444651]">{subject.name}</span>
      </nav>

      <div className="bg-white rounded-xl border border-[#e2e7ff] shadow-sm p-5 md:p-6">
        <div className="flex items-start gap-4">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${subject.iconBg}`}
          >
            <Icon name={subject.icon} className={`text-[28px] ${subject.iconColor}`} />
          </div>
          <div className="min-w-0">
            <h1 className="text-[#00236f] font-bold text-2xl md:text-[28px]">{subject.name}</h1>
            <p className="text-[#444651] text-sm mt-1">{subject.intro}</p>
          </div>
        </div>

        <div className="mt-5">
          <p className="text-xs text-[#757682] mb-1">
            {ready ? `${done} of ${lessons.length} lessons completed · ${pct}%` : `${lessons.length} lessons`}
          </p>
          <ProgressBar value={ready ? pct : 0} label={`${subject.name} progress`} />
        </div>

        <h2 className="text-[#00236f] font-semibold text-sm mt-5 mb-2">What you will learn</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
          {subject.outcomes.map((o) => (
            <li key={o} className="flex items-start gap-2 text-sm text-[#444651]">
              <Icon name="check_circle" className="text-[16px] text-[#004a31] mt-0.5" />
              {o}
            </li>
          ))}
        </ul>

        <Link
          href={`/learning/${subject.slug}/${nextLesson.slug}`}
          className="mt-5 inline-flex items-center gap-2 bg-[#0051d5] hover:bg-[#00236f] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
        >
          {finished ? 'Review Course' : started ? 'Continue Learning' : 'Start Learning'}
          <Icon name="arrow_forward" className="text-[18px]" />
        </Link>
      </div>

      <div className="mt-8 space-y-6">
        {subject.modules.map((module, mi) => {
          const moduleDone = module.lessons.filter((l) => completed.includes(l.slug)).length
          return (
            <section key={module.title} aria-labelledby={`module-${mi}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <div>
                  <h2 id={`module-${mi}`} className="text-[#00236f] font-semibold text-base">
                    Module {mi + 1}: {module.title}
                  </h2>
                  <p className="text-xs text-[#757682]">{module.description}</p>
                </div>
                <span className="text-xs text-[#757682]">
                  {ready ? `${moduleDone}/${module.lessons.length}` : module.lessons.length} lessons
                </span>
              </div>

              <ul className="bg-white rounded-xl border border-[#e2e7ff] divide-y divide-[#e2e7ff] overflow-hidden">
                {module.lessons.map((lesson, li) => {
                  const isDone = completed.includes(lesson.slug)
                  return (
                    <li key={lesson.slug}>
                      <Link
                        href={`/learning/${subject.slug}/${lesson.slug}`}
                        className="flex items-center gap-3 p-4 hover:bg-[#faf8ff] transition-colors"
                      >
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-semibold ${
                            isDone ? 'bg-[#d8f3dc] text-[#004a31]' : 'bg-[#eaedff] text-[#00236f]'
                          }`}
                        >
                          {isDone ? <Icon name="check" className="text-[18px]" /> : li + 1}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-[#131b2e]">
                            {lesson.title}
                          </span>
                          <span className="block text-xs text-[#757682] truncate">
                            {lesson.description}
                          </span>
                        </span>
                        <span className="hidden sm:flex items-center gap-1 text-xs text-[#757682] shrink-0">
                          <Icon name="schedule" className="text-[14px]" />
                          {lesson.minutes} min
                        </span>
                        {isDone && (
                          <span className="hidden sm:inline text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0 bg-[#d8f3dc] text-[#004a31]">
                            Completed
                          </span>
                        )}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </div>

      <DemoNote />
    </div>
  )
}
