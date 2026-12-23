import { Page } from '@/components/ui'

/** Shown at once after a click, while the page loads. */
export default function Loading() {
  return (
    <Page>
      <div role="status" aria-label="Loading" className="animate-pulse">
        <div className="h-9 w-56 rounded-lg bg-line" />
        <div className="h-5 w-72 max-w-full rounded bg-line mt-3 mb-8" />
        <div className="grid sm:grid-cols-2 gap-5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-64 rounded-xl bg-white border border-line overflow-hidden">
              <div className="h-40 bg-line" />
            </div>
          ))}
        </div>
      </div>
    </Page>
  )
}
