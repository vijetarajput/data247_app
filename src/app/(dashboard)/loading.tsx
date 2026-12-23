/** Shown at once after a click, while the page loads. */
export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="p-6 md:p-8 max-w-5xl animate-pulse">
      <div className="h-8 w-48 rounded-lg bg-[#e2e7ff]" />
      <div className="h-4 w-64 max-w-full rounded bg-[#eaedff] mt-3 mb-8" />
      <div className="space-y-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-20 rounded-xl bg-white border border-[#e2e7ff]" />
        ))}
      </div>
    </div>
  )
}
