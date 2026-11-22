import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SUBJECTS, getSubject } from '@/lib/demo/courses'
import SubjectView from './SubjectView'

export function generateStaticParams() {
  return SUBJECTS.map((s) => ({ subject: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subject: string }>
}): Promise<Metadata> {
  const subject = getSubject((await params).subject)
  if (!subject) return { title: 'Course not found' }
  return { title: `${subject.name} Course`, description: subject.tagline }
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ subject: string }>
}) {
  const { subject: slug } = await params
  const subject = getSubject(slug)
  if (!subject) notFound()
  return <SubjectView subject={subject} />
}
