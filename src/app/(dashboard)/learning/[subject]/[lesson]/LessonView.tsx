'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import type { Lesson, Subject } from '@/lib/demo/courses'
import { useDemoProgress } from '@/lib/demo/progress'
import { ComingSoonBadge, DemoNote, Icon } from '../../_components'

type NavLesson = { slug: string; title: string } | null

export default function LessonView({
  subject,
  moduleTitle,
  lesson,
  index,
  total,
  prev,
  next,
}: {
  subject: Subject
  moduleTitle: string
  lesson: Lesson
  index: number
  total: number
  prev: NavLesson
  next: NavLesson
}) {
  const { ready, completedFor, setCompleted } = useDemoProgress()
  const isDone = completedFor(subject.slug).includes(lesson.slug)
  const base = `/learning/${subject.slug}`

  // The dashboard scrolls inside <main>, so reset it when moving between lessons.
  useEffect(() => {
    document.querySelector('main')?.scrollTo({ top: 0 })
  }, [lesson.slug])

  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <nav aria-label="Breadcrumb" className="text-xs text-[#757682] mb-4 flex flex-wrap items-center gap-1">
        <Link href="/learning" className="hover:text-[#0051d5]">
          My Learning
        </Link>
        <Icon name="chevron_right" className="text-[14px]" />
        <Link href={base} className="hover:text-[#0051d5]">
          {subject.name}
        </Link>
        <Icon name="chevron_right" className="text-[14px]" />
        <span className="text-[#444651]">{moduleTitle}</span>
      </nav>

      <p className="text-xs text-[#757682]">
        Lesson {index + 1} of {total} · {lesson.minutes} min
      </p>
      <h1 className="text-[#00236f] font-bold text-2xl md:text-[28px] mt-1">{lesson.title}</h1>
      <p className="text-[#444651] text-sm mt-2">{lesson.description}</p>

      {/* Video area */}
      <section aria-label="Video lecture" className="mt-6">
        {lesson.videoUrl ? (
          <video controls className="w-full rounded-xl bg-black aspect-video" src={lesson.videoUrl} />
        ) : (
          <div className="w-full aspect-video rounded-xl bg-[#131b2e] flex flex-col items-center justify-center text-center p-6">
            <Icon name="play_circle" className="text-[56px] text-[#90a8ff]" />
            <p className="text-white font-semibold mt-2">Video lecture</p>
            <p className="text-[#90a8ff] text-sm mt-1">
              Hindi video lecture coming soon for this lesson.
            </p>
            <ComingSoonBadge className="mt-3" />
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {/* Notes */}
        <section
          aria-labelledby="notes-heading"
          className="md:col-span-2 bg-white rounded-xl border border-[#e2e7ff] p-5"
        >
          <h2 id="notes-heading" className="text-[#00236f] font-semibold text-base flex items-center gap-2">
            <Icon name="description" className="text-[20px]" />
            Notes
          </h2>
          <ul className="mt-3 space-y-2">
            {lesson.notes.map((n) => (
              <li key={n} className="flex items-start gap-2 text-sm text-[#444651]">
                <Icon name="arrow_right" className="text-[18px] text-[#0051d5]" />
                {n}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-[#757682]">
            Detailed English and Hinglish notes are coming soon.
          </p>
        </section>

        {/* Resources */}
        <section
          aria-labelledby="resources-heading"
          className="bg-white rounded-xl border border-[#e2e7ff] p-5"
        >
          <h2 id="resources-heading" className="text-[#00236f] font-semibold text-base flex items-center gap-2">
            <Icon name="folder_open" className="text-[20px]" />
            Resources
          </h2>
          {lesson.pdfUrl ? (
            <a
              href={lesson.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center gap-2 text-sm font-medium text-[#0051d5] hover:underline"
            >
              <Icon name="picture_as_pdf" className="text-[20px]" />
              Download PDF
            </a>
          ) : (
            <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-dashed border-[#c5c5d3] bg-[#faf8ff] p-3">
              <span className="flex items-center gap-2 text-sm text-[#757682]">
                <Icon name="picture_as_pdf" className="text-[20px]" />
                Lesson PDF
              </span>
              <ComingSoonBadge />
            </div>
          )}
        </section>
      </div>

      {/* Completion */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white rounded-xl border border-[#e2e7ff] p-4">
        <p className="text-sm text-[#444651]">
          {isDone ? 'You completed this lesson. Nice work!' : 'Finished this lesson? Mark it as completed.'}
        </p>
        <button
          type="button"
          disabled={!ready}
          aria-pressed={isDone}
          onClick={() => setCompleted(subject.slug, lesson.slug, !isDone)}
          className={`inline-flex items-center justify-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors disabled:opacity-50 ${
            isDone
              ? 'bg-[#d8f3dc] text-[#004a31] hover:bg-[#c5ebcc]'
              : 'bg-[#0051d5] text-white hover:bg-[#00236f]'
          }`}
        >
          <Icon name={isDone ? 'check_circle' : 'task_alt'} className="text-[18px]" />
          {isDone ? 'Completed (undo)' : 'Mark as Completed'}
        </button>
      </div>

      {/* Prev / Next */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {prev ? (
          <Link
            href={`${base}/${prev.slug}`}
            className="flex items-center gap-3 bg-white rounded-xl border border-[#e2e7ff] p-4 hover:border-[#0051d5]/40 transition-colors"
          >
            <Icon name="arrow_back" className="text-[#0051d5]" />
            <span className="min-w-0">
              <span className="block text-[10px] uppercase tracking-wider text-[#757682]">
                Previous Lesson
              </span>
              <span className="block text-sm font-medium text-[#131b2e] truncate">{prev.title}</span>
            </span>
          </Link>
        ) : (
          <Link
            href={base}
            className="flex items-center gap-3 bg-white rounded-xl border border-[#e2e7ff] p-4 hover:border-[#0051d5]/40 transition-colors"
          >
            <Icon name="list" className="text-[#0051d5]" />
            <span className="text-sm font-medium text-[#131b2e]">Back to course outline</span>
          </Link>
        )}

        {next ? (
          <Link
            href={`${base}/${next.slug}`}
            className="flex items-center justify-end gap-3 text-right bg-white rounded-xl border border-[#e2e7ff] p-4 hover:border-[#0051d5]/40 transition-colors"
          >
            <span className="min-w-0">
              <span className="block text-[10px] uppercase tracking-wider text-[#757682]">
                Next Lesson
              </span>
              <span className="block text-sm font-medium text-[#131b2e] truncate">{next.title}</span>
            </span>
            <Icon name="arrow_forward" className="text-[#0051d5]" />
          </Link>
        ) : (
          <Link
            href={base}
            className="flex items-center justify-end gap-3 text-right bg-white rounded-xl border border-[#e2e7ff] p-4 hover:border-[#0051d5]/40 transition-colors"
          >
            <span className="text-sm font-medium text-[#131b2e]">Course complete — back to outline</span>
            <Icon name="flag" className="text-[#0051d5]" />
          </Link>
        )}
      </div>

      <DemoNote />
    </div>
  )
}
