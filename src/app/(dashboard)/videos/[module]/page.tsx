import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BackLink, EmptyState, LoadError, PageHeader } from '@/components/ui'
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
    <div className="p-6 md:p-8 max-w-3xl">
      <BackLink href="/videos">All modules</BackLink>
      <PageHeader title={`${mod.name} Video Lectures`} subtitle={mod.tagline} />

      <section
        aria-label="Price"
        className="mb-6 bg-[#00236f] rounded-xl p-5 flex flex-wrap items-center justify-between gap-3"
      >
        <div>
          <p className="text-white font-semibold">Free during launch</p>
          <p className="text-[#90a8ff] text-sm mt-0.5">
            Planned price ₹{VIDEO_PRICE_INR}. No payment needed now.
          </p>
        </div>
        <p className="flex items-baseline gap-2">
          <s className="text-[#90a8ff] text-xl">₹{VIDEO_PRICE_INR}</s>
          <span className="text-white font-bold text-[32px]">₹0</span>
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
            <li key={video.id} className="bg-white rounded-xl border border-[#e2e7ff] p-4">
              <iframe
                src={video.embed_url}
                title={video.title}
                loading="lazy"
                allow="fullscreen; picture-in-picture"
                allowFullScreen
                className="w-full aspect-video rounded-lg bg-[#131b2e]"
              />
              <h2 className="text-[#00236f] font-semibold text-base mt-3">
                {i + 1}. {video.title}
              </h2>
              {video.description && (
                <p className="text-sm text-[#444651] mt-1">{video.description}</p>
              )}
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
