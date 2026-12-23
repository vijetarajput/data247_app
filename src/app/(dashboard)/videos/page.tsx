import type { Metadata } from 'next'
import { ModuleCard, Page, PageHeader } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import { MODULES, VIDEO_PRICE_INR } from '@/lib/modules'

export const metadata: Metadata = { title: 'Video Lectures' }

export default async function VideosPage() {
  await requireUser()

  return (
    <Page>
      <PageHeader title="Video Lectures" subtitle="Module-wise lectures. Free during launch." />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {MODULES.map((module) => (
          <ModuleCard
            key={module.slug}
            module={module}
            href={`/videos/${module.slug}`}
            status={
              <>
                <s className="text-faint font-normal">₹{VIDEO_PRICE_INR}</s>{' '}
                <span className="text-azure">Free during launch</span>
              </>
            }
          />
        ))}
      </div>
    </Page>
  )
}
