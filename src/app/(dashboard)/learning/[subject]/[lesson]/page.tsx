import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SUBJECTS, getAllLessons, getLessonContext } from '@/lib/demo/courses'
import LessonView from './LessonView'

export function generateStaticParams() {
  return SUBJECTS.flatMap((s) =>
    getAllLessons(s).map((l) => ({ subject: s.slug, lesson: l.slug }))
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subject: string; lesson: string }>
}): Promise<Metadata> {
  const { subject, lesson } = await params
  const ctx = getLessonContext(subject, lesson)
  if (!ctx) return { title: 'Lesson not found' }
  return {
    title: `${ctx.lesson.title} · ${ctx.subject.name}`,
    description: ctx.lesson.description,
  }
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ subject: string; lesson: string }>
}) {
  const { subject, lesson } = await params
  const ctx = getLessonContext(subject, lesson)
  if (!ctx) notFound()

  return (
    <LessonView
      subject={ctx.subject}
      moduleTitle={ctx.module.title}
      lesson={ctx.lesson}
      index={ctx.index}
      total={ctx.total}
      prev={ctx.prev ? { slug: ctx.prev.slug, title: ctx.prev.title } : null}
      next={ctx.next ? { slug: ctx.next.slug, title: ctx.next.title } : null}
    />
  )
}
