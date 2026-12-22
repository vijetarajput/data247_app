import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BackLink, EmptyState, Icon, LoadError } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import { getModule } from '@/lib/modules'
import CompleteButton from './CompleteButton'
import PdfViewer from './PdfViewer'

export const metadata: Metadata = { title: 'Note' }

const LINK_SECONDS = 60 * 60
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i

export default async function NotePage({
  params,
}: {
  params: Promise<{ module: string; id: string }>
}) {
  const { module: slug, id } = await params
  const mod = getModule(slug)
  if (!mod || !UUID.test(id)) notFound()

  const { supabase } = await requireUser()
  const { data: note, error } = await supabase
    .from('notes')
    .select('id, title, language, storage_path')
    .eq('module', slug)
    .eq('id', id)
    .maybeSingle()

  if (error) {
    return (
      <div className="p-6 md:p-8 max-w-4xl">
        <LoadError />
      </div>
    )
  }
  if (!note) notFound()

  const [siblings, progress, file] = await Promise.all([
    supabase
      .from('notes')
      .select('id, title')
      .eq('module', slug)
      .eq('language', note.language)
      .order('position'),
    supabase.from('note_progress').select('note_id').eq('note_id', id).maybeSingle(),
    supabase.storage.from('notes').createSignedUrl(note.storage_path, LINK_SECONDS),
  ])

  const list = siblings.data ?? []
  const index = list.findIndex((n) => n.id === id)
  const prev = list[index - 1]
  const next = list[index + 1]

  return (
    <div className="p-4 md:p-8 max-w-4xl">
      <BackLink href={`/notes/${slug}?lang=${note.language}`}>{mod.name} notes</BackLink>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <h1 className="text-[#00236f] font-bold text-2xl">{note.title}</h1>
        {file.data && (
          <a
            href={file.data.signedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-1 text-sm font-medium text-[#0051d5] hover:underline"
          >
            <Icon name="open_in_new" className="text-[18px]" />
            Open PDF
          </a>
        )}
      </div>

      {file.data ? (
        <PdfViewer url={file.data.signedUrl} />
      ) : (
        <EmptyState icon="description" title="This note could not be opened">
          Please try again in a while.
        </EmptyState>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <CompleteButton key={id} noteId={id} initialDone={!!progress.data} />
        <div className="flex gap-4 text-sm font-medium text-[#0051d5]">
          {prev && (
            <Link href={`/notes/${slug}/${prev.id}`} title={prev.title} className="hover:underline">
              ← Previous
            </Link>
          )}
          {next && (
            <Link href={`/notes/${slug}/${next.id}`} title={next.title} className="hover:underline">
              Next →
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
