import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BackLink, CARD, EmptyState, LoadError, ModuleHeader, Page } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import { getModule, VIDEO_PRICE_INR } from '@/lib/modules'

type Props = { params: Promise<{ module: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `${getModule((await params).module)?.name ?? ''} Video Lectures` }
}

export default async function ModuleVideosPage({ params }: Props) {
  const mod = getModule((await params).module)
  if (!mod) notFound()

  const { supabase } = await requireUser()
  const { data: videos, error } = await supabase
    .from('video_lectures')
    .select('id, title, description, embed_url')
    .eq('module', mod.slug)
    .eq('is_published', true)
    .order('position')

  return (
    <Page narrow>
      <BackLink href="/videos">All modules</BackLink>
      <ModuleHeader module={mod} title={`${mod.name} video lectures`} subtitle={mod.tagline} />

      <section
        aria-label="Price"
        className="mb-6 bg-azure-soft rounded-xl p-6 flex flex-wrap items-center justify-between gap-3"
      >
        <div>
          <p className="font-semibold text-lg text-navy">Free during launch</p>
          <p className="text-muted mt-0.5">
            Planned price ₹{VIDEO_PRICE_INR}. No payment needed now.
          </p>
        </div>
        <p className="flex items-baseline gap-3">
          <s className="text-faint text-lg">₹{VIDEO_PRICE_INR}</s>
          <span className="text-azure font-semibold text-3xl leading-none">₹0</span>
        </p>
      </section>

      {error ? (
        <LoadError />
      ) : videos.length === 0 ? (
        <EmptyState icon="play_circle" title="Lectures are coming soon">
          The first {mod.name} lectures will appear here.
        </EmptyState>
      ) : (
        <ol className="space-y-6">
          {videos.map((video, i) => (
            <li key={video.id} className={`${CARD} p-4 sm:p-5`}>
              <iframe
                src={video.embed_url}
                title={video.title}
                loading="lazy"
                allow="fullscreen; picture-in-picture"
                allowFullScreen
                className="w-full aspect-video rounded-xl bg-navy-deep"
              />
              <h2 className="font-semibold text-lg text-navy mt-4">
                {i + 1}. {video.title}
              </h2>
              {video.description && <p className="text-muted mt-1">{video.description}</p>}
            </li>
          ))}
        </ol>
      )}
    </Page>
  )
}
