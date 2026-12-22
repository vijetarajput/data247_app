import type { Metadata } from 'next'
import { ModuleCard, PageHeader } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import { MODULES, VIDEO_PRICE_INR } from '@/lib/modules'

export const metadata: Metadata = { title: 'Video Lectures' }

export default async function VideosPage() {
  await requireUser()

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <PageHeader title="Video Lectures" subtitle="Module-wise lectures. Free during launch." />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MODULES.map((module) => (
          <ModuleCard
            key={module.slug}
            module={module}
            href={`/videos/${module.slug}`}
            status={
              <>
                <s className="text-[#757682] font-normal">₹{VIDEO_PRICE_INR}</s>{' '}
                <span className="text-[#004a31]">Free during launch</span>
              </>
            }
          />
        ))}
      </div>
    </div>
  )
}
