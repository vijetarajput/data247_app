import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BackLink, CARD, EmptyState, LoadError, ModuleBanner, Page } from '@/components/ui'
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
    .order('position')

  return (
    <Page narrow>
      <BackLink href="/videos">All modules</BackLink>
      <ModuleBanner module={mod} title={`${mod.name} video lectures`} subtitle={mod.tagline} />

      <section
        aria-label="Price"
        className="mb-6 bg-navy text-white rounded-2xl p-5 sm:px-8 flex flex-wrap items-center justify-between gap-3"
      >
        <div>
          <p className="font-display font-bold text-xl">Free during launch</p>
          <p className="text-haze mt-0.5">
            Planned price ₹{VIDEO_PRICE_INR}. No payment needed now.
          </p>
        </div>
        <p className="flex items-baseline gap-3 font-display">
          <s className="text-haze text-xl">₹{VIDEO_PRICE_INR}</s>
          <span className="text-brand font-extrabold text-[40px] leading-none">₹0</span>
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
              <h2 className="font-display font-bold text-lg text-navy mt-4">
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
