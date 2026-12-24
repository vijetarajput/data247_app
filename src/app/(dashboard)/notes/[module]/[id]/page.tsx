import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BackLink, BTN_QUIET, EmptyState, FIT_SCREEN, Icon, LoadError, Page } from '@/components/ui'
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
    .eq('is_published', true)
    .eq('id', id)
    .maybeSingle()

  if (error) {
    return (
      <Page>
        <LoadError />
      </Page>
    )
  }
  if (!note) notFound()

  const [siblings, progress, file] = await Promise.all([
    supabase
      .from('notes')
      .select('id, title')
      .eq('module', slug)
      .eq('is_published', true)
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
    <Page className={FIT_SCREEN}>
      <div className="flex-1 min-h-0 grid grid-rows-[minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_280px] gap-8 items-start">
        <article className="min-w-0 h-full flex flex-col">
          <div className="flex items-end justify-between gap-4 mb-3 lg:mb-4">
            <div className="min-w-0">
              <BackLink href={`/notes/${slug}?lang=${note.language}`}>{mod.name} notes</BackLink>
              {index >= 0 && (
                <p className="text-sm font-semibold text-muted">
                  Note {index + 1} of {list.length}
                </p>
              )}
              <h1 className="font-semibold text-[22px] lg:text-[28px] leading-tight tracking-tight text-navy">
                {note.title}
              </h1>
            </div>
            {file.data && (
              <a
                href={file.data.signedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BTN_QUIET} shrink-0`}
              >
                <Icon name="open_in_new" className="text-[18px]" />
                Open PDF
              </a>
            )}
          </div>

          <div
            key={id}
            role="region"
            aria-label={note.title}
            tabIndex={0}
            className="scroll-box flex-1 min-h-0 pr-1.5 -mr-2 sm:pr-3 sm:mr-0"
          >
            {file.data ? (
              <PdfViewer url={file.data.signedUrl} />
            ) : (
              <EmptyState icon="description" title="This note could not be opened">
                Please try again in a while.
              </EmptyState>
            )}

            <div className="mt-6 pb-1 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <CompleteButton key={id} noteId={id} initialDone={!!progress.data} />
              <div className="flex gap-3">
                {prev && (
                  <Link
                    href={`/notes/${slug}/${prev.id}`}
                    title={prev.title}
                    className={`${BTN_QUIET} flex-1`}
                  >
                    <Icon name="arrow_back" className="text-[18px]" />
                    Previous
                  </Link>
                )}
                {next && (
                  <Link
                    href={`/notes/${slug}/${next.id}`}
                    title={next.title}
                    className={`${BTN_QUIET} flex-1`}
                  >
                    Next
                    <Icon name="arrow_forward" className="text-[18px]" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </article>

        <nav
          aria-label={`${mod.name} notes`}
          className="hidden xl:block max-h-full overflow-y-auto bg-white rounded-xl border border-line p-3"
        >
          <p className="font-semibold text-navy px-3 py-2">{mod.name} notes</p>
          <ol>
            {list.map((n, i) => (
              <li key={n.id}>
                <Link
                  href={`/notes/${slug}/${n.id}`}
                  prefetch={false}
                  aria-current={n.id === id ? 'page' : undefined}
                  className={`flex gap-3 rounded-lg px-3 py-2.5 text-sm ${
                    n.id === id
                      ? 'bg-azure-soft font-semibold text-navy'
                      : 'text-muted hover:bg-ground hover:text-ink'
                  }`}
                >
                  <span className="w-5 shrink-0 text-right tabular-nums">{i + 1}</span>
                  {n.title}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </Page>
  )
}
